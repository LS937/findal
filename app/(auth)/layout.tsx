import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import React, { ReactNode } from "react";

async function AuthLayout({ children }: { children: ReactNode }) {
  /* const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session?.user){
      redirect("/sign-in")
  } */

  return <div suppressHydrationWarning className="min-h-screen w-full p-32">{children}</div>;
}

export default AuthLayout;
