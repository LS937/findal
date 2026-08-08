import { streamChat } from "@/lib/api";
import { useMutation, useQuery } from "@tanstack/react-query";

type Props = {
  onToken: (token: string) => void;
  onDebug: (node: string) => void;
  onFinished: (finalText: string, userMessage: string) => Promise<void>;
};

export const useStreamChat = ({ onToken, onDebug, onFinished }: Props) => {
  return useMutation({
    mutationKey: ["chats"],
    mutationFn: async ({
      message,
      chatId,
      userId,
    }: {
      message: string;
      chatId: string;
      userId: string;
    }) => {
      const final = await streamChat(message, chatId, userId, onToken, onDebug);
      await onFinished(final, message);
      return final;
    },
  });
};
