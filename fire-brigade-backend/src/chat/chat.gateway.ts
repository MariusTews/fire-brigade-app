import { WebSocketGateway, WebSocketServer, SubscribeMessage } from '@nestjs/websockets';

/**
 * @author Marius Tews
 * Gateway for websocket functionality for synchronized chatting.
 */

@WebSocketGateway({ cors: true })
export class ChatGateway {
  @WebSocketServer() server;

  @SubscribeMessage('chat')
  async onChat(client, message) {
    client.broadcast.emit('chat', message);
  }
}
