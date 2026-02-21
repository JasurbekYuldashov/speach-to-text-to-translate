import { Server } from "socket.io";
import { translateService } from "./translate.service";

export const socketService = (io: Server) => {
  let users: Record<string, { fromLang: string; toLang: string }> = {};
  io.on("connection", (socket) => {
    console.log("Connected:");
    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    socket.on("audio:start", (data: { fromLang: string; toLang: string }) => {
      users[socket.id] = {
        fromLang: data.fromLang,
        toLang: data.toLang,
      };
    });

    socket.on("audio:chunk", (chunk: Blob) =>
      translateService(users[socket.id], chunk, socket),
    );
  });
};
