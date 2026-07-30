import { Server } from 'socket.io';

let io;

export const initSocketManager = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    socket.on('join', (userId) => {
      if (userId) {
        socket.join(userId.toString());
      }
    });
  });

  return io;
};

export { io };