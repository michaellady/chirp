import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import RightSidebar from "@/components/RightSidebar";
import ComposeBox from "@/components/ComposeBox";
import Timeline from "@/components/Timeline";

export default async function Home() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  // Get IDs of users the current user follows
  const following = await prisma.follow.findMany({
    where: { followerId: session.user.id },
    select: { followingId: true },
  });
  const followingIds = following.map((f) => f.followingId);
  const timelineUserIds = [...followingIds, session.user.id];

  // Fetch first page of tweets
  const tweets = await prisma.tweet.findMany({
    where: {
      authorId: { in: timelineUserIds },
    },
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
  });

  // Serialize dates for client components
  const serializedTweets = tweets.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
  }));

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl">
      <Navbar />

      <main className="flex min-h-screen flex-1 max-w-xl border-r border-border">
        <div className="flex w-full flex-col">
          {/* Header */}
          <div className="sticky top-0 z-10 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md">
            <h1 className="text-xl font-bold text-foreground">Home</h1>
          </div>

          {/* Compose */}
          <ComposeBox />

          {/* Timeline */}
          <Timeline initialTweets={serializedTweets} />
        </div>
      </main>

      <RightSidebar />
    </div>
  );
}
