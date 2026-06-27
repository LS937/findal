import { create } from "zustand";

interface ChatState {
  chats: any[];
  messages: any[];
  activeChatId: string | null;
  triggeredChats: Set<string>;
  setChats: (chats: any[]) => void;
  setMessages: (messages: any[]) => void;
  setActiveChatId: (chatId: string) => void;
  addChat: (chat: any) => void;
  addMessage: (message: any) => void;
  clearMessages: () => void;
  markChatAsTriggered: (chatId: string) => void;
  hasChatBeenTriggered: (chatId: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  chats: [],
  messages: [],
  activeChatId: null,
  triggeredChats: new Set(),

  setChats: (chats: any[]) => set({ chats }),
  setMessages: (messages: any[]) => set({ messages }),
  setActiveChatId: (chatId: string) => set({ activeChatId: chatId }),

  addChat: (chat: any) => set({ chats: [...get().chats, chat] }),
  addMessage: (message: any) => set({ messages: [...get().messages, message] }),
  clearMessages: () => set({ messages: [] }),
  markChatAsTriggered: (chatId) => {
    const triggered = new Set(get().triggeredChats);
    triggered.add(chatId || "");
    set({ triggeredChats: triggered });
  },
  hasChatBeenTriggered: (chatId) => {
    return get().triggeredChats.has(chatId);
  },
}));
