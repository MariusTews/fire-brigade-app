import Chat from "src/chat/chat.entity";
import User from "src/user/user.entity";
import { Entity, JoinTable, ManyToMany } from "typeorm";

@Entity()
export default class NormalChat extends Chat {
    @ManyToMany(() => User, (user) => user.chats)
    @JoinTable()
    users: User[];
}