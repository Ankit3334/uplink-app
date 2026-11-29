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
        className="rounded-none bg-black dark:bg-white px-4 py-1.5 text-xl font-semibold text-white dark:text-black transition-colors hover:bg-black dark:hover:bg-white disabled:opacity-60"
      >
        Accept
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => run(false)}
        className="rounded-none border-2 border-black dark:border-white px-4 py-1.5 text-xl font-medium text-black/90 dark:text-white/90 transition-colors hover:bg-white dark:hover:bg-black disabled:opacity-60"
      >
        Ignore
      </button>
      {error ? <span className="text-xl text-red-700 dark:text-red-700 dark:text-red-300">{error}</span> : null}
    </div>
  );
}
