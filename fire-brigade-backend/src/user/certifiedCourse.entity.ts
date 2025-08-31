import { Column, Entity, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import User from './user.entity';

@Entity()
export default class CertifiedCourse {
  @PrimaryGeneratedColumn('uuid')
  courseId: string;

  @PrimaryColumn()
  name: string;

  @Column()
  acquiredAt: string;

  @Column({ type: 'longblob', nullable: true })
  file: Buffer;

  // references

  @ManyToOne(() => User, (user) => user.certifiedCourse)
  owner: User;
}
