import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const cursor = searchParams.get("cursor");
  const userId = searchParams.get("userId");

  try {
    let whereClause;

    if (userId) {
      // Profile mode: tweets by a specific user
      whereClause = { authorId: userId };
    } else {
      // Home timeline: tweets from followed users + self
      const following = await prisma.follow.findMany({
        where: { followerId: session.user.id },
        select: { followingId: true },
      });

      const followingIds = following.map((f) => f.followingId);
      const timelineUserIds = [...followingIds, session.user.id];

      whereClause = { authorId: { in: timelineUserIds } };
    }

    const tweets = await prisma.tweet.findMany({
      where: whereClause,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
      ...(cursor
        ? {
            cursor: { id: cursor },
            skip: 1,
          }
        : {}),
    });

    const nextCursor =
      tweets.length === 20 ? tweets[tweets.length - 1].id : null;

    return Response.json({ tweets, nextCursor });
  } catch {
    return Response.json(
      { error: "Failed to fetch tweets" },
      { status: 500 }
    );
  }
}
