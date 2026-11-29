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
      className="mt-2 flex w-full items-center justify-center gap-2 border-2 border-black dark:border-white bg-white dark:bg-black px-4 py-3.5 text-xl font-bold uppercase tracking-[0.2em] text-black dark:text-white transition-colors hover:border-black dark:hover:border-white hover:bg-white dark:hover:bg-black focus-visible:border-black dark:focus-visible:border-white focus-visible:outline-none active:border-black dark:active:border-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span className="text-black dark:text-white">Writing Config...</span>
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
    <div className="w-full max-w-md border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
      <div className="mb-6 border-b border-black/50 dark:border-white/50 pb-5">
        <p className="font-mono text-xl uppercase tracking-[0.25em] text-black/60 dark:text-white/60">
          System Configuration // Profile Init
        </p>
        <h1 className="mt-3 font-retro text-xl md:text-2xl text-black dark:text-white">
          Claim Operator Handle
        </h1>
        <p className="mt-3 text-xl leading-relaxed text-black/75 dark:text-white/75">
          Configure your identity before accessing the uplink feed.
        </p>
      </div>

      <div className="mb-6 border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-4 font-mono text-xl uppercase tracking-[0.15em] text-black/60 dark:text-white/60">
        <p>&gt; STATUS: AUTHENTICATED</p>
        <p className="mt-1">&gt; PROFILE: UNINITIALIZED</p>
        <p className="mt-1">&gt; ACTION: REQUIRED</p>
      </div>

      <form action={formAction} className="space-y-5">
        <label className="block">
          <span className="mb-2 block font-mono text-xl uppercase tracking-[0.2em] text-black/75 dark:text-white/75">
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
            className="w-full border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
          />
          <span className="mt-2 block font-mono text-xl text-black/60 dark:text-white/60">
            Alphanumeric only. Will be stored in lowercase.
          </span>
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-xl uppercase tracking-[0.2em] text-black/75 dark:text-white/75">
            &gt; Display_Name
          </span>
          <input
            type="text"
            name="display_name"
            required
            maxLength={64}
            autoComplete="nickname"
            placeholder="Operator Zero"
            className="w-full border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
          />
        </label>

        {state?.error ? (
          <div
            role="alert"
            className="border-2 border-black dark:border-white bg-white dark:bg-black px-3 py-3 font-mono text-xl uppercase tracking-[0.08em] text-black/90 dark:text-white/90"
          >
            {state.error}
          </div>
        ) : null}

        <CommitButton />
      </form>

      <p className="mt-6 border-t border-black/50 dark:border-white/50 pt-4 font-mono text-xl uppercase tracking-[0.15em] text-black/60 dark:text-white/60">
        Uplink Config Shell v1.0 // Identity binding required
      </p>
    </div>
  );
}
