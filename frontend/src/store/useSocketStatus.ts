import { create } from "zustand";

export interface SocketStatusState {
  connected: boolean;
  changeSocketStatus: () => void;
}

export const useSocketStatus = create<SocketStatusState>((set) => ({
  connected: false,
  changeSocketStatus: () => set((state) => ({ connected: !state.connected })),
}));
