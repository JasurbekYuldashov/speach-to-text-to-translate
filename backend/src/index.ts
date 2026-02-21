import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import "./config";
import { ENVS } from "./constants/envs";
import { socketService } from "./services/socket.service";

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

socketService(io);

server.listen(ENVS.PORT || 3000, () => {
  console.log(`server running at http://localhost:${ENVS.PORT || 3000}`);
});
