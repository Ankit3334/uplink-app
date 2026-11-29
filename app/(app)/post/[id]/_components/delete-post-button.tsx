"use client";

import { useFormStatus } from "react-dom";
import { Loader2, Trash2 } from "lucide-react";

export function DeletePostButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      aria-label="Delete transmission"
      title="Delete transmission"
      disabled={pending}
      className="flex h-9 w-9 items-center justify-center border-2 border-black dark:border-white bg-transparent text-black/75 dark:text-white/75 transition-colors hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white focus-visible:border-black dark:focus-visible:border-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <Loader2 size={16} strokeWidth={1.8} className="animate-spin" />
      ) : (
        <Trash2 size={16} strokeWidth={1.8} />
      )}
    </button>
  );
}
