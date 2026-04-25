import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

const socketCorsOrigins = (process.env.CORS_ORIGINS || '*')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

@WebSocketGateway({
  cors: {
    origin: socketCorsOrigins.includes('*') ? '*' : socketCorsOrigins,
  },
})
export class ObjectsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: { id: string }) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: { id: string }) {
    console.log(`Client disconnected: ${client.id}`);
  }

  emitObjectCreated(newObject: any) {
    this.server.emit('objectCreated', newObject);
  }
}
