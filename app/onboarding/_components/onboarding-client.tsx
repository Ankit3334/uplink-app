"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import {
  completeOnboarding,
  type OnboardingState,
} from "@/app/actions/profile";

const initialState: OnboardingState = {};

function CommitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl mt-2 flex w-full items-center justify-center gap-2 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-4 py-3.5 text-xl font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:border-wood hover:bg-parchment focus-visible:border-wood focus-visible:outline-none active:border-wood disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span className="text-ink">Writing Config...</span>
        </>
      ) : (
        "Commit Configuration"
      )}
    </button>
  );
}

export function OnboardingClient() {
  const [state, formAction] = useActionState(
    completeOnboarding,
    initialState,
  );

  return (
    <div className="rounded-3xl w-full max-w-md border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
      <div className="mb-6 border-b border-wood/50 pb-5">
        <p className="font-retro text-xl uppercase tracking-[0.25em] text-ink/60">
          System Configuration // Profile Init
        </p>
        <h1 className="mt-3 font-retro text-xl md:text-2xl text-ink">
          Claim Operator Handle
        </h1>
        <p className="mt-3 text-xl leading-relaxed text-ink/75">
          Configure your identity before accessing the uplink feed.
        </p>
      </div>

      <div className="rounded-3xl mb-6 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-4 font-retro text-xl uppercase tracking-[0.15em] text-ink/60">
        <p>&gt; STATUS: AUTHENTICATED</p>
        <p className="mt-1">&gt; PROFILE: UNINITIALIZED</p>
        <p className="mt-1">&gt; ACTION: REQUIRED</p>
      </div>

      <form action={formAction} className="space-y-5">
        <label className="block">
          <span className="mb-2 block font-retro text-xl uppercase tracking-[0.2em] text-ink/75">
            &gt; Username [a-z0-9, unique]
          </span>
          <input
            type="text"
            name="username"
            required
            minLength={3}
            maxLength={32}
            pattern="[a-zA-Z0-9]+"
            autoComplete="off"
            placeholder="operator01"
            className="rounded-xl w-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
          />
          <span className="mt-2 block font-retro text-xl text-ink/60">
            Alphanumeric only. Will be stored in lowercase.
          </span>
        </label>

        <label className="block">
          <span className="mb-2 block font-retro text-xl uppercase tracking-[0.2em] text-ink/75">
            &gt; Display_Name
          </span>
          <input
            type="text"
            name="display_name"
            required
            maxLength={64}
            autoComplete="nickname"
            placeholder="Operator Zero"
            className="rounded-xl w-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
          />
        </label>

        {state?.error ? (
          <div
            role="alert"
            className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 font-retro text-xl uppercase tracking-[0.08em] text-ink/90"
          >
            {state.error}
          </div>
        ) : null}

        <CommitButton />
      </form>

      <p className="mt-6 border-t border-wood/50 pt-4 font-retro text-xl uppercase tracking-[0.15em] text-ink/60">
        Uplink Config Shell v1.0 // Identity binding required
      </p>
    </div>
  );
}
