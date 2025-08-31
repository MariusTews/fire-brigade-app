import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export default class UserCredentials {
  @PrimaryColumn()
  username: string;

  @Column()
  hashedPassword: string;
}
