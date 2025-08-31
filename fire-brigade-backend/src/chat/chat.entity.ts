import Message from "src/chat/message.entity";
import { Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export default class Chat {
  @PrimaryGeneratedColumn("uuid")
  chatId: string;


  // references

  @OneToMany(() => Message, (message) => message.chat)
  messages: Message[];
}
