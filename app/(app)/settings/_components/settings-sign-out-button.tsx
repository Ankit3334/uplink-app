"use client";

import { useFormStatus } from "react-dom";
import { ChevronRight, Loader2, LogOut } from "lucide-react";

export function SettingsSignOutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-white dark:hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black text-black/75 dark:text-white/75">
        {pending ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <LogOut size={16} strokeWidth={1.8} />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-medium text-black dark:text-white">Log Out</span>
        <span className="mt-0.5 block text-xl text-black/75 dark:text-white/75">
          Sign out of this node
        </span>
      </span>
      <ChevronRight size={15} className="flex-shrink-0 text-black/60 dark:text-white/60" />
    </button>
  );
}
