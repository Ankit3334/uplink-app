"use client";

import { CornerDownRight } from "lucide-react";
import { triggerHaptic } from "@/src/lib/utils";
import { useReply } from "./reply-context";

export function ReplyButton({
  parentId,
  username,
}: {
  parentId: string;
  username: string;
}) {
  const { beginReply } = useReply();

  const handleClick = () => {
    triggerHaptic();
    beginReply({ parentId, username });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Reply to ${username}`}
      className="ml-2 inline-flex items-center gap-1 align-middle text-black/60 dark:text-white/60 transition-colors hover:text-black dark:hover:text-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none"
    >
      <CornerDownRight size={14} strokeWidth={1.8} />
      <span className="text-xl">Reply</span>
    </button>
  );
}
