"use client";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/components/ai-elements/reasoning";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { MessageInterface } from "@/interface";
import { useSession } from "@/lib/auth-client";
import { MessageRole, MessageType } from "@/lib/generated/prisma/enums";
import { useStreamChat } from "@/modules/ai-agent/hook/ai-agent";
import { useGetChatById, useSaveChat } from "@/modules/chat/hook/chat";
import { BadgeRussianRubleIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

function MessageWithForm({ chatId }: { chatId: string }) {
  const {
    data: session,
    error: userError,
    isPending: userIsPending,
  } = useSession();

  const searchParams = useSearchParams();
  const autoTrigger = searchParams.get("autoTrigger") === "true";

  const {
    data,
    isPending: chatLoadPending,
    isError: chatLoadError,
    isSuccess: chatLoadSuccess,
  } = useGetChatById(chatId);

  const userId = session?.user.id as string;

  const previousMessages = data?.data?.messages ?? [];

  const [selectedModel, setSelectedModel] =
    useState<string>("gemini-2.5-flash");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<MessageInterface[]>([]);
  const messagesRef = useRef<MessageInterface[]>([]);
  const activeTurnModelRef = useRef<string>("gemini-2.5-flash");
  const [runningNode, setRunningNode] = useState<
    keyof typeof nodeMappingWithState | ""
  >("");
  const hasAutoTriggeredRef = useRef(false);

  const nodeMappingWithState = {
    classify_query: "working",
    general_query_node: "shaping",
    intent_node: "solving",
    youtube_fetch: "searching",
    youtube_tools: "connecting",
    youtube_structured: "weaving",
    specs_fetch: "searching",
    specs_tools: "connecting",
    specs_structured: "weaving",
    normalize_constraints: "breathing",
    winner: "shaping",
  } as const;

  type RunningNode = keyof typeof nodeMappingWithState | "";

  const applyMessages = (
    updater:
      | MessageInterface[]
      | ((prev: MessageInterface[]) => MessageInterface[]),
  ) => {
    setMessages((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      messagesRef.current = next;
      return next;
    });
  };

  useEffect(() => {
    if (chatLoadSuccess && messages.length === 0) {
      applyMessages(previousMessages);
    }
  }, [chatLoadSuccess, previousMessages, messages.length]);

  // console.log(previousMessages)
  // console.log(messages);
  const {
    mutateAsync: saveChat,
    isPending: chatSavePending,
    isError: chatSaveError,
  } = useSaveChat();

  const { mutateAsync, isPending, isError } = useStreamChat({
    onDebug: (node) => {
      setRunningNode(node in nodeMappingWithState ? (node as RunningNode) : "");
    },
    onToken: (token) => {
      applyMessages((prev) => {
        const last = prev[prev.length - 1];

        if (last?.messageRole === MessageRole.ASSISTANT) {
          return [
            ...prev.slice(0, -1),
            { ...last, content: last.content + token },
          ];
        }

        //this case will not happen in normal cases
        return [
          ...prev,
          {
            messageRole: MessageRole.ASSISTANT,
            content: token,
            chatId,
            model: activeTurnModelRef.current,
          },
        ];
      });
    },
    onFinished: async (finalText, userMessage) => {
      setRunningNode("");
      try {
        const nextMessages = (() => {
          const current = messagesRef.current;
          const last = current[current.length - 1];

          if (last?.messageRole === MessageRole.ASSISTANT) {
            return [
              ...current.slice(0, -1),
              { ...last, content: finalText, chatId },
            ];
          }

          return [
            ...current,
            {
              messageRole: MessageRole.ASSISTANT,
              messageType: MessageType.NORMAL,
              content: finalText,
              model: activeTurnModelRef.current,
              chatId,
            },
          ];
        })();

        applyMessages(nextMessages);
        await saveChat({ chatId, messages: nextMessages });
      } catch (error) {
        if (error instanceof Error) {
          console.log("Error occured while saving the chat: ", error.message);
        }
        console.log("Error occured while saving chat");
      }
    },
  });

  const handleSubmit = async () => {
    const userMsg = input.trim();
    if (!userMsg || isPending) return;
    const modelForTurn = selectedModel;
    activeTurnModelRef.current = modelForTurn;
    // console.log(messages);
    applyMessages((prev) => [
      ...prev,
      {
        messageRole: MessageRole.USER,
        content: userMsg,
        model: modelForTurn,
        chatId,
      },
      {
        messageRole: MessageRole.ASSISTANT,
        content: "",
        model: modelForTurn,
        chatId,
      },
    ]);

    setInput("");
    const message = userMsg;

    await mutateAsync({ message, chatId, userId });
  };

  useEffect(() => {
    (async () => {
      if (!autoTrigger || hasAutoTriggeredRef.current) return;
      if (
        previousMessages.at(previousMessages.length - 1)?.messageRole !==
        MessageRole.USER
      )
        return;

      const latestContent = previousMessages.at(-1)?.content?.trim();
      if (!latestContent) return;

      hasAutoTriggeredRef.current = true;
      activeTurnModelRef.current = selectedModel;
      applyMessages((prev) => [
        ...prev,
        {
          messageRole: MessageRole.ASSISTANT,
          content: "",
          model: selectedModel,
          chatId,
        },
      ]);

      setInput("");

      const message = latestContent;

      await mutateAsync({ message, chatId, userId });
    })();
  }, [autoTrigger, previousMessages]);

  // console.log(isError);

  useEffect(() => {
    if (!isError) return;
    applyMessages((prev) => {
      if (!prev.length) return prev;
      const lastMessage = prev[prev.length - 1];
      if (lastMessage.messageRole !== "ASSISTANT") return prev;
      return [
        ...prev.slice(0, -1),
        { ...lastMessage, content: "Something went wrong." },
      ];
    });
  }, [isError]);

  return (
    <div className="max-w-4xl mx-auto p-6 relative size-full rounded-lg border h-150">
      <div className="flex flex-col h-full">
        <Conversation>
          <ConversationContent>
            {chatLoadPending ? (
              <Badge variant="secondary">
                <Spinner data-icon="inline-start" />
                Fetching chats
              </Badge>
            ) : messages.length === 0 ? (
              <ConversationEmptyState
                icon={<BadgeRussianRubleIcon className="size-12" />}
                title="Start a conversation"
                description="Type a message below to begin chatting"
              />
            ) : (
              messages.map((message, index) => {
                const isLatestMessage = index === messages.length - 1;
                const showReasoning =
                  message.messageRole === MessageRole.ASSISTANT &&
                  isLatestMessage &&
                  (isPending || Boolean(runningNode));

                return (
                  <Message
                    from={
                      message.messageRole === "ASSISTANT" ? "assistant" : "user"
                    }
                    key={index}
                  >
                    {showReasoning && (
                      <Reasoning className="w-full" isStreaming={isPending}>
                        <ReasoningTrigger
                          nodeState={
                            runningNode
                              ? nodeMappingWithState[runningNode]
                              : "working"
                          }
                        />
                        {/* <ReasoningContent>{runningNode}</ReasoningContent> */}
                      </Reasoning>
                    )}
                    <MessageContent className="group-[.is-user]:text-black group-[.is-assistant]:text-white">
                      <MessageResponse>{message.content}</MessageResponse>
                    </MessageContent>
                  </Message>
                );
              })
            )}
          </ConversationContent>

          <ConversationScrollButton />
        </Conversation>
        <PromptInput
          onSubmit={() => handleSubmit()}
          className="mt-4 w-full max-w-2xl mx-auto relative p-5"
        >
          <PromptInputBody>
            <PromptInputTextarea
              value={input}
              placeholder="Write here"
              onChange={(e) => setInput(e.target.value)}
              className="pr-12"
            />
          </PromptInputBody>
          <PromptInputFooter>
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger
                size="sm"
                className="w-full max-w-48 cursor-pointer"
              >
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
          </PromptInputFooter>
          <PromptInputSubmit
            status={isPending ? "streaming" : "ready"}
            disabled={!input.trim() || isPending}
            className="absolute bottom-2 right-2"
          />
        </PromptInput>
      </div>
    </div>
  );
}

export default MessageWithForm;
