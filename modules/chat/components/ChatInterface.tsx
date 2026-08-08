"use client";
import React, { useState } from "react";
import ChatWelcomeTabs from "./ChatWelcomeTabs";
import { toast } from "sonner";
import InputBox from "./InputBox";
import {InfoIcon} from "lucide-react"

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
          Hey there! <span className="italic">{user.name}</span>
        </h1>
      </div>
      <div>
        <InputBox selectedMessage={selectedMessage} />
      </div>
      <div className="flex flex-col items-center justify-center gap-4">
        <ChatWelcomeTabs onHandleSelectedMessage={handleSelectedMessage} />
        <p className="text-xs text-muted-foreground/70 px-1 flex items-center gap-2">
          <span><InfoIcon size={10}/></span>
          Disclaimer: Findal researches deeply — this usually takes a bit longer than a
          normal chatbot, but the answer is worth it.
        </p>
      </div>
    </div>
  );
}

export default ChatInterface;
