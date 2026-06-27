import ActiveChatLoader from '@/modules/messages/components/ActiveChatLoader'
import MessageWithForm from '@/modules/messages/components/MessageWithForm'
import React from 'react'

async function ChatPage({ params }: { params: Promise<{ chatId: string }> }) {
  const { chatId } = await params;

  

  return (
      <div>
          <ActiveChatLoader />
      <MessageWithForm chatId={chatId}  />
    </div>
  )
}

export default ChatPage