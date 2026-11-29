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
      className="group flex items-center gap-2 border-2 border-wood/50 bg-transparent px-3 py-2 text-xl uppercase tracking-[0.15em] text-ink/75 transition-colors hover:border-wood hover:text-ink focus-visible:border-wood focus-visible:text-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <Loader2 size={15} className="animate-spin text-ink" />
      ) : (
        <Zap
          size={15}
          className="transition-colors duration-200 ease-in-out group-hover:text-ink group-focus-visible:text-ink"
        />
      )}
      <span>{pending ? "Boosting" : "Boost"}</span>
      <span className="font-retro text-ink/60 group-hover:text-ink/90 group-focus-visible:text-ink">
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
