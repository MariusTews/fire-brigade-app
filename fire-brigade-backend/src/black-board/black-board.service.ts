import { Injectable } from '@nestjs/common';
import BlackBoardEntry from './blackBoardEntry.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import BlackBoard from './blackBoard.entity';
import PostBlackBoardEntryDto from './postBlackBoardEntryDto';
import User from 'src/user/user.entity';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import AssignEntryDto from './assignEntryDto';

/**
 * @author Marius Tews
 * Service class for all database interactions with the BlackBoard and BlackBoardEntry entities.
 */

@Injectable()
export class BlackBoardService {
  /**
   *
   * @param boardRepository Repository to interact with BlackBoard entities.
   * @param entryRepository Repository to interact with BlackBoardEntry entities.
   * @param userRepository Repository to interact with User entities.
   */
  constructor(
    @InjectRepository(BlackBoard)
    private boardRepository: Repository<BlackBoard>,
    @InjectRepository(BlackBoardEntry)
    private entryRepository: Repository<BlackBoardEntry>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  /**
   *
   * @param fireBrigadeId Id of the fire brigade from which all black board entries should be returned.
   * @returns All black board entries related to the black board of the corresponding fire brigade. Also returns eligible entries from fire brigades in the same district.
   */
  async findAll(fireBrigadeId: any): Promise<BlackBoardEntry[]> {
    const board: BlackBoard = await this.boardRepository
      .createQueryBuilder('board')
      .leftJoinAndSelect('board.fireBrigade', 'fireBrigade')
      .leftJoinAndSelect('board.entries', 'entry')
      .leftJoinAndSelect('entry.assignedTo', 'assignedTo')
      .leftJoinAndSelect('entry.creator', 'creator')
      .where('fireBrigade.fireBrigadeId = :id', { id: fireBrigadeId })
      .getOne();

    let entries: BlackBoardEntry[] = [];
    let fireBrigade: FireBrigade = board.fireBrigade;

    // add all entries from the corresponding fire brigade
    entries = entries.concat(
      board.entries.sort((a, b) => {
        return a.finished && !b.finished ? 1 : -1;
      }),
    );

    // delete all entries which are finished for at least 3 days
    for (let entry of entries) {
      if (entry.finished && (Date.now() - new Date(entry.finishedAt).getTime()) / (24 * 60 * 60 * 1000) > 3) {
        this.entryRepository.delete({ entryId: entry.entryId });
      }
    }

    // add all entries from fire brigades in the same district which should be shown in district but are not finished
    const boards: BlackBoard[] = await this.boardRepository
      .createQueryBuilder('board')
      .leftJoinAndSelect('board.fireBrigade', 'fireBrigade')
      .leftJoinAndSelect('board.entries', 'entry')
      .leftJoinAndSelect('entry.assignedTo', 'assignedTo')
      .leftJoinAndSelect('entry.creator', 'creator')
      .where('fireBrigade.fireBrigadeId != :id', { id: fireBrigadeId })
      .andWhere('fireBrigade.state = :state', { state: fireBrigade.state })
      .andWhere('fireBrigade.district = :district', { district: fireBrigade.district })
      .getMany();

    for (let b of boards) {
      let matchingEntries: BlackBoardEntry[] = [];
      for (let entry of b.entries) {
        if (entry.showInDistrict && !entry.finished) {
          entry.title = entry.title + ' (Erstellt von ' + b.fireBrigade.name + ')';
          matchingEntries.push(entry);
        }
      }
      entries = entries.concat(matchingEntries);
    }

    // remove the creator profile pictures for data size reasons
    for (let entry of entries) {
      entry.creator.profilePicture = null;
    }

    return entries;
  }

  /**
   * Creates and saves a new black board entry.
   * @param fireBrigadeId Id of the fire brigade for which an entry should be created.
   * @param dto Data transfer object containing the necessary data to be able to create a new black board entry.
   */
  async createEntry(fireBrigadeId: any, dto: PostBlackBoardEntryDto) {
    const boards: BlackBoard[] = await this.boardRepository.find({
      loadRelationIds: true,
    });
    let board = null;
    for (let b of boards) {
      if (b.fireBrigade === fireBrigadeId) {
        board = b;
      }
    }
    const user: User = await this.userRepository.findOneBy({ userId: dto.creator });
    const entry = {
      title: dto.title,
      showInDistrict: dto.showInDistrict,
      finished: false,
      finishedAt: '',
      creator: user,
      board: board,
    };
    await this.entryRepository.save(entry);
  }

  /**
   * Sets the 'finished' field of the entry identified by the given id to True.
   * Also sets the 'finishedAt' field to the current date.
   * @param entryId Id of the entry to be finished.
   */
  async finishEntry(entryId: string) {
    await this.entryRepository.update(entryId, { finished: true, finishedAt: new Date().toISOString() });
  }

  /**
   * Assigns a black board entry to a user.
   * @param dto Data transfer object containing all necessary data to assign an entry.
   */
  async assignEntry(dto: AssignEntryDto) {
    const user: User = await this.userRepository.findOneBy({ userId: dto.userId });
    await this.entryRepository.update({ entryId: dto.entryId }, { assignedTo: user });
  }
}
