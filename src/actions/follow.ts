"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function followUser(
  targetUserId: string
): Promise<{ success: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "You must be logged in to follow users." };
  }

  if (targetUserId === session.user.id) {
    return { success: false, error: "You cannot follow yourself." };
  }

  try {
    await prisma.follow.create({
      data: {
        followerId: session.user.id,
        followingId: targetUserId,
      },
    });
  } catch (error: unknown) {
    // Unique constraint violation — already following
    if (
      error instanceof Error &&
      error.message.includes("Unique constraint")
    ) {
      return { success: false, error: "You are already following this user." };
    }
    return { success: false, error: "Something went wrong." };
  }

  revalidatePath("/[username]", "page");
  return { success: true };
}

export async function unfollowUser(
  targetUserId: string
): Promise<{ success: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return {
      success: false,
      error: "You must be logged in to unfollow users.",
    };
  }

  if (targetUserId === session.user.id) {
    return { success: false, error: "You cannot unfollow yourself." };
  }

  try {
    await prisma.follow.delete({
      where: {
        followerId_followingId: {
          followerId: session.user.id,
          followingId: targetUserId,
        },
      },
    });
  } catch {
    return { success: false, error: "You are not following this user." };
  }

  revalidatePath("/[username]", "page");
  return { success: true };
}
