import User from "src/user/user.entity";
import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class License {
  @PrimaryGeneratedColumn("uuid")
  licenseId: string;

  @CreateDateColumn()
  acquiredAt: string;

  @Column()
  validUntil: string;


  // references

  @OneToOne(() => User, (user) => user.license)
  user: User;
}
