import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity()
export default class JoinFireBrigadeRequest {
  @PrimaryColumn()
  userId: string;

  @Column()
  fireBrigadeId: string;
}
