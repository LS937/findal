"use client";

import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ChevronDown,
  MoreHorizontal,
  PenBoxIcon,
  StarsIcon,
  Search,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import UserCard from "@/modules/authentication/components/UserCard";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { useDeleteChat } from "../hook/chat";
import { toast } from "sonner";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import DeleteDialog from "./DeleteDialog";
import { useRouter } from "next/navigation";
import { MessageRole, MessageType } from "@/lib/generated/prisma/enums";
import { ChatItem } from "@/interface";
import { Edu_NSW_ACT_Cursive } from "next/font/google";

const findal_font = Edu_NSW_ACT_Cursive({ subsets: ["latin"], weight: "500" });

export function AppSidebar({
  user,
  allChats,
}: {
  user: any;
  allChats: ChatItem[];
}) {
  /*  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []); */
  const router = useRouter();
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const query = searchQuery.toLowerCase();

  const filteredChats = React.useMemo<ChatItem[]>(
    () =>
      allChats.filter((chat) => {
        // console.log(chat.messages);
        return (
          chat.title.toLowerCase().includes(query) ||
          chat.messages.some((msg: any) => msg.content.includes(query))
        );
      }),
    [query, allChats],
  );

  const groupedChats = React.useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const groups: {
      today: ChatItem[];
      yesterday: ChatItem[];
      lastWeek: ChatItem[];
      older: ChatItem[];
    } = {
      today: [],
      yesterday: [],
      lastWeek: [],
      older: [],
    };

    filteredChats.forEach((chat) => {
      const chatDate = new Date(chat.createdAt as Date);

      if (chatDate >= today) {
        groups.today.push(chat);
      } else if (chatDate >= yesterday) {
        groups.yesterday.push(chat);
      } else if (chatDate >= lastWeek) {
        groups.lastWeek.push(chat);
      } else {
        groups.older.push(chat);
      }
    });

    return groups;
  }, [filteredChats]);

  // groupedChats.lastWeek.map((chat) => console.log(chat.title));

  const [selectedChatId, setSelectedChatId] = React.useState<string>("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
    React.useState<boolean>(false);
  const { mutateAsync, isPending } = useDeleteChat(selectedChatId);

  const handleDelete = async () => {
    try {
      await mutateAsync();
      toast.success("Chat deleted successfully");
      setIsDeleteDialogOpen(false);
    } catch (error) {
      if (error instanceof Error) {
        console.error("Error occuring while deleting chat: ", error.message);
      }
    }
  };

  return (
    <Sidebar variant="sidebar">
      <SidebarHeader className="pt-4 flex flex-col gap-4">
        <div className="space-y-8 flex flex-col items-center">
          <h1 className={findal_font.className}>Findal</h1>
        </div>
      </SidebarHeader>

      <SidebarContent className="mt-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenuItem>
              <SidebarMenuButton
                variant={"default"}
                size={"sm"}
                className="w-full cursor-pointer text-xs"
                onClick={() => router.push("/")}
              >
                <span>
                  <PenBoxIcon />
                </span>
                New Chat
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                variant={"default"}
                size={"sm"}
                className="w-full cursor-pointer text-xs"
                onClick={() => router.push("/upgrade")}
              >
                <span>
                  <StarsIcon />
                </span>
                Upgrade
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <InputGroup className="max-w-xs h-8 has-[[data-slot=input-group-control]:focus-visible]:border-input">
                <InputGroupInput
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-xs md:text-xs h-8 focus-visible:ring-0 focus-visible:border-input"
                />
                <InputGroupAddon>
                  <Search className="size-3.5"/>
                </InputGroupAddon>
              </InputGroup>
            </SidebarMenuItem>
          </SidebarGroupContent>
        </SidebarGroup>
        {filteredChats.length == 0 ? (
          <SidebarGroup>
            <h2 className="text-muted-foreground text-xs">No chats yet...</h2>
          </SidebarGroup>
        ) : (
          <>
            {Object.entries(groupedChats).map(
              ([group, chats]) =>
                chats.length > 0 && (
                  <Collapsible
                    key={group}
                    defaultOpen
                    className="group/collapsible"
                  >
                    <SidebarGroup>
                      <SidebarGroupLabel asChild>
                        <CollapsibleTrigger>
                          {group.charAt(0).toUpperCase() + group.slice(1)}
                          <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                        </CollapsibleTrigger>
                      </SidebarGroupLabel>
                      <CollapsibleContent>
                        <SidebarGroupContent>
                          <SidebarMenu>
                            {chats.map((chat) => (
                              <SidebarMenuItem key={chat.id}>
                                <SidebarMenuButton
                                  asChild
                                  className="h-full text-xs w-full"
                                  onClick={() =>
                                    setSelectedChatId(chat.id as string)
                                  }
                                >
                                  <Link href={`/chat/${chat.id}`}>
                                    {chat.title}
                                  </Link>
                                </SidebarMenuButton>
                                <SidebarMenuAction className="cursor-pointer">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <MoreHorizontal />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                      <DropdownMenuGroup>
                                        <DropdownMenuItem
                                          variant="destructive"
                                          className="cursor-pointer"
                                          onSelect={(event) => {
                                            event.preventDefault();
                                            setSelectedChatId(
                                              chat.id as string,
                                            );
                                            setIsDeleteDialogOpen(true);
                                          }}
                                        >
                                          <span>
                                            <Trash2 />
                                          </span>
                                          Delete
                                        </DropdownMenuItem>
                                      </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </SidebarMenuAction>
                              </SidebarMenuItem>
                            ))}
                          </SidebarMenu>
                        </SidebarGroupContent>
                      </CollapsibleContent>
                    </SidebarGroup>
                  </Collapsible>
                ),
            )}
          </>
        )}
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className="pb-4">
        <div className="flex items-start">
          <UserCard user={user} />
        </div>
      </SidebarFooter>

      <DeleteDialog
        isDeleteDialogOpen={isDeleteDialogOpen}
        setIsDeleteDialogOpen={setIsDeleteDialogOpen}
        OnhandleDelete={handleDelete}
        isPending={isPending}
      />
    </Sidebar>
  );
}
