import { io } from "socket.io-client";

const socketBaseURL = import.meta.env.VITE_API_URL || "http://localhost:3000";

let socket;

export const getSocket = () => {
  if (!socket) {
    socket = io(socketBaseURL, {
      withCredentials: true,
      autoConnect: false,
    });
  }

  return socket;
};