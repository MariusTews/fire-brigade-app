import Message from 'src/model/message';

export default class ChatListItem {
  chatId!: string;
  name!: string;
  messages!: Message[];
}
