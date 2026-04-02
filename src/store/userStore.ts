import { create } from "zustand";
import type { UserStatus, UserBM } from "../api/types";

interface UserStore {
  usersStatus: Record<number, UserStatus>;
  usersData: Record<number, UserBM>;
  setStatus: (id: number, status: UserStatus) => void;
  archiveUser: (id: number) => void;
  hideUser: (id: number) => void;
  restoreFromArchive: (id: number) => void;
  saveUserData: (id: number, data: Partial<UserBM>) => void;
  getUserData: (id: number) => UserBM | undefined;
  reset: () => void;
}

export const useUserStore = create<UserStore>()((set, get) => ({
  usersStatus: {},
  usersData: {},

  setStatus: (id, status) =>
    set((state) => ({
      usersStatus: { ...state.usersStatus, [id]: status },
    })),

  archiveUser: (id) =>
    set((state) => ({
      usersStatus: { ...state.usersStatus, [id]: "archived" },
    })),

  hideUser: (id) =>
    set((state) => ({
      usersStatus: { ...state.usersStatus, [id]: "hidden" },
    })),

  restoreFromArchive: (id) =>
    set((state) => ({
      usersStatus: { ...state.usersStatus, [id]: "active" },
    })),

  saveUserData: (id, data) =>
    set((state) => ({
      usersData: {
        ...state.usersData,
        [id]: {
          ...state.usersData[id],
          ...data,
          id,
        },
      },
    })),

  getUserData: (id) => {
    return get().usersData[id];
  },

  reset: () => set({ usersStatus: {}, usersData: {} }),
}));
