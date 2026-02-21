import { useTranslatedMessages } from "../../../../store/useTranslatedMessages.ts";
import type { Socket } from "socket.io-client";
import { useSocketMessagesEvents } from "./hooks/useSocketMessages.ts";

interface IProps {
  socket: Socket;
}

const Messages = ({ socket }: IProps) => {
  const { messages } = useTranslatedMessages();
  useSocketMessagesEvents({ socket });

  return (
    <div className="messages">
      {messages.map((message, index) => (
        <p
          className={message.type == 100 ? "left" : "right"}
          key={`message-${index}`}
        >
          {message.message}
        </p>
      ))}
    </div>
  );
};

export default Messages;
