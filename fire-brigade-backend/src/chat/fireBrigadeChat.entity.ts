import Chat from "src/chat/chat.entity";
import FireBrigade from "src/fire-brigade/fireBrigade.entity";
import { Entity, OneToOne } from "typeorm";

@Entity()
export default class FireBrigadeChat extends Chat{
  @OneToOne(() => FireBrigade, (fireBrigade) => fireBrigade.chat)
  fireBrigade: FireBrigade;
}
