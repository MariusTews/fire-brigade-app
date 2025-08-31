import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity()
export default class DistrictChatMap {
  @PrimaryColumn()
  district: string;

  @Column()
  chatId: string;
}
