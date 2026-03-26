"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { followUser, unfollowUser } from "@/actions/follow";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface FollowButtonProps {
  targetUserId: string;
  initialIsFollowing: boolean;
}

export default function FollowButton({
  targetUserId,
  initialIsFollowing,
}: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [isHovered, setIsHovered] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    const previousState = isFollowing;
    // Optimistic update
    setIsFollowing(!isFollowing);

    startTransition(async () => {
      const action = previousState ? unfollowUser : followUser;
      const result = await action(targetUserId);
      if (!result.success) {
        // Revert on failure
        setIsFollowing(previousState);
      }
    });
  };

  const label = isFollowing
    ? isHovered
      ? "Unfollow"
      : "Following"
    : "Follow";

  const variant = isFollowing
    ? isHovered
      ? "destructive"
      : "outline"
    : "default";

  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        disabled={isPending}
        variant={variant}
        className={`
          min-w-[110px] rounded-full font-bold text-sm px-4 h-9
          transition-colors duration-150
          ${
            !isFollowing
              ? "bg-foreground text-background hover:bg-foreground/90"
              : isHovered
                ? "border-red-300 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/50"
                : "border-border text-foreground hover:bg-muted"
          }
        `}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.12 }}
            className="flex items-center gap-1.5"
          >
            {isPending ? <Loader2 className="size-3.5 animate-spin" /> : null}
            {label}
          </motion.span>
        </AnimatePresence>
      </Button>
    </motion.div>
  );
}
