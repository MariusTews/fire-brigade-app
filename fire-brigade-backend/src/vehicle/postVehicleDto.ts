import VehicleEquipment from './vehicleEquipment.entity';

export default class PostVehicleDto {
  name: string;
  power: number;
  nextService: string;
  fireBrigadeId: string;
  equipment: VehicleEquipment[];
}
