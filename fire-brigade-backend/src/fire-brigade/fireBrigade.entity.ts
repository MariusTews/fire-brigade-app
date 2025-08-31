import BlackBoard from 'src/black-board/blackBoard.entity';
import Calendar from 'src/calendar/calendar.entity';
import FireBrigadeChat from 'src/chat/fireBrigadeChat.entity';
import DeploymentStorage from 'src/deployment/deploymentStorage.entity';
import User from 'src/user/user.entity';
import Vehicle from 'src/vehicle/vehicle.entity';
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryColumn } from 'typeorm';
import FireBrigadePicture from './fireBrigadePicture.entity';
import VehiclePicture from 'src/vehicle/vehiclePicture.entity';
import WorkTime from 'src/work-time/work-time.entity';

@Entity()
export default class FireBrigade {
  @PrimaryColumn() // don't generate it here as it is already generated with the CreateFireBrigadeRequest entity
  fireBrigadeId: string;

  @Column()
  name: string;

  @Column()
  address: string;

  @Column()
  state: string;

  @Column()
  district: string;

  @Column()
  voluntary: boolean;

  // references

  @OneToOne(() => DeploymentStorage, (deploymentStorage) => deploymentStorage.fireBrigade)
  @JoinColumn()
  deploymentStorage: DeploymentStorage;

  @OneToOne(() => FireBrigadeChat, (fireBrigadeChat) => fireBrigadeChat.fireBrigade)
  @JoinColumn()
  chat: FireBrigadeChat;

  @OneToOne(() => BlackBoard, (blackBoard) => blackBoard.fireBrigade)
  @JoinColumn()
  blackBoard: BlackBoard;

  @OneToOne(() => Calendar, (calendar) => calendar.fireBrigade)
  @JoinColumn()
  calendar: Calendar;

  @OneToMany(() => User, (user) => user.fireBrigade)
  members: User[];

  @OneToMany(() => Vehicle, (vehicle) => vehicle.fireBrigade)
  vehicles: Vehicle[];

  @OneToMany(() => FireBrigadePicture, (picture) => picture.fireBrigade)
  stationPictures: FireBrigadePicture[];

  @OneToMany(() => VehiclePicture, (picture) => picture.fireBrigade)
  vehiclePictures: VehiclePicture[];

  @OneToMany(() => WorkTime, (workTime) => workTime.fireBrigade)
  workTime: WorkTime[];
}
