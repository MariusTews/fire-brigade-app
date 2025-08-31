import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class CreateFireBrigadeRequest {
  @PrimaryGeneratedColumn("uuid")
  fireBrigadeId: string;

  @Column("simple-array")
  confirmations: string[];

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

  @Column()
  creator: string; // = userId
}
