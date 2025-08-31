import BlackBoardEntry from 'src/black-board/blackBoardEntry.entity';
import NormalChat from 'src/chat/normalChat.entity';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import License from 'src/license/license.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import UserCertifiedCourses from './certifiedCourse.entity';
import WorkTime from 'src/work-time/work-time.entity';

@Entity()
export default class User {
  @PrimaryGeneratedColumn('uuid')
  userId: string;

  @Column()
  username: string;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column()
  telephoneNumber: string;

  @Column()
  rank: string;

  @Column()
  position: string;

  @Column({ type: 'longblob', nullable: true })
  profilePicture: Buffer;

  @Column()
  lastLogin: string;

  @Column()
  amountOfLogins: number;

  @Column()
  termsOfRightsVersion: string;

  // references

  @OneToOne(() => License, (license) => license.user)
  @JoinColumn()
  license: License;

  @ManyToOne(() => FireBrigade, (fireBrigade) => fireBrigade.members)
  fireBrigade: FireBrigade;

  @ManyToMany(() => NormalChat, (chat) => chat.users)
  chats: NormalChat[];

  @OneToMany(() => BlackBoardEntry, (blackBoardEntry) => blackBoardEntry.creator)
  blackBoardEntries: BlackBoardEntry[];

  @OneToMany(() => UserCertifiedCourses, (certifiedCourse) => certifiedCourse.owner)
  certifiedCourse: UserCertifiedCourses[];

  @OneToMany(() => BlackBoardEntry, (blackBoardEntry) => blackBoardEntry.assignedTo)
  blackBoardAssignments: BlackBoardEntry[];

  @OneToMany(() => WorkTime, (workTime) => workTime.owner)
  workTime: WorkTime[];
}
