import DeploymentStorage from 'src/deployment/deploymentStorage.entity';
import User from 'src/user/user.entity';
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import DeploymentPicture from './deploymentPicture.entity';

@Entity()
export default class Deployment {
  @PrimaryGeneratedColumn('uuid')
  deploymentId: string;

  @Column()
  deploymentTitle: string;

  @Column()
  location: string;

  @Column({ length: 2000 })
  description: string;

  @Column()
  date: string;

  // references

  @ManyToOne(() => DeploymentStorage, (deploymentStorage) => deploymentStorage.deployments)
  storage: DeploymentStorage;

  @OneToMany(() => DeploymentPicture, (picture) => picture.deployment)
  pictures: DeploymentPicture[];

  @ManyToMany(() => User)
  @JoinTable()
  involvedUsers: User[];
}
