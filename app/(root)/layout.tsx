import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { auth } from "@/lib/auth";
import { currentUser } from "@/modules/authentication/actions";
import { getAllChats } from "@/modules/chat/actions";
import { AppSidebar } from "@/modules/chat/components/AppSidebar";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import React, { ReactNode } from "react";

async function RootLayout({ children }: { children: ReactNode }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const user = await currentUser();
  console.log(user);

  const { data: allChats } = await getAllChats();

  // console.log(allChats);

  return (
    <SidebarProvider suppressHydrationWarning>
      <AppSidebar user={user} allChats={allChats || []} />
      <main className="w-full ">
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}

export default RootLayout;
