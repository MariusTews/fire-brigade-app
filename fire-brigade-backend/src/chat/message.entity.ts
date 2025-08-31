import Chat from 'src/chat/chat.entity';
import User from 'src/user/user.entity';
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export default class Message {
  @PrimaryGeneratedColumn('uuid')
  messageId: string;

  @CreateDateColumn()
  createdAt: string;

  @Column({ length: 1000 })
  content: string;

  // references

  @ManyToOne(() => User)
  sender: User;

  @ManyToOne(() => Chat, (chat) => chat.messages, { cascade: true })
  chat: Chat; // from NormalChat or FireBrigadeChat object
}
