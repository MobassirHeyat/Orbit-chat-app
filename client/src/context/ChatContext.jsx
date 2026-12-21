/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api } from "../services/api";
import { useAuth } from "./AuthContext";
import socket from "../services/socket.js";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [users, setUsers] = useState([]); // users
  const [chats, setChats] = useState([]); // chats
  const [selectedUserId, setSelectedUserId] = useState("");
  const [loading, setLoading] = useState(true);
  const [conversationId, setConversationId] = useState(null);

  const { accessToken, user } = useAuth();



  //fetch all users at once on first token
  useEffect(() => {
    async function fetchData() {
      const users = await api.getUsers(accessToken);
      setUsers(users.allUsers);
      setLoading(false);
    }
    fetchData();
  }, [accessToken]);

  // this side effect runs to connect with socket instance
  useEffect(() => {
    if (!accessToken) return; // don't connect without a token

    socket.auth = { token: accessToken }; // must be set before connect()
    socket.connect();

    const onConnect = () => console.log("socket is connected");
    const onError = (err) => console.log("connect_error:", err.message);

    socket.on("connect", onConnect);
    socket.on("connect_error", onError);
    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onError);
      socket.disconnect();
    };
  }, [accessToken]);

  useEffect(() => {
    const onMessage = (message) => {
      setChats((current) =>
        current.some(
          (existing) => String(existing._id) === String(message._id),
        )
          ? current
          : [...current, message],
      );
    };

    socket.on("msg", onMessage);
    return () => socket.off("msg", onMessage);
  }, []);

  //to get conversationId after selecting a user
  useEffect(() => {
    if (!selectedUserId || !accessToken) {
      setConversationId("");
      return;
    }

    let cancelled = false;
    async function getConversation() {
      const res = await api.getConversation(accessToken, selectedUserId);
      if (!cancelled) setConversationId(res.conversation?._id ?? "");
    }
    getConversation();

    return () => {
      cancelled = true;
    };
  }, [selectedUserId, accessToken]);

  // useEffect(() => {
  //   console.log(chats);
  // }, [chats]);

  // fetch all chats at once
  useEffect(() => {
    (async () => {
      const res = await api.getChats(accessToken);
      setChats(res.allMessages);
    })();
    return () => {};
  }, [accessToken]);


  const sendMessage = useCallback(
    (text) => {
      if (!text.trim()) {
        return Promise.reject(new Error("Message cannot be empty."));
      }
      if (!conversationId) {
        return Promise.reject(new Error("No conversation is selected."));
      }

      return new Promise((resolve, reject) => {
        socket.timeout(10000).emit(
          "message",
          { conversationId, text: text.trim() },
          (error, response) => {
            if (error) {
              reject(error);
              return;
            }
            if (!response?.ok || !response.message) {
              reject(new Error(response?.error || "Message could not be sent."));
              return;
            }

            setChats((current) =>
              current.some(
                (existing) =>
                  String(existing._id) === String(response.message._id),
              )
                ? current
                : [...current, response.message],
            );
            resolve(response.message);
          },
        );
      });
    },
    [conversationId],
  );

  const value = useMemo(
    () => ({
      users,
      chats,
      selectedUserId,
      setSelectedUserId,
      sendMessage,
      loading,
      conversationId,
    }),
    [users, chats, selectedUserId, loading, sendMessage, conversationId],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error("useChat must be used inside ChatProvider");
  return context;
}
