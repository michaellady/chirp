"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { createTweet } from "@/actions/tweet";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ComposeBox() {
  const [content, setContent] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { data: session } = useSession();

  const charCount = content.length;
  const isOverLimit = charCount > 280;
  const isNearLimit = charCount >= 260;
  const isEmpty = content.trim().length === 0;

  const avatarColor = session?.user?.name
    ? "#1DA1F2"
    : "#657786";
  const initial = session?.user?.name?.charAt(0).toUpperCase() ?? "?";

  function handleSubmit() {
    if (isEmpty || isOverLimit || isPending) return;

    startTransition(async () => {
      const result = await createTweet(content);
      if (result.error) {
        toast.error(result.error);
      } else {
        setContent("");
        setIsFocused(false);
        toast.success("Tweet posted!");
        router.refresh();
      }
    });
  }

  return (
    <div className="border-b border-border px-4 py-3">
      <div className="flex gap-3">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-white text-sm font-semibold"
          style={{ backgroundColor: avatarColor }}
        >
          {initial}
        </div>

        <div className="min-w-0 flex-1">
          <motion.div
            animate={{ minHeight: isFocused ? 80 : 48 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsFocused(true)}
              placeholder="What's happening?"
              className="w-full resize-none bg-transparent text-lg leading-6 text-foreground placeholder:text-muted-foreground outline-none"
              rows={isFocused ? 3 : 1}
              disabled={isPending}
            />
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: isFocused ? 1 : 0, height: isFocused ? "auto" : 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between border-t border-border pt-3 mt-2">
              <div className="flex items-center gap-3">
                {charCount > 0 && (
                  <span
                    className={`text-sm ${
                      isOverLimit
                        ? "text-destructive font-semibold"
                        : isNearLimit
                          ? "text-[#E0245E]"
                          : "text-muted-foreground"
                    }`}
                  >
                    {280 - charCount}
                  </span>
                )}
              </div>

              <Button
                onClick={handleSubmit}
                disabled={isEmpty || isOverLimit || isPending}
                className="rounded-full bg-[#1DA1F2] px-5 font-bold text-white hover:bg-[#1a91da] disabled:opacity-50"
              >
                {isPending ? "Posting..." : "Tweet"}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
