import { auth } from "@/lib/auth";
import { currentUser } from "@/modules/authentication/actions";
import UserCard from "@/modules/authentication/components/UserCard";
import ChatInterface from "@/modules/chat/components/ChatInterface";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await currentUser();
  

  return (
    <div className="h-full w-full">
      <ChatInterface user={ user } />
    </div>
  );
}
