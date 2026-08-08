"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Send } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useCreateChat } from "../hook/chat";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

function InputBox({ selectedMessage }: { selectedMessage: string }) {
  const [input, setInput] = useState<string>("");
  const [selectedModel, setSelectedModel] =
    useState<string>("gemini-2.5-flash");

  useEffect(() => {
    setInput(selectedMessage);
  }, [selectedMessage]);

  const { mutateAsync, isPending: isChatPending } = useCreateChat();

  const handleSubmit = async (e: any) => {
    try {
      e.preventDefault();

      if (!input.trim()) return;

      await mutateAsync({ content: input, model: selectedModel });
      toast.success(`Message sent: ${input} : model: ${selectedModel}`);

      console.log("Submitted message");
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error while submitting input: ", error.message);
      }
      toast.error("Error while sending message");
    } finally {
      setInput("");
    }
  };

  return (
    <div className="w-[55vw]">
      <form action="" onSubmit={handleSubmit}>
        <InputGroup className="p-1.5">
          <div className="w-full">
            <InputGroupTextarea
              id="input-text-area"
              placeholder="What do you want to buy?"
              className="h-32 overflow-y-auto resize-none leading-relaxed"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
          </div>
          <InputGroupAddon align="block-end">
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-full max-w-48 cursor-pointer">
                <SelectValue className="" placeholder="Select a Model" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Model</SelectLabel>
                  <SelectItem
                    className="cursor-pointer"
                    value="gemini-2.5-flash"
                  >
                    Gemini 2.5 Flash
                  </SelectItem>
                  <SelectItem className="cursor-pointer" value="gemini-2.5-pro">
                    Gemini 2.5 Pro
                  </SelectItem>
                  <SelectItem
                    className="cursor-pointer"
                    value="gemini-2.0-flash"
                  >
                    Gemini 2.0 Flash
                  </SelectItem>
                  <SelectItem className="cursor-pointer" value="gemini-2.0-pro">
                    Gemini 2.0 Pro
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            <InputGroupButton
              type="submit"
              variant={!input.trim() ? "ghost" : "default"}
              size="sm"
              className="ml-auto rounded-full"
              disabled={!input.trim() || isChatPending}
            >
              {isChatPending ? <Spinner /> : <Send />}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  );
}

export default InputBox;
