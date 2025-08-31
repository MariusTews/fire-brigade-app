import { Injectable } from '@nestjs/common';
import FireBrigade from './fireBrigade.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import CreateFireBrigadeRequest from './createFireBrigadeRequest.entity';
import CreateFireBrigadeDto from './createFireBrigadeDto';
import JoinFireBrigadeDto from './joinFireBrigadeDto';
import JoinFireBrigadeRequest from './joinFireBrigadeRequest.entity';
import FireBrigadeListItem from './fireBrigadeListItem';
import ConfirmCreateRequestDto from './confirmCreateRequestDto';
import User from 'src/user/user.entity';
import DeploymentStorage from 'src/deployment/deploymentStorage.entity';
import FireBrigadeChat from 'src/chat/fireBrigadeChat.entity';
import BlackBoard from 'src/black-board/blackBoard.entity';
import Calendar from 'src/calendar/calendar.entity';
import FireBrigadePicture from './fireBrigadePicture.entity';
import DistrictChatMap from 'src/chat/districtChatMap.entity';
import NormalChat from 'src/chat/normalChat.entity';

/**
 * @author Marius Tews
 * Service class for all database interactions with all FireBrigade related entities.
 */

@Injectable()
export class FireBrigadeService {
  /**
   *
   * @param dataSource Instance of the data source to interact with the database by using a transaction.
   * @param fireBrigadeRepository Repository to interact with FireBrigade entities.
   * @param createRequestRepository Repository to interact with CreateFireBrigadeRequest entities.
   * @param joinRequestRepository Repository to interact with JoinFireBrigadeRequest entities.
   * @param pictureRepository Repository to interact with FireBrigadePicture entities.
   * @param deploymentStorageRepository Repository to interact with DeploymentStorage entities.
   * @param districtChatMapRepository Repository to interact with DistrictChatMap entities.
   * @param userRepository Repository to interact with User entities.
   */
  constructor(
    private dataSource: DataSource,
    @InjectRepository(FireBrigade)
    private fireBrigadeRepository: Repository<FireBrigade>,
    @InjectRepository(CreateFireBrigadeRequest)
    private createRequestRepository: Repository<CreateFireBrigadeRequest>,
    @InjectRepository(JoinFireBrigadeRequest)
    private joinRequestRepository: Repository<JoinFireBrigadeRequest>,
    @InjectRepository(FireBrigadePicture)
    private pictureRepository: Repository<FireBrigadePicture>,
    @InjectRepository(DeploymentStorage)
    private deploymentStorageRepository: Repository<DeploymentStorage>,
    @InjectRepository(DistrictChatMap)
    private districtChatMapRepository: Repository<DistrictChatMap>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  /**
   *
   * @returns All fire brigades.
   */
  async findAllFireBrigades(): Promise<FireBrigade[]> {
    return await this.fireBrigadeRepository.find();
  }

  /**
   *
   * @returns All fire brigades and fire brigade requests as fire brigade list items.
   */
  async findAll(): Promise<FireBrigadeListItem[]> {
    const list: FireBrigadeListItem[] = [];
    const createRequests: CreateFireBrigadeRequest[] = await this.createRequestRepository.find();
    const fireBrigades: FireBrigade[] = await this.fireBrigadeRepository.find({
      relations: ['deploymentStorage', 'members'],
    });
    createRequests.forEach((request) =>
      list.push({
        id: request.fireBrigadeId,
        name: request.name,
        address: request.address,
        state: request.state,
        district: request.district,
        created: false,
        creator: request.creator,
        voluntary: request.voluntary,
        confirmations: request.confirmations,
      }),
    );
    for (let fireBrigade of fireBrigades) {
      const deployments: any[] = (
        await this.deploymentStorageRepository.findOne({
          where: {
            storageId: fireBrigade.deploymentStorage.storageId,
          },
          loadRelationIds: {
            relations: ['deployments'],
          },
        })
      ).deployments;
      list.push({
        id: fireBrigade.fireBrigadeId,
        name: fireBrigade.name,
        address: fireBrigade.address,
        state: fireBrigade.state,
        district: fireBrigade.district,
        created: true,
        voluntary: fireBrigade.voluntary,
        deployments: deployments.length,
        members: fireBrigade.members.length,
      });
    }
    return list;
  }

  /**
   *
   * @param id Id of the fire brigade to be returned.
   * @returns The fire brigade identified by the given id.
   */
  async find(id: string): Promise<any> {
    return await this.fireBrigadeRepository.findOne({ where: { fireBrigadeId: id }, loadRelationIds: true });
  }

  /**
   *
   * @returns An object containing a list of all addresses of all fire brigades and fire brigade requests.
   */
  async findAllAdresses(): Promise<any> {
    const fireBrigades: FireBrigade[] = await this.findAllFireBrigades();
    const requests: CreateFireBrigadeRequest[] = await this.createRequestRepository.find();
    const addresses: Set<string> = new Set<string>();
    for (const fireBrigade of fireBrigades) {
      addresses.add(fireBrigade.address);
    }
    for (let request of requests) {
      addresses.add(request.address);
    }
    return { addresses: Array.from(addresses) };
  }

  /**
   * Creates and saves a new fire brigade request if the user is allowed to create one.
   * The user is not allowed to create one if he does not have the leader position, if
   * he is already member of a fire brigade, or if he already created another fire brigade request.
   * @param dto Data transfer object containing all necessary data to create a new fire brigade request.
   * @returns The created request. If the user it not allowed to create it, it returns nothing.
   */
  async createRequest(dto: CreateFireBrigadeDto) {
    const user: User = await this.userRepository.findOne({
      where: { userId: dto.creator },
      loadRelationIds: { relations: ['fireBrigade'] },
    });
    const possibleRequest: CreateFireBrigadeRequest = await this.createRequestRepository.findOne({
      where: { creator: dto.creator },
    });
    if (user.position === 'Wehrleiter/in' && user.fireBrigade === null && possibleRequest === null) {
      const request: CreateFireBrigadeRequest = new CreateFireBrigadeRequest();
      request.name = dto.name;
      request.address = dto.address;
      request.state = dto.state;
      request.district = dto.district;
      request.voluntary = dto.voluntary;
      request.confirmations = [];
      request.creator = dto.creator;
      return await this.createRequestRepository.save(request);
    }
  }

  /**
   * Adds a confirmation to a create fire brigade request. If the amount of confirmations reaches 3,
   * then the fire brigade will be created.
   * @param dto Data transfer object containing all necessary data to confirm a fire brigade request.
   * @returns An object containing a 'joined' field which indicates if the confirming user joined the fire brigade.
   */
  async confirmCreateRequest(dto: ConfirmCreateRequestDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();
    let joined = false;

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const fireBrigadeId: string = dto.fireBrigadeId;
      const request: CreateFireBrigadeRequest = await queryRunner.manager.findOneBy(CreateFireBrigadeRequest, {
        fireBrigadeId,
      });
      let confirmations: string[] = request.confirmations;
      if (request.creator != dto.userId && !confirmations.includes(dto.userId)) {
        confirmations = request.confirmations.concat(dto.userId);
      }
      if (confirmations.length < 3) {
        await queryRunner.manager.update(CreateFireBrigadeRequest, { fireBrigadeId }, { confirmations: confirmations });
      } else {
        const user: User = await queryRunner.manager.findOneBy(User, { userId: request.creator });
        const deploymentStorage: DeploymentStorage = new DeploymentStorage();
        deploymentStorage.deployments = [];
        const blackBoard: BlackBoard = new BlackBoard();
        blackBoard.entries = [];
        const calendar: Calendar = new Calendar();
        calendar.appointments = [];
        const chat: FireBrigadeChat = new FireBrigadeChat();
        chat.messages = [];
        const fireBrigade: FireBrigade = new FireBrigade();
        fireBrigade.fireBrigadeId = request.fireBrigadeId;
        fireBrigade.name = request.name;
        fireBrigade.address = request.address;
        fireBrigade.state = request.state;
        fireBrigade.district = request.district;
        fireBrigade.voluntary = request.voluntary;
        fireBrigade.stationPictures = [];
        fireBrigade.members = [user];
        fireBrigade.deploymentStorage = deploymentStorage;
        fireBrigade.chat = chat;
        fireBrigade.blackBoard = blackBoard;
        fireBrigade.calendar = calendar;
        await queryRunner.manager.save(deploymentStorage);
        await queryRunner.manager.save(blackBoard);
        await queryRunner.manager.save(calendar);
        await queryRunner.manager.save(chat);
        await queryRunner.manager.save(fireBrigade);
        await queryRunner.manager.delete(CreateFireBrigadeRequest, { fireBrigadeId });
        if (dto.userId === user.userId) {
          joined = true;
        }

        // create district chat if not yet created
        const districtChatMap: DistrictChatMap = await this.districtChatMapRepository.findOneBy({
          district: request.district,
        });
        if (districtChatMap === null) {
          const districtChat: NormalChat = new NormalChat();
          districtChat.messages = [];
          districtChat.users = [];
          await queryRunner.manager.save(districtChat);
          const newDistrictChatMap: DistrictChatMap = new DistrictChatMap();
          newDistrictChatMap.district = request.district;
          newDistrictChatMap.chatId = districtChat.chatId;
          await queryRunner.manager.save(newDistrictChatMap);
        }
      }

      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
      return { joined: joined };
    }
  }

