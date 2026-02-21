import { create } from "zustand";

interface Message {
  type: 100 | 200;
  message: string;
}
export interface State {
  messages: Message[];
  setMessages: (message: Message) => void;
}

export const useTranslatedMessages = create<State>((set) => ({
  messages: [],
  setMessages: (message: Message) =>
    set((state) => ({ messages: [...state.messages, message] })),
}));
