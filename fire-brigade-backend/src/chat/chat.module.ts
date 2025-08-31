import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ChatController } from './chat.controller';
import Chat from 'src/chat/chat.entity';
import { ChatService } from './chat.service';
import DistrictChatMap from 'src/chat/districtChatMap.entity';
import FireBrigadeChat from 'src/chat/fireBrigadeChat.entity';
import Message from 'src/chat/message.entity';
import NormalChat from 'src/chat/normalChat.entity';
import { ChatGateway } from './chat.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Chat, NormalChat, FireBrigadeChat, Message, DistrictChatMap])],
  providers: [ChatService, ChatGateway],
  controllers: [ChatController],
  exports: [TypeOrmModule],
})
export class ChatModule {}
