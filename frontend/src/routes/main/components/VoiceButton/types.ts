import type { Socket } from "socket.io-client";

export interface IProps {
  socket: Socket;
  fromLang: string;
  toLang: string;
}
