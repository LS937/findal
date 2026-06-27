"use client";
import React, { useState } from "react";
import ChatWelcomeTabs from "./ChatWelcomeTabs";
import { toast } from "sonner";
import InputBox from "./InputBox";

function ChatInterface({ user }: { user: any }) {
  const [selectedMessage, setSelectedMessage] = useState<string>("");

  const handleSelectedMessage = (message: string) => {
    setSelectedMessage(message);
  };
  console.log(selectedMessage);

  return (
    <div className="flex flex-col items-center pt-[25vh] gap-8">
      <div>
        <h1 className="text-4xl">
          Good evening, <span className="italic">{user.name}</span>
        </h1>
      </div>
      <div>
        <InputBox selectedMessage={selectedMessage} />
      </div>
      <div>
        <ChatWelcomeTabs onHandleSelectedMessage={handleSelectedMessage} />
      </div>
    </div>
  );
}

export default ChatInterface;
