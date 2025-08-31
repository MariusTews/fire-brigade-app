import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import Vehicle from './vehicle.entity';
import { DataSource, Repository } from 'typeorm';
import VehicleEquipment from './vehicleEquipment.entity';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import VehiclePicture from './vehiclePicture.entity';
import PostVehicleDto from './postVehicleDto';
import EditVehicleDto from './editVehicleDto';
import PostEquipmentDto from './postEquipmentDto';
import EditEquipmentDto from './editEquipmentDto';

/**
 * @author Marius Tews
 * Service class for all database interactions with the Vehicle, VehicleEquipment and VehiclePicture entities.
 */

@Injectable()
export class VehicleService {
  /**
   *
   * @param dataSource Instance of the data source to interact with the database by using a transaction.
   * @param vehicleRepository Repository to interact with Vehicle entities.
   * @param equipmentRepository Repository to interact with VehicleEquipment entities.
   * @param pictureRepository Repository to interact with VehiclePicture entities.
   * @param fireBrigadeRepository Repository to interact with FireBrigade entities.
   */
  constructor(
    private dataSource: DataSource,
    @InjectRepository(Vehicle)
    private vehicleRepository: Repository<Vehicle>,
    @InjectRepository(VehicleEquipment)
    private equipmentRepository: Repository<VehicleEquipment>,
    @InjectRepository(VehiclePicture)
    private pictureRepository: Repository<VehiclePicture>,
    @InjectRepository(FireBrigade)
    private fireBrigadeRepository: Repository<FireBrigade>,
  ) {}

  /**
   *
   * @param id Id of the fire brigade from which all vehicles should be returned.
   * @returns All vehicles and their equipment from the fire brigade identified by the given id.
   */
  async findAllVehicles(id: string): Promise<Vehicle[]> {
    const allVehicles: any[] = await this.vehicleRepository.find({
      loadRelationIds: { relations: ['fireBrigade'] },
      relations: ['equipment'],
    });
    const vehicles: Vehicle[] = [];
    for (let vehicle of allVehicles) {
      if (vehicle.fireBrigade === id) {
        vehicles.push(vehicle);
      }
    }
    return vehicles;
  }

  /**
   *
   * @param id Id of the fire brigade from which all vehicle pictures should be returned.
   * @returns All vehicle pictures of the fire brigade identified by the given id.
   */
  async findAllPictures(id: string): Promise<any[]> {
    const vehiclePictures: VehiclePicture[] = (
      await this.fireBrigadeRepository.findOne({ where: { fireBrigadeId: id }, relations: ['vehiclePictures'] })
    ).vehiclePictures;
    return vehiclePictures;
  }

  /**
   * Creates and saves a new vehicle.
   * @param dto Data transfer object containing all necessary data to create a new vehicle.
   */
  async createOne(dto: PostVehicleDto) {
    const fireBrigade: FireBrigade = await this.fireBrigadeRepository.findOneBy({ fireBrigadeId: dto.fireBrigadeId });
    const vehicle = {
      name: dto.name,
      power: dto.power,
      nextService: dto.nextService,
      fireBrigade: fireBrigade,
      equipment: dto.equipment,
    };
    await this.vehicleRepository.save(vehicle);
  }

  /**
   * Edits vehicle data.
   * @param dto Data transfer object containing all necessary data to edit a vehicle.
   * @param id Id of the vehicle which should be edited.
   */
  async updateOne(dto: EditVehicleDto, id: string) {
    await this.vehicleRepository.save({
      vehicleId: id,
      name: dto.name,
      power: dto.power,
      nextService: dto.nextService,
    });
  }

  /**
   * Creates and saves a new vehicle equipment.
   * @param dto Data transfer object containing all necessary data to create a new vehicle equipment.
   * @param id Id of the vehicle for which equipment should be added.
   */
  async createEquipment(dto: PostEquipmentDto, id: string) {
    const vehicle: Vehicle = await this.vehicleRepository.findOneBy({ vehicleId: id });
    const equipment = {
      name: dto.name,
      amount: dto.amount,
      vehicle: vehicle,
    };
    await this.equipmentRepository.save(equipment);
  }

  /**
   * Edits vehicle equipment data.
   * @param dto Data transfer object containing all necessary data to edit a vehicle equipment.
   * @param id Id of the vehicle equipment which should be edited.
   */
  async updateEquipment(dto: EditEquipmentDto, id: string) {
    await this.equipmentRepository.save({
      equipmentId: id,
      name: dto.name,
      amount: dto.amount,
    });
  }

  /**
   * Creates and saves a new vehicle picture.
   * @param file File object containing the picture to be added.
   * @param id Id of the fire brigade for which a vehicle picture should be added.
   */
  async addPicture(file: Express.Multer.File, id: string) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const fireBrigadeId: string = id;
      const fireBrigade: FireBrigade = await queryRunner.manager.findOne(FireBrigade, {
        where: { fireBrigadeId },
        relations: ['vehiclePictures'],
      });
      const newPicture = new VehiclePicture();
      newPicture.picture = file.buffer;
      newPicture.fireBrigade = fireBrigade;
      await queryRunner.manager.save(VehiclePicture, newPicture);

      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Deletes a vehicle picture identified by the given id.
   * @param id Id of the vehicle picture to be deleted.
   * @returns The deleted picture.
   */
  async deletePicture(id: string) {
    return await this.pictureRepository.delete(id);
  }
}
