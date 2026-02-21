import { useRef } from "react";
import { io } from "socket.io-client";

export const useSocket = () => {
  return useRef(io(import.meta.env.VITE_API_BASE_URL, { autoConnect: false }))
    .current;
};
