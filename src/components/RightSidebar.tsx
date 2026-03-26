import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function RightSidebar() {
  const session = await auth();
  if (!session?.user?.id) return null;

  // Get IDs of users the current user already follows
  const following = await prisma.follow.findMany({
    where: { followerId: session.user.id },
    select: { followingId: true },
  });
  const followingIds = following.map((f) => f.followingId);

  // Get users the current user doesn't follow (excluding self)
  const suggestions = await prisma.user.findMany({
    where: {
      id: {
        notIn: [...followingIds, session.user.id],
      },
    },
    select: {
      id: true,
      name: true,
      username: true,
    },
    take: 3,
  });

  if (suggestions.length === 0) return null;

  return (
    <aside className="sticky top-0 hidden h-screen w-80 shrink-0 overflow-y-auto py-4 pl-6 lg:block">
      <div className="rounded-2xl bg-muted/50 p-4">
        <h2 className="mb-4 text-xl font-bold text-foreground">
          Who to follow
        </h2>

        <div className="flex flex-col gap-1">
          {suggestions.map((user) => {
            const initial = user.name.charAt(0).toUpperCase();
            const colors = [
              "#1DA1F2",
              "#794BC4",
              "#E0245E",
              "#F45D22",
              "#17BF63",
            ];
            let hash = 0;
            for (let i = 0; i < user.username.length; i++) {
              hash = user.username.charCodeAt(i) + ((hash << 5) - hash);
            }
            const color = colors[Math.abs(hash) % colors.length];

            return (
              <Link
                key={user.id}
                href={`/${user.username}`}
                className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-muted"
              >
                <div
                  className="flex size-10 shrink-0 items-center justify-center rounded-full text-white text-sm font-semibold"
                  style={{ backgroundColor: color }}
                >
                  {initial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">
                    {user.name}
                  </p>
                  <p className="truncate text-sm text-muted-foreground">
                    @{user.username}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
