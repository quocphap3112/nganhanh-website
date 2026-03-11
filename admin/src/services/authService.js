import { api } from "./api";

export const authService = {
  login: async (payload) => {
    const response = await api.post("/api/auth/login", payload);
    return response.data;
  },
};