import BlackBoard from 'src/black-board/blackBoard.entity';
import User from 'src/user/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export default class BlackBoardEntry {
  @PrimaryGeneratedColumn('uuid')
  entryId: string;

  @Column()
  title: string;

  @Column()
  finished: boolean;

  @Column()
  finishedAt: string;

  @Column()
  showInDistrict: boolean;

  // references

  @ManyToOne(() => BlackBoard, (board) => board.entries)
  board: BlackBoard;

  @ManyToOne(() => User, (user) => user.blackBoardEntries)
  creator: User;

  @ManyToOne(() => User, (user) => user.blackBoardAssignments)
  assignedTo: User;
}
