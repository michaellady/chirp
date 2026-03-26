import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import RightSidebar from "@/components/RightSidebar";
import ProfileHeader from "@/components/ProfileHeader";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      _count: {
        select: {
          tweets: true,
          followers: true,
          following: true,
        },
      },
    },
  });

  if (!user) {
    notFound();
  }

  const session = await auth();
  const currentUserId = session?.user?.id;
  const isOwnProfile = currentUserId === user.id;

  let isFollowing = false;
  if (currentUserId && !isOwnProfile) {
    const existingFollow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: currentUserId,
          followingId: user.id,
        },
      },
    });
    isFollowing = !!existingFollow;
  }

  const tweets = await prisma.tweet.findMany({
    where: { authorId: user.id },
    orderBy: { id: "desc" },
    take: 20,
    include: {
      author: {
        select: {
          id: true,
          name: true,
          username: true,
        },
      },
    },
  });

  return (
    <div className="flex min-h-screen flex-col">
      <div className="mx-auto flex w-full max-w-7xl flex-1">
        {/* Left sidebar / Navbar */}
        <aside className="sticky top-0 hidden h-screen w-[72px] shrink-0 border-r border-border md:block xl:w-[240px]">
          <Navbar />
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 border-r border-border max-w-[600px]">
          {/* Sticky top bar */}
          <div className="sticky top-0 z-10 flex items-center gap-4 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md">
            <Link
              href="/"
              className="rounded-full p-1.5 transition-colors hover:bg-muted"
              aria-label="Back"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5 fill-current"
                aria-hidden="true"
              >
                <path d="M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z" />
              </svg>
            </Link>
            <div>
              <h2 className="text-lg font-bold leading-tight text-foreground">
                {user.name}
              </h2>
              <p className="text-xs text-muted-foreground">
                {user._count.tweets}{" "}
                {user._count.tweets === 1 ? "post" : "posts"}
              </p>
            </div>
          </div>

          {/* Profile header */}
          <ProfileHeader
            user={user}
            isOwnProfile={isOwnProfile}
            isFollowing={isFollowing}
          />

          {/* Tweets */}
          <div>
            {tweets.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <p className="text-xl font-bold text-foreground mb-1">
                  {isOwnProfile
                    ? "You haven't posted yet"
                    : `@${user.username} hasn't posted yet`}
                </p>
                <p className="text-sm text-muted-foreground">
                  When {isOwnProfile ? "you post" : "they post"}, those posts
                  will show up here.
                </p>
              </div>
            ) : (
              tweets.map((tweet) => (
                <article
                  key={tweet.id}
                  className="border-b border-border px-4 py-3 transition-colors hover:bg-muted/30"
                >
                  <div className="flex gap-3">
                    {/* Inline avatar for tweet */}
                    <Link
                      href={`/${tweet.author.username}`}
                      className="shrink-0"
                    >
                      <div
                        className={`flex size-10 items-center justify-center rounded-full ${getAvatarColor(tweet.author.name)} transition-opacity hover:opacity-90`}
                      >
                        <span className="text-sm font-bold text-white select-none">
                          {(
                            tweet.author.name?.[0] ??
                            tweet.author.username[0]
                          ).toUpperCase()}
                        </span>
                      </div>
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={`/${tweet.author.username}`}
                          className="font-bold text-foreground truncate hover:underline text-[15px]"
                        >
                          {tweet.author.name}
                        </Link>
                        <Link
                          href={`/${tweet.author.username}`}
                          className="text-muted-foreground text-sm truncate"
                        >
                          @{tweet.author.username}
                        </Link>
                        <span className="text-muted-foreground">·</span>
                        <time
                          className="text-muted-foreground text-sm shrink-0"
                          dateTime={tweet.createdAt.toISOString()}
                        >
                          {formatRelativeTime(tweet.createdAt)}
                        </time>
                      </div>
                      <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-wrap break-words mt-0.5">
                        {tweet.content}
                      </p>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </main>

        {/* Right sidebar */}
        <aside className="sticky top-0 hidden h-screen w-[350px] shrink-0 lg:block">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
}

function getAvatarColor(name: string): string {
  const colors = [
    "bg-blue-500",
    "bg-purple-500",
    "bg-green-500",
    "bg-orange-500",
    "bg-pink-500",
    "bg-teal-500",
    "bg-indigo-500",
    "bg-rose-500",
    "bg-cyan-500",
    "bg-amber-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return `${diffSec}s`;
  if (diffMin < 60) return `${diffMin}m`;
  if (diffHr < 24) return `${diffHr}h`;
  if (diffDay < 7) return `${diffDay}d`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(date.getFullYear() !== now.getFullYear() && { year: "numeric" }),
  });
}
