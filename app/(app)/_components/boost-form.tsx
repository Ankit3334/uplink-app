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
      className="group flex items-center gap-2 border-2 border-retro-border/50 bg-transparent px-3 py-2 text-xs uppercase tracking-[0.15em] text-retro-text/75 transition-colors hover:border-retro-border hover:text-retro-text focus-visible:border-retro-primary focus-visible:text-retro-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <Loader2 size={15} className="animate-spin text-retro-primary" />
      ) : (
        <Zap
          size={15}
          className="transition-colors duration-200 ease-in-out group-hover:text-retro-text group-focus-visible:text-retro-primary"
        />
      )}
      <span>{pending ? "Boosting" : "Boost"}</span>
      <span className="font-mono text-retro-text/60 group-hover:text-retro-text/90 group-focus-visible:text-retro-primary">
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
