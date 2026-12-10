import type { IUser, IRegisterPayload, ILoginPayload } from "../types/auth.types";

const API_URL = "http://localhost:3001/api/auth";

export const authService = {
  async getMe(): Promise<IUser> {
    const response = await fetch(`${API_URL}/me`, {
      method: "GET",
      credentials: "include",
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to get current user");
    }


    return data.user;
  },

  register: async (payload: IRegisterPayload): Promise<IUser> => {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    })

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to get current user");
    }


    return data.user;

  },

  login: async (payload: ILoginPayload): Promise<IUser> => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(payload),
    })
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }
    return data.user;
  }
};

