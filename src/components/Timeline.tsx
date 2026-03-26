"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TweetCard, { type TweetData } from "@/components/TweetCard";
import { Button } from "@/components/ui/button";

interface TimelineProps {
  initialTweets: TweetData[];
  userId?: string;
}

export default function Timeline({ initialTweets, userId }: TimelineProps) {
  const [tweets, setTweets] = useState<TweetData[]>(initialTweets);
  const [nextCursor, setNextCursor] = useState<string | null>(
    initialTweets.length === 20
      ? initialTweets[initialTweets.length - 1].id
      : null
  );
  const [isPending, startTransition] = useTransition();

  function loadMore() {
    if (!nextCursor || isPending) return;

    startTransition(async () => {
      const params = new URLSearchParams({ cursor: nextCursor });
      if (userId) params.set("userId", userId);

      const res = await fetch(`/api/tweets?${params.toString()}`);
      if (!res.ok) return;

      const data = await res.json();
      setTweets((prev) => [...prev, ...data.tweets]);
      setNextCursor(data.nextCursor);
    });
  }

  if (tweets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-xl font-bold text-foreground">
          Nothing to see here yet
        </p>
        <p className="mt-1 text-muted-foreground">
          Follow some people or post your first tweet!
        </p>
      </div>
    );
  }

  return (
    <div>
      <AnimatePresence initial={false}>
        {tweets.map((tweet) => (
          <motion.div
            key={tweet.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <TweetCard tweet={tweet} />
          </motion.div>
        ))}
      </AnimatePresence>

      {nextCursor && (
        <div className="flex justify-center py-4">
          <Button
            variant="ghost"
            onClick={loadMore}
            disabled={isPending}
            className="text-[#1DA1F2] hover:bg-[#1DA1F2]/10"
          >
            {isPending ? "Loading..." : "Load more"}
          </Button>
        </div>
      )}
    </div>
  );
}
