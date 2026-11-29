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
      className="mt-2 flex w-full items-center justify-center gap-2 border-2 border-retro-border bg-retro-card px-4 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-retro-primary transition-colors hover:border-retro-border hover:bg-retro-card focus-visible:border-retro-primary focus-visible:outline-none active:border-retro-primary disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span className="text-retro-text">Writing Config...</span>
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
    <div className="w-full max-w-md border-2 border-retro-border/50 bg-retro-bg p-6">
      <div className="mb-6 border-b border-retro-border/50 pb-5">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-retro-text/60">
          System Configuration // Profile Init
        </p>
        <h1 className="mt-3 font-retro text-xl md:text-2xl text-retro-text">
          Claim Operator Handle
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-retro-text/75">
          Configure your identity before accessing the uplink feed.
        </p>
      </div>

      <div className="mb-6 border-2 border-retro-border/50 bg-retro-card p-4 font-mono text-sm uppercase tracking-[0.15em] text-retro-text/60">
        <p>&gt; STATUS: AUTHENTICATED</p>
        <p className="mt-1">&gt; PROFILE: UNINITIALIZED</p>
        <p className="mt-1">&gt; ACTION: REQUIRED</p>
      </div>

      <form action={formAction} className="space-y-5">
        <label className="block">
          <span className="mb-2 block font-mono text-sm uppercase tracking-[0.2em] text-retro-text/75">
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
            className="w-full border-2 border-retro-border/50 bg-retro-card px-3 py-3 text-sm text-retro-text outline-none transition-colors placeholder:text-retro-text/60 focus:border-retro-primary"
          />
          <span className="mt-2 block font-mono text-sm text-retro-text/60">
            Alphanumeric only. Will be stored in lowercase.
          </span>
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-sm uppercase tracking-[0.2em] text-retro-text/75">
            &gt; Display_Name
          </span>
          <input
            type="text"
            name="display_name"
            required
            maxLength={64}
            autoComplete="nickname"
            placeholder="Operator Zero"
            className="w-full border-2 border-retro-border/50 bg-retro-card px-3 py-3 text-sm text-retro-text outline-none transition-colors placeholder:text-retro-text/60 focus:border-retro-primary"
          />
        </label>

        {state?.error ? (
          <div
            role="alert"
            className="border-2 border-retro-border bg-retro-card px-3 py-3 font-mono text-xs uppercase tracking-[0.08em] text-retro-text/90"
          >
            {state.error}
          </div>
        ) : null}

        <CommitButton />
      </form>

      <p className="mt-6 border-t border-retro-border/50 pt-4 font-mono text-sm uppercase tracking-[0.15em] text-retro-text/60">
        Uplink Config Shell v1.0 // Identity binding required
      </p>
    </div>
  );
}
