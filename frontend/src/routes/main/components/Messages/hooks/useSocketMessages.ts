import type { Socket } from "socket.io-client";
import { useTranslatedMessages } from "../../../../../store/useTranslatedMessages.ts";
import { useEffect } from "react";
import { useSocketStatus } from "../../../../../store/useSocketStatus.ts";

export const useSocketMessagesEvents = ({ socket }: { socket: Socket }) => {
  const { setMessages } = useTranslatedMessages();
  const { connected } = useSocketStatus();
  useEffect(() => {
    if (connected) {
      socket.on("transcription", (message: string) => {
        setMessages({ type: 100, message });
      });
      socket.on("translation", (message: string) => {
        setMessages({ type: 200, message });
      });
    }
  }, [connected]);
};
