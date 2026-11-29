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
      className="rounded-full flex h-10 w-10 items-center justify-center border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] text-ink/75 transition-colors hover:border-wood hover:text-ink focus-visible:border-wood focus-visible:text-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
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
      className="rounded-xl flex w-full items-center justify-center gap-2 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-4 py-3.5 font-retro text-xl text-ink/90 transition-colors hover:border-wood hover:text-ink focus-visible:border-wood focus-visible:text-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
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
