"use client";

import Link from "next/link";
import { MessageCircle, Repeat2, Heart, Share } from "lucide-react";

interface TweetAuthor {
  id: string;
  name: string;
  username: string;
}

export interface TweetData {
  id: string;
  content: string;
  authorId: string;
  createdAt: string | Date;
  author: TweetAuthor;
}

function getAvatarColor(username: string): string {
  const colors = [
    "#1DA1F2",
    "#794BC4",
    "#E0245E",
    "#F45D22",
    "#17BF63",
    "#FFAD1F",
    "#E0245E",
    "#1DA1F2",
  ];
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function formatRelativeTime(date: string | Date): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return `${diffSeconds}s`;
  if (diffMinutes < 60) return `${diffMinutes}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;

  return then.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function TweetCard({ tweet }: { tweet: TweetData }) {
  const avatarColor = getAvatarColor(tweet.author.username);
  const initial = tweet.author.name.charAt(0).toUpperCase();

  return (
    <article className="flex gap-3 px-4 py-3 border-b border-border transition-colors hover:bg-muted/50 cursor-pointer">
      <Link
        href={`/${tweet.author.username}`}
        className="shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex size-10 items-center justify-center rounded-full text-white text-sm font-semibold"
          style={{ backgroundColor: avatarColor }}
        >
          {initial}
        </div>
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1 text-sm">
          <Link
            href={`/${tweet.author.username}`}
            className="truncate font-bold text-foreground hover:underline"
            onClick={(e) => e.stopPropagation()}
          >
            {tweet.author.name}
          </Link>
          <Link
            href={`/${tweet.author.username}`}
            className="truncate text-muted-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            @{tweet.author.username}
          </Link>
          <span className="text-muted-foreground">·</span>
          <span className="shrink-0 text-muted-foreground">
            {formatRelativeTime(tweet.createdAt)}
          </span>
        </div>

        <p className="mt-0.5 whitespace-pre-wrap break-words text-[15px] leading-5 text-foreground">
          {tweet.content}
        </p>

        <div className="mt-2 flex max-w-md justify-between">
          <button
            type="button"
            className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-[#1DA1F2]"
          >
            <div className="rounded-full p-1.5 transition-colors group-hover:bg-[#1DA1F2]/10">
              <MessageCircle className="size-4" />
            </div>
            <span className="text-xs">0</span>
          </button>

          <button
            type="button"
            className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-[#17BF63]"
          >
            <div className="rounded-full p-1.5 transition-colors group-hover:bg-[#17BF63]/10">
              <Repeat2 className="size-4" />
            </div>
            <span className="text-xs">0</span>
          </button>

          <button
            type="button"
            className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-[#E0245E]"
          >
            <div className="rounded-full p-1.5 transition-colors group-hover:bg-[#E0245E]/10">
              <Heart className="size-4" />
            </div>
            <span className="text-xs">0</span>
          </button>

          <button
            type="button"
            className="group flex items-center gap-1 text-muted-foreground transition-colors hover:text-[#1DA1F2]"
          >
            <div className="rounded-full p-1.5 transition-colors group-hover:bg-[#1DA1F2]/10">
              <Share className="size-4" />
            </div>
          </button>
        </div>
      </div>
    </article>
  );
}
