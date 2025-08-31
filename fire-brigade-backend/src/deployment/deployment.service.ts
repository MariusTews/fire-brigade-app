import { UserService } from './../user/user.service';
import { Injectable } from '@nestjs/common';
import CreateDeploymentDto from './createDeploymentDto';
import Deployment from './deployment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import DeploymentStorage from './deploymentStorage.entity';
import DeploymentPicture from './deploymentPicture.entity';

/**
 * @author Jannis Umbach
 * @description
 * Service class for the Deployment entity to interact with the database.
 */

@Injectable()
export class DeploymentService {
  /**
   *
   * @param userService Instance of the UserService to get access to the methods of the UserService
   * @param dataSource Datasource to connect to the database
   * @param deploymentRepository DeploymentRepository to interact with the database
   * @param deploymentStorageRepository DeploymentStorageRepository to interact with the database
   */
  constructor(
    private userService: UserService,
    private dataSource: DataSource,
    @InjectRepository(Deployment)
    private deploymentRepository: Repository<Deployment>,
    @InjectRepository(DeploymentStorage)
    private deploymentStorageRepository: Repository<DeploymentStorage>,
  ) {}

  /**
   *
   * @returns All deployments in the database
   */
  async findAllDeployments(firebrigadeId: string): Promise<Deployment[] | PromiseLike<Deployment[]>> {
    return (await this.getDeploymentStorageByFireBrigadeId(firebrigadeId)).deployments;
  }

  /**
   *
   * @param id Id of the deployment to find
   * @returns the specific deployment with the given id
   * @description
   * Finds a deployment by its id and returns it.
   */
  findDeployment(id: string): any {
    return this.deploymentRepository.findOne({ where: { deploymentId: id }, relations: ['involvedUsers'] });
  }

  /**
   *
   * @param dto CreateDeploymentDto with all information to create a deployment
   * @returns the newly created deployment
   * @description
   * Creates a new deployment with the given information of the CreateDeploymentDto and returns it.
   */
  async createDeployment(dto: CreateDeploymentDto) {
    // get all users
    const users = await this.userService.findAll();
    const relatedUsers = [];
    dto.user.forEach((userId) => {
      const user = users.find((user) => user.userId == userId);
      if (user) {
        relatedUsers.push(user);
      }
    });

    // get deployment storage
    const deploymentStorage = await this.getDeploymentStorageByFireBrigadeId(dto.fireBrigadeId);

    // create deployment
    const deployment: Deployment = new Deployment();
    deployment.deploymentTitle = dto.deploymentTitle;
    deployment.location = dto.location;
    deployment.description = dto.description;
    deployment.date = dto.date;
    deployment.involvedUsers = relatedUsers;
    deployment.storage = deploymentStorage;
    deployment.pictures = [];
    return await this.deploymentRepository.save(deployment);
  }

  /**
   *
   * @param id Id of the deployment which should get some pictures
   * @param file picture of the deployment+
   * @description
   * Creates a new DeploymentPicture with the given picture and adds relates it to the deployment with the given id.
   */
  async addPicture(id: string, file: Express.Multer.File) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const deploymentId: string = id;
      const deployment: Deployment = await queryRunner.manager.findOne(Deployment, {
        where: { deploymentId },
        relations: ['pictures'],
      });
      const newPicture = new DeploymentPicture();
      newPicture.picture = file.buffer;
      newPicture.deployment = deployment;
      await queryRunner.manager.save(DeploymentPicture, newPicture);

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
   * @param id Id of the deployment which pictures should be returned
   * @returns All pictures of the deployment with the given id
   * @description
   * Finds all pictures of the deployment with the given id and returns them.
   */
  async findAllPictures(id: string): Promise<any[] | PromiseLike<any[]>> {
    const pictures: DeploymentPicture[] = (
      await this.deploymentRepository.findOne({ where: { deploymentId: id }, relations: ['pictures'] })
    ).pictures;
    const result: any[] = [];
    pictures.forEach((picture) => {
      result.push(picture.picture);
    });
    return result;
  }

  /**
   *
   * @param fireBrigadeId Id of the fire brigade which deployment storage should be returned
   * @returns the deployment storage of the fire brigade with the given id
   * @description
   * Finds the deployment storage of the fire brigade with the given id and returns it.
   */
  async getDeploymentStorageByFireBrigadeId(fireBrigadeId: string) {
    const deploymentStorageList = await this.deploymentStorageRepository.find({
      relations: ['deployments', 'fireBrigade'],
    });
    return deploymentStorageList.find(
      (deploymentStorage) => deploymentStorage.fireBrigade.fireBrigadeId == fireBrigadeId,
    );
  }
}
