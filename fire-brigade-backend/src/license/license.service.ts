import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import License from './license.entity';

/**
 * @author Jannis Umbach
 * @description
 * Service class for the License entity to interact with the database.
 */
@Injectable()
export class LicenseService {
  /**
   *
   * @param licenseRepository Repository to interact with the database
   */
  constructor(
    @InjectRepository(License)
    private licenseRepository: Repository<License>,
  ) {}

  /**
   *
   * @returns All licenses in the database
   */
  async findAll(): Promise<License[]> {
    return await this.licenseRepository.find();
  }

  /**
   *
   * @param id Id of the license to find
   * @returns the specific license with the given id
   */
  async findOne(id: string): Promise<License> {
    return await this.licenseRepository.findOne({ where: { licenseId: id }, loadRelationIds: true });
  }
}
