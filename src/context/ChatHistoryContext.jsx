// src/context/ChatHistoryContext.jsx
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY_CHAT = "ssp-chat-history";

const ChatHistoryContext = createContext();

export function ChatHistoryProvider({ children }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY_CHAT);
    if (!raw) return;
    try {
      setMessages(JSON.parse(raw));
    } catch {
      setMessages([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CHAT, JSON.stringify(messages));
  }, [messages]);

  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  const value = useMemo(
    () => ({
      messages,
      addMessage,
      clearChat,
    }),
    [messages, addMessage, clearChat]
  );

  return (
    <ChatHistoryContext.Provider value={value}>
      {children}
    </ChatHistoryContext.Provider>
  );
}

export function useChatHistory() {
  const ctx = useContext(ChatHistoryContext);
  if (!ctx) {
    throw new Error("useChatHistory must be used within ChatHistoryProvider");
  }
  return ctx;
}