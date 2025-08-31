import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import { Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import Deployment from './deployment.entity';

@Entity()
export default class DeploymentStorage {
  @PrimaryGeneratedColumn('uuid')
  storageId: string;

  // references

  @OneToOne(() => FireBrigade, (fireBrigade) => fireBrigade.deploymentStorage)
  fireBrigade: FireBrigade;

  @OneToMany(() => Deployment, (deployment) => deployment.storage)
  deployments: Deployment[];
}
