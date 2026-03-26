import { CalendarDays } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import FollowButton from "@/components/FollowButton";

interface ProfileUser {
  id: string;
  name: string;
  username: string;
  bio: string | null;
  createdAt: Date;
  _count: {
    tweets: number;
    followers: number;
    following: number;
  };
}

interface ProfileHeaderProps {
  user: ProfileUser;
  isOwnProfile: boolean;
  isFollowing: boolean;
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

function formatJoinDate(date: Date): string {
  return `Joined ${date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`;
}

export default function ProfileHeader({
  user,
  isOwnProfile,
  isFollowing,
}: ProfileHeaderProps) {
  const initial = (user.name?.[0] ?? user.username[0]).toUpperCase();
  const avatarColor = getAvatarColor(user.name ?? user.username);

  return (
    <div className="w-full">
      {/* Banner area */}
      <div className="h-32 bg-muted sm:h-48" />

      <div className="px-4">
        {/* Avatar + Action row */}
        <div className="flex items-end justify-between -mt-10 sm:-mt-16 mb-3">
          <div
            className={`flex items-center justify-center rounded-full border-4 border-background ${avatarColor} size-20 sm:size-32`}
          >
            <span className="text-3xl font-bold text-white sm:text-5xl select-none">
              {initial}
            </span>
          </div>

          {!isOwnProfile && (
            <div className="mb-1">
              <FollowButton
                targetUserId={user.id}
                initialIsFollowing={isFollowing}
              />
            </div>
          )}
        </div>

        {/* Name & handle */}
        <div className="mb-3">
          <h1 className="text-xl font-extrabold leading-tight text-foreground">
            {user.name}
          </h1>
          <p className="text-sm text-muted-foreground">@{user.username}</p>
        </div>

        {/* Bio */}
        {user.bio && (
          <p className="mb-3 text-[15px] leading-relaxed text-foreground whitespace-pre-wrap">
            {user.bio}
          </p>
        )}

        {/* Joined date */}
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
          <CalendarDays className="size-4" />
          <span>{formatJoinDate(user.createdAt)}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm mb-4">
          <span>
            <span className="font-bold text-foreground">
              {user._count.following}
            </span>{" "}
            <span className="text-muted-foreground">Following</span>
          </span>
          <span>
            <span className="font-bold text-foreground">
              {user._count.followers}
            </span>{" "}
            <span className="text-muted-foreground">
              {user._count.followers === 1 ? "Follower" : "Followers"}
            </span>
          </span>
        </div>
      </div>

      <Separator />
    </div>
  );
}
