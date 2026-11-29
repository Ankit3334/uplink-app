"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  acceptConnectionRequest,
  ignoreConnectionRequest,
} from "@/app/actions/social";
import { triggerHaptic } from "@/src/lib/utils";

export function ConnectionRequestActions({
  connectionId,
}: {
  connectionId: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = (accept: boolean) => {
    triggerHaptic();
    setError(null);
    startTransition(async () => {
      const result = accept
        ? await acceptConnectionRequest(connectionId)
        : await ignoreConnectionRequest(connectionId);
      if (result.error) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  };

  return (
    <div className="mt-3 flex items-center gap-2">
      <button
        type="button"
        disabled={pending}
        onClick={() => run(true)}
        className="rounded-none bg-retro-primary px-4 py-1.5 text-xs font-semibold text-retro-bg transition-colors hover:bg-retro-primary disabled:opacity-60"
      >
        Accept
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => run(false)}
        className="rounded-none border-2 border-retro-border px-4 py-1.5 text-xs font-medium text-retro-text/90 transition-colors hover:bg-retro-card disabled:opacity-60"
      >
        Ignore
      </button>
      {error ? <span className="text-xs text-red-400">{error}</span> : null}
    </div>
  );
}
