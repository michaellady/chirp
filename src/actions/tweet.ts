"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { tweetSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";

export async function createTweet(content: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in to tweet." };
  }

  const parsed = tweetSchema.safeParse({ content });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    const tweet = await prisma.tweet.create({
      data: {
        content: parsed.data.content,
        authorId: session.user.id,
      },
      include: {
        author: true,
      },
    });

    revalidatePath("/");

    return { success: true, tweet };
  } catch {
    return { error: "Failed to create tweet. Please try again." };
  }
}
