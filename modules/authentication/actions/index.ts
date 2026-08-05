"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db";
import { headers } from "next/headers"

export const currentUser = async () => {
    try {
        const session = await auth.api.getSession({
          headers: await headers(),
        }); 

        if (session?.user.id) {
            const user = await db.user.findUnique({
                where: { id: session.user.id },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    image: true,
                    createdAt: true,
                    updatedAt: true,
                    isPro: true
                }
            })

            return user;
        }
        return null;

    } catch (error) {
        if (error instanceof Error) {
            console.log("Error occured while fetching current session: ", error.message);
        }
        return null;
    }
}