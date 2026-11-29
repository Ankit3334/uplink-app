"use client";

import { useFormStatus } from "react-dom";
import { ChevronRight, Loader2, LogOut } from "lucide-react";

export function SettingsSignOutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-parchment disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] text-ink/75">
        {pending ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <LogOut size={16} strokeWidth={1.8} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-medium text-ink">Log Out</span>
        <span className="mt-0.5 block text-xl text-ink/75">
          Sign out of this node
        </span>
      </span>
      <ChevronRight size={15} className="flex-shrink-0 text-ink/60" />
    </button>
  );
}
