import type { UserDTO, UserBM } from "./types";

import {
  mapSingleUserDTOtoBM,
  mapUsersDTOtoBM,
} from "./mapers/mapUserDTOtoModel";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export const usersApi = {
  getUsers: async (): Promise<UserBM[]> => {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }
    const data: UserDTO[] = await response.json();
    return mapUsersDTOtoBM(data);
  },
  getUserById: async (id: number): Promise<UserBM> => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch user with id ${id}`);
    }
    const data: UserDTO = await response.json();
    return mapSingleUserDTOtoBM(data);
  },
};
