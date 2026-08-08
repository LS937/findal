import { createAuthClient } from "better-auth/react";
import { polarClient } from "@polar-sh/better-auth/client"; 

export const {signIn, signUp, useSession, signOut, checkout} = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
  plugins: [polarClient()]
});
