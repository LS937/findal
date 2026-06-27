import { MessageRole, MessageType } from "./lib/generated/prisma/enums"

export interface MessageInterface {
  id?: string
  messageRole: MessageRole
  messageType?: MessageType

  content: string
  model: string
  chatId: String 
  createdAt? : Date
  updatedAt?: Date
}


export interface ChatItem {
  id?: string
  title: string
  userId: string
  model: string
  messages: MessageInterface[]
  createdAt?: Date
updatedAt?: Date
}