import BlackBoardEntry from "src/black-board/blackBoardEntry.entity";
import FireBrigade from "src/fire-brigade/fireBrigade.entity";
import { Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class BlackBoard {
  @PrimaryGeneratedColumn("uuid")
  boardId: string;


  // references

  @OneToOne(() => FireBrigade, (fireBrigade) => fireBrigade.blackBoard)
  fireBrigade: FireBrigade;

  @OneToMany(() => BlackBoardEntry, (entry) => entry.board)
  entries: BlackBoardEntry[];
}
