"use client";

import { useFormStatus } from "react-dom";
import { Loader2, LogOut } from "lucide-react";

export function SignOutIconButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      aria-label="Sever connection"
      title="Sever connection"
      disabled={pending}
      className="flex h-10 w-10 items-center justify-center border-2 border-black dark:border-white bg-white dark:bg-black text-black/75 dark:text-white/75 transition-colors hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white focus-visible:border-black dark:focus-visible:border-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <Loader2 size={18} strokeWidth={1.8} className="animate-spin" />
      ) : (
        <LogOut size={18} strokeWidth={1.8} />
      )}
    </button>
  );
}

export function SignOutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 border-2 border-black dark:border-white bg-white dark:bg-black px-4 py-3.5 font-retro text-xl text-black/90 dark:text-white/90 transition-colors hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white focus-visible:border-black dark:focus-visible:border-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 size={14} className="animate-spin" />
          <span>Severing...</span>
        </>
      ) : (
        "SEVER CONNECTION"
      )}
    </button>
  );
}
