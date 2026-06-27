import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createChatWithMessage, deleteChat, getChatById, saveChat } from "../actions";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { MessageInterface } from "@/interface";

export const useCreateChat = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (values: any) => createChatWithMessage(values),
    onSuccess: (res) => {
      if (res.success && res.data) {
        const chat = res.data;
        queryClient.invalidateQueries({ queryKey: ["chats"] });
        router.push(`/chat/${chat.id}?autoTrigger=true`);
      } else {
        console.log("Error while creating chat");
        toast.error("Failed to create chat");
      }
    },
  });
};


export const useDeleteChat = (chatId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => deleteChat(chatId),
    onSuccess: (res) => {
      if (res.success && res.data) {
        queryClient.invalidateQueries({ queryKey: ["chats"] });
      }
      else {
        console.log("Error while deleting chat");
        toast.error("Failed to delete chat");
      }
    }
  })
}

export const useGetChatById = (chatId: string) => {
  return useQuery({
    queryKey: ["chat", chatId],
    queryFn: () => getChatById(chatId)
  })
}

export const useSaveChat = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["chats"],
    mutationFn: ({
      chatId,
      messages,
    }: {
      chatId: string;
      messages: MessageInterface[];
    }) => saveChat(chatId, messages),
    onSuccess: (res) => {
      if (res.success) {
        const chatId = res.data?.id;
        queryClient.invalidateQueries({ queryKey: ["chat", chatId] });
        toast.success("Chat Saved");
      }
    },
  });
}

