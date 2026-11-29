"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  FEED_TABS,
  type FeedTabValue,
} from "@/src/lib/post-categories";
import { triggerHaptic } from "@/src/lib/utils";

/** Instant highlight + background transition; the server filters the query. */
export function FeedTabs({ active }: { active: FeedTabValue }) {
  const router = useRouter();
  const [selected, setSelected] = useState<FeedTabValue>(active);
  const [pending, startTransition] = useTransition();

  const select = (value: FeedTabValue) => {
    if (value === selected) return;
    triggerHaptic();
    setSelected(value);
    startTransition(() => {
      router.push(value === "all" ? "/" : `/?category=${value}`, {
        scroll: false,
      });
    });
  };

  return (
    <div
      aria-busy={pending}
      className="flex gap-2 overflow-x-auto border-b border-retro-border/50 py-2.5"
    >
      {FEED_TABS.map((tab) => {
        const isActive = selected === tab.value;
        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => select(tab.value)}
            aria-pressed={isActive}
            className={`flex-shrink-0 rounded-none border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-retro-primary/50 ${
              isActive
                ? "border-retro-border/50 bg-retro-card text-retro-text"
                : "border-transparent text-retro-text/60 hover:bg-retro-card hover:text-retro-text"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
