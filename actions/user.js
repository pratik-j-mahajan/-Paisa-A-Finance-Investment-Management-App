"use server";

import { db } from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";

export async function createUser() {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        // Get the current user from Clerk
        const clerkUser = await currentUser();
        if (!clerkUser) throw new Error("User not found in Clerk");

        // Check if user already exists in database
        const existingUser = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (existingUser) {
            return { success: true, data: existingUser, alreadyExists: true };
        }

        // Create new user in database
        const user = await db.user.create({
            data: {
                clerkUserId: userId,
                email: clerkUser.emailAddresses[0]?.emailAddress || "",
                name: `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || "User",
                imageUrl: clerkUser.imageUrl || "",
            },
        });

        return { success: true, data: user, alreadyExists: false };
    } catch (error) {
        console.error("Error creating user:", error);
        return { success: false, error: error.message };
    }
}

export async function getUser() {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            return { success: false, error: "User not found" };
        }

        return { success: true, data: user };
    } catch (error) {
        console.error("Error getting user:", error);
        return { success: false, error: error.message };
    }
}

export async function updateUser(data) {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.update({
            where: { clerkUserId: userId },
            data: {
                name: data.name,
                imageUrl: data.imageUrl,
            },
        });

        return { success: true, data: user };
    } catch (error) {
        console.error("Error updating user:", error);
        return { success: false, error: error.message };
    }
}
