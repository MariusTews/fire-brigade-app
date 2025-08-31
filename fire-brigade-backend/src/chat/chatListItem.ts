import Message from './message.entity';

export default class ChatListItem {
  chatId: string;
  name: string;
  messages: Message[];
}
