import { auth } from "@/lib/auth";
import { currentUser } from "@/modules/authentication/actions";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import React, { ReactNode } from "react";

async function UpgradeLayout({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

export default UpgradeLayout;
