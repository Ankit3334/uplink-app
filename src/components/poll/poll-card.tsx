"use client";

import { useState, useTransition } from "react";
import { voteInPoll } from "@/app/actions/posts";
import type { PollData } from "@/src/lib/polls";
import { triggerHaptic } from "@/src/lib/utils";

export function PollCard({ poll }: { poll: PollData }) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    poll.votedOptionId,
  );
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      poll.options.map((option) => [option.id, option.vote_count]),
    ),
  );
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const totalVotes = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const hasVoted = selectedOptionId !== null;

  const vote = (optionId: string) => {
    if (hasVoted || pending) return;

    const previousCounts = counts;
    triggerHaptic();
    setError(null);
    setSelectedOptionId(optionId);
    setCounts((current) => ({
      ...current,
      [optionId]: (current[optionId] ?? 0) + 1,
    }));

    startTransition(async () => {
      const result = await voteInPoll({ pollId: poll.id, optionId });

      if (!result.success) {
        setSelectedOptionId(null);
        setCounts(previousCounts);
        setError(result.error ?? "Vote failed. Try again.");
        return;
      }

      if (result.voteCounts) setCounts(result.voteCounts);
      if (result.optionId) setSelectedOptionId(result.optionId);
      if (result.error) setError(result.error);
    });
  };

  return (
    <div className="u-panel mt-3 p-3">
      <p className="u-label mb-2">
        Poll // {poll.options.length} options
      </p>

      {!hasVoted ? (
        <div>
          {poll.options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => vote(option.id)}
              disabled={pending}
              className="w-full text-left border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] rounded-xl p-3 mb-2 hover:border-wood/50 transition-colors focus-visible:border-wood focus-visible:outline-none last:mb-0 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="text-xl text-ink">{option.option_text}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {poll.options.map((option) => {
            const count = counts[option.id] ?? 0;
            const percent =
              totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
            const isMine = selectedOptionId === option.id;

            return (
              <div
                key={option.id}
                className={`rounded-xl border p-3 ${
                  isMine
                    ? "border-wood/50 bg-gold/10"
                    : "border-wood/50 bg-parchment"
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xl">
                  <span
                    className={`min-w-0 truncate ${
                      isMine ? "font-medium text-ink" : "text-ink/90"
                    }`}
                  >
                    {option.option_text}
                  </span>
                  <span className="flex-shrink-0 font-retro text-xl text-ink/75">
                    {percent}%
                    <span className="ml-1 text-ink/60">({count})</span>
                  </span>
                </div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded bg-parchment">
                  <div
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
          <p className="mt-1 font-retro text-xl uppercase tracking-[0.15em] text-ink/60">
            {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
          </p>
        </div>
      )}

      {error ? (
        <p role="alert" className="mt-2 text-xl text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
