"use client";

import { useFormStatus } from "react-dom";
import { Zap, Loader2 } from "lucide-react";
import { toggleBoost } from "@/app/actions/posts";
import { triggerHaptic } from "@/src/lib/utils";

function BoostSubmitButton({ count }: { count: number }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={triggerHaptic}
      disabled={pending}
      className="group flex items-center gap-2 border-2 border-black/50 dark:border-white/50 bg-transparent px-3 py-2 text-xl uppercase tracking-[0.15em] text-black/75 dark:text-white/75 transition-colors hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white focus-visible:border-black dark:focus-visible:border-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <Loader2 size={15} className="animate-spin text-black dark:text-white" />
      ) : (
        <Zap
          size={15}
          className="transition-colors duration-200 ease-in-out group-hover:text-black dark:group-hover:text-white group-focus-visible:text-black dark:group-focus-visible:text-white"
        />
      )}
      <span>{pending ? "Boosting" : "Boost"}</span>
      <span className="font-mono text-black/60 dark:text-white/60 group-hover:text-black/90 dark:group-hover:text-white/90 group-focus-visible:text-black dark:group-focus-visible:text-white">
        [{count}]
      </span>
    </button>
  );
}

export function BoostForm({
  postId,
  count,
}: {
  postId: string;
  count: number;
}) {
  return (
    <form action={toggleBoost}>
      <input type="hidden" name="postId" value={postId} />
      <BoostSubmitButton count={count} />
    </form>
  );
}
