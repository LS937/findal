"use server";
import { MessageInterface } from "@/interface";
import { db } from "@/lib/db";
import { MessageRole, MessageType } from "@/lib/generated/prisma/enums";
import { currentUser } from "@/modules/authentication/actions";
import { revalidatePath } from "next/cache";

export const createChatWithMessage = async (values: any) => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        success: false,
        message: "User is not authenticated",
      };
    }
    const content = values.content;
    const model = values.model;

    if (!content || !content.trim()) {
      return {
        success: false,
        message: "Message content is required",
      };
    }

    const title = content.slice(0, 50) + (content.length > 50 ? "..." : "");

    const chat = await db.chat.create({
      data: {
        title,
        model,
        userId: user.id,
        messages: {
          create: {
            messageRole: MessageRole.USER,
            messageType: MessageType.NORMAL,
            content,
            model,
          },
        },
      },
    });

    revalidatePath("/");

    return {
      success: true,
      message: "New chat created",
      data: chat,
    };
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error while creating a new chat: ", error.message);
      return {
        success: false,
        message: "Error while creating a new chat: " + error.message,
      };
    }

    return {
      success: false,
      message: error,
    };
  }
};

export const getAllChats = async () => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        success: false,
        message: "User is not authenticated",
      };
    }
    const allChats = await db.chat.findMany({
      where: { userId: user.id },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (!allChats) {
      return {
        success: false,
        message: "Chats are null",
      };
    }

    return {
      success: true,
      message: "Chats fetched successfully",
      data: allChats,
    };
  } catch (error) {
    if (error instanceof Error) {
      console.log("Error occured while fetching all chats: ", error.message);
      return {
        success: false,
        message: "Error occured while fetching all chats: " + error.message,
      };
    }
    return {
      success: false,
      message: "Error occured while fetching all chats: " + error,
    };
  }
};

export const deleteChat = async (chatId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        success: false,
        message: "User is not authenticated",
      };
    }

    const chatToBeDeleted = await db.chat.findUnique({
      where: { id: chatId, userId: user.id },
    });

    if (!chatToBeDeleted) {
      return {
        success: false,
        message: "Something went wrong.",
      };
    }

    const deletedChat = await db.chat.delete({
      where: { id: chatId, userId: user.id },
    });

    revalidatePath("/");

    return {
      success: true,
      message: "Chat deleted successfully",
      data: deletedChat,
    };
  } catch (error) {
    if (error instanceof Error) {
      console.log(
        "Error occured while deleting selected chat: ",
        error.message,
      );
    }
    return {
      success: false,
      message: "Error occured while deleting selected chat",
    };
  }
};

export const getChatById = async (chatId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        success: false,
        message: "User is not authenticated",
      };
    }

    const chat = await db.chat.findUnique({
      where: { id: chatId, userId: user.id },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!chat) {
      return {
        success: false,
        message: "Chat not found.",
      };
    }

    return {
      success: true,
      message: "Chat found successfully.",
      data: chat,
    };
  } catch (error) {
    if (error instanceof Error) {
      console.log(
        "Error occured while deleting selected chat: ",
        error.message,
      );
    }
    return {
      success: false,
      message: "Error occured while deleting selected chat",
    };
  }
};

export const saveChat = async (
  chatId: string,
  messages: MessageInterface[],
) => {
  try {
    const user = await currentUser();
    if (!user) {
      return {
        success: false,
        message: "User is not authenticated",
      };
    }

    const existingChat = await db.chat.findUnique({
      where: { id: chatId, userId: user.id },
      include: {
        messages: {
          select: { id: true },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!existingChat) {
      return {
        success: false,
        message: "Chat not found.",
      };
    }

    const existingCount = existingChat.messages.length;
    const incomingNewMessages = messages.slice(existingCount).filter((m) => {
      return Boolean(m.content?.trim());
    });

    const chat = await db.chat.update({
      where: { id: chatId },
      data: {
        messages: {
          create: incomingNewMessages.map((m) => ({
            messageRole: m.messageRole,
            messageType: m.messageType ?? MessageType.NORMAL,
            content: m.content,
            model: m.model,
          })),
        }
      },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    return {
      success: true,
      message: "Chat saved successfully",
      data: chat
    }

  } catch (error) {
    if (error instanceof Error) {
      console.log("Error while saving chat: ", error.message);
    }
    return {
      success: false,
      message: "Error while saving chat"
    }
  }
};
