import Chat from './chat';
import User from './user';

export default class Message {
  messageId!: string;
  createdAt!: string;
  content!: string;

  // references
  sender?: User;
  chat?: Chat;
}
