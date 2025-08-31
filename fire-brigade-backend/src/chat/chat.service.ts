import { Injectable } from '@nestjs/common';
import Chat from './chat.entity';
import { DataSource } from 'typeorm';
import FireBrigadeChat from './fireBrigadeChat.entity';
import NormalChat from './normalChat.entity';
import ChatListItem from './chatListItem';
import DistrictChatMap from './districtChatMap.entity';
import PostChatRequestDto from './postChatRequestDto';
import User from 'src/user/user.entity';
import PostMessageDto from './PostMessageDto';
import Message from './message.entity';

/**
 * @author Marius Tews
 * Service class for all database interactions with all Chat and Message entities.
 */

@Injectable()
export class ChatService {
  /**
   *
   * @param dataSource Instance of the data source to interact with the database by using a transaction.
   */
  constructor(private dataSource: DataSource) {}

  /**
   *
   * @param fireBrigadeId Id of the fire brigade from which the fire brigade chat and potentially district chat should be returned.
   * @param userId Id of the user from who all private chats should be returned.
   * @returns The fire brigade chat, all private chats, and the district chat if the user has the leader position ('Wehrleiter/in').
   */
  async findAll(fireBrigadeId: string, userId: string): Promise<ChatListItem[]> {
    const chats: ChatListItem[] = [];
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      // get fire brigade chat
      const fireBrigadeChat: FireBrigadeChat = await queryRunner.manager
        .createQueryBuilder(FireBrigadeChat, 'chat')
        .leftJoinAndSelect('chat.fireBrigade', 'fireBrigade')
        .leftJoinAndSelect('chat.messages', 'message')
        .leftJoinAndSelect('message.sender', 'sender')
        .where('fireBrigade.fireBrigadeId = :id', { id: fireBrigadeId })
        .getOne();
      const fireBrigadeChatListItem: ChatListItem = {
        chatId: fireBrigadeChat.chatId,
        name: 'Feuerwehr',
        messages: fireBrigadeChat.messages.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1)),
      };

      // get district chat
      const districtChatMap: DistrictChatMap = await queryRunner.manager.findOneBy(DistrictChatMap, {
        district: fireBrigadeChat.fireBrigade.district,
      });
      const districtChat: NormalChat = await queryRunner.manager
        .createQueryBuilder(NormalChat, 'chat')
        .leftJoinAndSelect('chat.messages', 'message')
        .leftJoinAndSelect('message.sender', 'sender')
        .where('chat.chatId = :id', { id: districtChatMap.chatId })
        .getOne();
      const districtChatListItem: ChatListItem = {
        chatId: districtChat.chatId,
        name: 'Landkreis',
        messages: districtChat.messages.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1)),
      };

      // get all private chats
      const privateChats: NormalChat[] = await queryRunner.manager
        .createQueryBuilder(NormalChat, 'chat')
        .leftJoinAndSelect('chat.users', 'user')
        .leftJoinAndSelect('chat.messages', 'message')
        .leftJoinAndSelect('message.sender', 'sender')
        .getMany();

      const userPosition: string = (await queryRunner.manager.findOneBy(User, { userId })).position;
      if (userPosition === 'Wehrleiter/in') {
        chats.push(districtChatListItem);
      }
      chats.push(fireBrigadeChatListItem);
      for (let chat of privateChats) {
        if (chat.users.length === 2 && chat.chatId !== districtChat.chatId) {
          if (chat.users[0].userId === userId || chat.users[1].userId === userId) {
            const index: number = chat.users[0].userId === userId ? 1 : 0;
            const name: string = (
              await queryRunner.manager.findOne(User, {
                where: { userId: chat.users[index].userId },
              })
            ).name.replace(';', ' ');
            chats.push({
              chatId: chat.chatId,
              name: name,
              messages: chat.messages.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1)),
            });
          }
        }
      }
      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }

    return chats;
  }

  /**
   * Creates a new private chat, if there is no existing private chat having the members given in the dto.
   * @param dto Data transfer object which contains all necessary data to create a new private chat.
   * @returns An object containing the id of the chat which was created. If the chat already exists, it contains the id of this chat.
   */
  async createOne(dto: PostChatRequestDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();
    let chat: NormalChat = new NormalChat();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const existingChats: any[] = await queryRunner.manager.find(NormalChat, {
        loadRelationIds: { relations: ['users'] },
      });
      let chatAlreadyExists: boolean = false;
      for (let c of existingChats) {
        if (c.users.length === 2) {
          if (dto.members.includes(c.users[0]) && dto.members.includes(c.users[1])) {
            chatAlreadyExists = true;
            chat = c;
          }
        }
      }
      if (!chatAlreadyExists) {
        const members: User[] = [];
        for (let userId of dto.members) {
          members.push(await queryRunner.manager.findOneBy(User, { userId }));
        }
        const newChat: NormalChat = new NormalChat();
        newChat.users = members;
        newChat.messages = [];
        chat = await queryRunner.manager.save(newChat);
      }
      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
      return { id: chat.chatId };
    }
  }

  /**
   * Creates and saves a new message for the chat identified by the given chat id.
   * @param chatId Id of the chat for which a new message should be created.
   * @param dto Data transfer object containing all necessary data to create a new message.
   * @returns The message which was created.
   */
  async createMessage(chatId: string, dto: PostMessageDto): Promise<any> {
    let message: Message = null;
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      let chat: Chat = await queryRunner.manager.findOne(NormalChat, {
        where: { chatId },
        relations: ['messages'],
        loadRelationIds: { relations: ['users'] },
      });
      if (chat === null) {
        chat = await queryRunner.manager.findOne(FireBrigadeChat, { where: { chatId }, relations: ['messages'] });
      }
      const user: User = await queryRunner.manager.findOneBy(User, { userId: dto.sender });
      message = new Message();
      message.chat = chat;
      message.content = dto.message;
      message.sender = user;
      await queryRunner.manager.save(Message, message);

      // limit messages to 100 for each chat
      if (chat.messages.length >= 100) {
        const sortedMessages: Message[] = chat.messages.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
        await queryRunner.manager.delete(Message, {
          messageId: sortedMessages[0].messageId,
        });
      }

      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
    const returnMessage = {
      messageId: message.messageId,
      createdAt: message.createdAt,
      content: message.content,
      sender: message.sender,
      chat: message.chat,
    };
    return returnMessage;
  }
}
