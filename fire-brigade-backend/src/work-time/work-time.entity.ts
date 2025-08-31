import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import User from 'src/user/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export default class WorkTime {
  @PrimaryGeneratedColumn('uuid')
  workTimeId: string;

  @Column()
  workTimeStart: string;

  @Column()
  workTimeEnd: string;

  @Column()
  workTimeColor: string;

  @Column()
  holidayMode: boolean;

  // references

  @ManyToOne(() => User, (user) => user.workTime)
  owner: User;

  @ManyToOne(() => FireBrigade, (fireBrigade) => fireBrigade.workTime)
  fireBrigade: FireBrigade;
}
