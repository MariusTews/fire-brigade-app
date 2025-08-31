import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import Deployment from './deployment.entity';

@Entity()
export default class DeploymentPicture {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('longblob')
  picture: Buffer;

  // references

  @ManyToOne(() => Deployment, (deployment) => deployment.pictures, { cascade: true })
  deployment: Deployment;
}