  /**
   * Creates and saves a new join fire brigade request, if the user is not already member of a fire brigade.
   * @param dto Data transfer object containing all necessary data to create a join fire brigade request.
   */
  async createJoinRequest(dto: JoinFireBrigadeDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const user: any = await queryRunner.manager.findOne(User, {
        where: { userId: dto.userId },
        loadRelationIds: { relations: ['fireBrigade'] },
      });
      // a user can only join one fire brigade
      let request: JoinFireBrigadeRequest = null;
      if (user.fireBrigade === null) {
        request = new JoinFireBrigadeRequest();
        request.userId = dto.userId;
        request.fireBrigadeId = dto.fireBrigadeId;
        queryRunner.manager.save(JoinFireBrigadeRequest, request);
      }
      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Deletes the corresponding join fire brigade request. Returns a value indicating
   * whether the user is allowed to join the fire brigade. He must not be member of
   * a different fire brigade, and he is not allowed to have created a fire brigade
   * request before. Otherwise he might switch membership to the created fire brigade
   * if it gets confirmed 3 times, which is not wanted.
   * @param dto Data transfer object containing all necessary data to accept a join fire brigade request.
   * @returns An object containing an 'accepted' field indicating if the user is allowed to join the fire brigade.
   */
  async acceptRequest(dto: JoinFireBrigadeDto): Promise<any> {
    const user: User = await this.userRepository.findOne({
      where: { userId: dto.userId },
      loadRelationIds: { relations: ['fireBrigade'] },
    });
    const possibleRequest: CreateFireBrigadeRequest = await this.createRequestRepository.findOne({
      where: { creator: dto.userId },
    });
    await this.joinRequestRepository.delete({ userId: dto.userId });
    if (user.fireBrigade === null && possibleRequest === null) {
      return { accepted: true };
    } else {
      return { accepted: false };
    }
  }

  /**
   * Deletes the corresponding join fire brigade request.
   * @param dto Data transfer object containing all necessary data to decline a join fire brigade request.
   */
  async declineRequest(dto: JoinFireBrigadeDto) {
    await this.joinRequestRepository.delete({ userId: dto.userId });
  }

  /**
   *
   * @param id Id of the fire brigade from which all join requests should be returned.
   * @returns All join requests for the fire brigade identified by the given id.
   */
  async findRequests(id: string): Promise<JoinFireBrigadeRequest[]> {
    return await this.joinRequestRepository.find({ where: { fireBrigadeId: id } });
  }

  /**
   * Creates and saves a new fire brigade picture.
   * @param file File object containing the picture to be added.
   * @param id Id of the fire brigade for which a fire brigade picture should be added.
   */
  async addPicture(file: Express.Multer.File, id: string) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const fireBrigadeId: string = id;
      const fireBrigade: FireBrigade = await queryRunner.manager.findOne(FireBrigade, {
        where: { fireBrigadeId },
        relations: ['stationPictures'],
      });
      const newPicture = new FireBrigadePicture();
      newPicture.picture = file.buffer;
      newPicture.fireBrigade = fireBrigade;
      await queryRunner.manager.save(FireBrigadePicture, newPicture);

      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  /**
   *
   * @param id Id of the fire brigade from which all fire brigade pictures should be returned.
   * @returns All fire brigade pictures of the fire brigade identified by the given id.
   */
  async findAllPictures(id: string): Promise<any[]> {
    const stationPictures: FireBrigadePicture[] = (
      await this.fireBrigadeRepository.findOne({ where: { fireBrigadeId: id }, relations: ['stationPictures'] })
    ).stationPictures;
    return stationPictures;
  }

  /**
   *
   * @param id Id of the fire brigade from which all members should be returned.
   * @returns All members of the fire brigade identified by the given fire brigade id.
   */
  async findAllMembers(id: string): Promise<User[]> {
    return (await this.fireBrigadeRepository.findOne({ where: { fireBrigadeId: id }, relations: ['members'] })).members;
  }

  /**
   * Deletes a fire brigade picture identified by the given id.
   * @param id Id of the fire brigade picture to be deleted.
   * @returns The deleted picture.
   */
  async deletePicture(id: string) {
    return await this.pictureRepository.delete(id);
  }
}
