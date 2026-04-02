import { useQuery } from "@tanstack/react-query";
import { usersApi } from "../api/baseApi";
import { useUserStore } from "../store/userStore";

export const useUsers = () => {
  const usersStatus = useUserStore((state) => state.usersStatus);
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const users = await usersApi.getUsers();

      const firstSix = users.slice(0, 6);
      return firstSix;
    },
    select: (data) => {
      return data.map((user) => ({
        ...user,
        status: usersStatus[user.id] || "active",
      }));
    },
  });
};
