import { chatsSeed, usersSeed } from "../data/mockData";
import { API_URL } from "../config/env.config.js";

const wait = (value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), 350));

export const api = {
  login: async ({ credential, password }) => {
    if (!credential || !password)
      throw new Error("Please enter your credentials.");
    const username = credential;
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    return data;
  },
  register: async ({ username, email, password }) => {
    if (!username || !email || !password)
      throw new Error("Please complete all required fields.");
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "Application/json",
      },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    return data;
  },
  getAccessToken: async () => {
    const response = await fetch(`${API_URL}/refresh-token`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "Application/json",
      },
    });
    if (!response.ok) {
      return false;
    }
    const data = await response.json();
    return data;
  },
  logOut: async () => {
    const response = await fetch(`${API_URL}/logout`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "Application/json",
      },
    });
    if (!response.ok) {
      return false;
    }
    const data = await response.json();
    return data;
  },
  getUsers: async (accessToken) => {
    const response = await fetch(`${API_URL}/get-all-users`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "Application/json",
        authorization: `Bearer ${accessToken}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    return data;
  },
  getMe: async (accessToken) => {
    const response = await fetch(`${API_URL}/get-me`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "Application/json",
        authorization: `Bearer ${accessToken}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    return data;
  },
  getChats: async (accessToken) => {
    const response = await fetch(`${API_URL}/get-chats`, {
      method: "GET",
      headers: {
        "Content-Type": "Application/json",
        authorization: `Bearer ${accessToken}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    return data;
  },
  getConversation: async (accessToken, receiverId) => {
    const response = await fetch(`${API_URL}/get-conversation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({receiverId}),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Something went wrong");
    }
    return data;
  },
};
