import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { STORAGE_KEYS, loadInitialConversations, writeStorage } from '../utils/storage';
import { useAuth } from './AuthContext';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { currentUser } = useAuth();
  const [conversations, setConversations] = useState(() => loadInitialConversations());

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CONVERSATIONS, conversations);
  }, [conversations]);

  const userConversations = useMemo(() => {
    if (!currentUser) return [];
    return conversations
      .filter((conv) => conv.participants.includes(currentUser.id))
      .sort((a, b) => {
        const lastA = a.messages[a.messages.length - 1]?.timestamp || a.createdAt || '';
        const lastB = b.messages[b.messages.length - 1]?.timestamp || b.createdAt || '';
        return new Date(lastB).getTime() - new Date(lastA).getTime();
      });
  }, [conversations, currentUser]);

  const totalUnreadCount = useMemo(() => {
    if (!currentUser) return 0;
    return userConversations.reduce(
      (sum, conv) => sum + (conv.unreadBy?.[currentUser.id] || 0),
      0
    );
  }, [userConversations, currentUser]);

  const markConversationRead = useCallback(
    (conversationId) => {
      if (!currentUser || !conversationId) return;
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== conversationId) return conv;
          if ((conv.unreadBy?.[currentUser.id] || 0) === 0) return conv;
          return {
            ...conv,
            unreadBy: {
              ...conv.unreadBy,
              [currentUser.id]: 0,
            },
          };
        })
      );
    },
    [currentUser]
  );

  const startConversation = useCallback(
    (targetUserId) => {
      if (!currentUser || !targetUserId || targetUserId === currentUser.id) return null;

      const existing = conversations.find(
        (conv) =>
          conv.participants.includes(currentUser.id) && conv.participants.includes(targetUserId)
      );

      if (existing) {
        markConversationRead(existing.id);
        return existing.id;
      }

      const newConversation = {
        id: `conv-${Date.now()}`,
        participants: [currentUser.id, targetUserId],
        createdAt: new Date().toISOString(),
        unreadBy: {
          [currentUser.id]: 0,
          [targetUserId]: 0,
        },
        messages: [],
      };

      setConversations((prev) => [newConversation, ...prev]);
      return newConversation.id;
    },
    [currentUser, conversations, markConversationRead]
  );

  const sendMessage = useCallback(
    (conversationId, text) => {
      if (!currentUser) return { ok: false, error: 'Not authenticated.' };
      const cleanText = (text || '').trim();
      if (!cleanText) return { ok: false, error: 'Message cannot be empty.' };

      const newMsg = {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        senderId: currentUser.id,
        text: cleanText,
        timestamp: new Date().toISOString(),
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== conversationId) return conv;
          const recipientId = conv.participants.find((id) => id !== currentUser.id);
          return {
            ...conv,
            unreadBy: {
              ...conv.unreadBy,
              [currentUser.id]: 0,
              ...(recipientId
                ? { [recipientId]: (conv.unreadBy?.[recipientId] || 0) + 1 }
                : {}),
            },
            messages: [...conv.messages, newMsg],
          };
        })
      );

      return { ok: true, message: newMsg };
    },
    [currentUser]
  );

  const value = {
    conversations: userConversations,
    totalUnreadCount,
    startConversation,
    sendMessage,
    markConversationRead,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error('useChat must be used inside a ChatProvider');
  }
  return ctx;
}
