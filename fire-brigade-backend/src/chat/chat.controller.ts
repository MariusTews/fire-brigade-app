import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ChatService } from './chat.service';
import ChatListItem from './chatListItem';
import PostChatRequestDto from './postChatRequestDto';
import PostMessageDto from './PostMessageDto';
import Message from './message.entity';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get(':fireBrigadeId/:userId')
  async getChats(
    @Param('fireBrigadeId') fireBrigadeId: string,
    @Param('userId') userId: string,
  ): Promise<ChatListItem[]> {
    return await this.chatService.findAll(fireBrigadeId, userId);
  }

  @Post('')
  async postChat(@Body() dto: PostChatRequestDto): Promise<any> {
    return await this.chatService.createOne(dto);
  }

  @Post(':chatId/message')
  async postMessage(@Param('chatId') chatId: string, @Body() dto: PostMessageDto): Promise<any> {
    return await this.chatService.createMessage(chatId, dto);
  }
}
