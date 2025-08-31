import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import WorkTime from './work-time.entity';
import WorkTimeDto from './workTimeDto';
import User from 'src/user/user.entity';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';

/**
 * @author Jannis Umbach
 * @module work-time/WorkTimeService
 * @description
 * This service contains all functions to create, delete and get work times.
 */

@Injectable()
export class WorkTimeService {
  /**
   *
   * @param workTimeRepository instance of the WorkTime repository to make read and write operations on the database
   * @param userRepository instance of the User repository to make read and write operations on the database
   * @param fireBrigadeRepository instance of the FireBrigade repository to make read and write operations on the database
   */
  constructor(
    @InjectRepository(WorkTime)
    private workTimeRepository: Repository<WorkTime>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(FireBrigade)
    private fireBrigadeRepository: Repository<FireBrigade>,
  ) {}

  /**
   *
   * @param workTime WorkTimeDto with the data of the work time (comes from the frontend)
   * @returns new WorkTime object
   * @description
   * Uses the user inputs from the frontend (stored in workTime) to create a new work time in the database.
   */
  async createWorkTime(workTime: WorkTimeDto) {
    const user: User = await this.userRepository.findOne({ where: { userId: workTime.userId } });
    const fireBrigade: FireBrigade = await this.fireBrigadeRepository.findOne({
      where: { fireBrigadeId: workTime.fireBrigadeId },
    });
    const newWorkTime = new WorkTime();
    newWorkTime.workTimeStart = workTime.workTimeStart;
    newWorkTime.workTimeEnd = workTime.workTimeEnd;
    newWorkTime.workTimeColor = workTime.workTimeColor;
    newWorkTime.holidayMode = workTime.holidayMode;
    newWorkTime.owner = user;
    newWorkTime.fireBrigade = fireBrigade;
    return this.workTimeRepository.save(newWorkTime);
  }

  /**
   *
   * @param id id of the fire brigade
   * @returns all work times of the fire brigade with the given id
   */
  async findAllOfFireBrigade(id: string): Promise<WorkTime[]> {
    return await this.workTimeRepository.find({
      where: { fireBrigade: { fireBrigadeId: id } },
      relations: ['owner', 'fireBrigade'],
    });
  }

  /**
   *
   * @param workTimeId id of the work time
   */
  deleteWorkTime(workTimeId: string) {
    this.workTimeRepository.delete(workTimeId);
  }
}
