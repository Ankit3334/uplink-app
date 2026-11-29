"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { signIn, signUp, type AuthState } from "@/app/actions/auth";

const initialState: AuthState = {};

function AuthSubmitButton({ isRegister }: { isRegister: boolean }) {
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
          <span className="text-retro-text">Processing...</span>
        </>
      ) : isRegister ? (
        "Register Operator"
      ) : (
        "Authenticate"
      )}
    </button>
  );
}

export function AuthClient() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [signInState, signInAction] = useActionState(signIn, initialState);
  const [signUpState, signUpAction] = useActionState(signUp, initialState);

  const isRegister = mode === "register";
  const activeState = isRegister ? signUpState : signInState;
  const activeAction = isRegister ? signUpAction : signInAction;

  return (
    <div className="w-full max-w-md border-2 border-retro-border/50 bg-retro-bg p-6">
      <div className="mb-6 border-b border-retro-border/50 pb-5">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-retro-text/60">
          Secure Terminal // Auth Gate
        </p>
        <h1 className="mt-3 font-retro text-xl md:text-2xl text-retro-text">
          INITIATE UPLINK
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-retro-text/75">
          Authenticate operator credentials to access the grid.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 border-2 border-retro-border/50 bg-retro-card">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`px-3 py-2.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
            !isRegister
              ? "bg-retro-card text-retro-text"
              : "bg-transparent text-retro-text/60 hover:text-retro-text/90"
          }`}
          aria-pressed={!isRegister}
        >
          [ Sign In ]
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`border-l border-retro-border/50 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
            isRegister
              ? "bg-retro-card text-retro-text"
              : "bg-transparent text-retro-text/60 hover:text-retro-text/90"
          }`}
          aria-pressed={isRegister}
        >
          [ Register ]
        </button>
      </div>

      <form action={activeAction} className="space-y-5">
        <label className="block">
          <span className="mb-2 block font-mono text-sm uppercase tracking-[0.2em] text-retro-text/75">
            &gt; Email_Address
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="operator@uplink.net"
            className="w-full border-2 border-retro-border/50 bg-retro-card px-3 py-3 text-sm text-retro-text outline-none transition-colors placeholder:text-retro-text/60 focus:border-retro-primary"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-sm uppercase tracking-[0.2em] text-retro-text/75">
            &gt; Passphrase
          </span>
          <input
            type="password"
            name="password"
            required
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder="••••••••"
            className="w-full border-2 border-retro-border/50 bg-retro-card px-3 py-3 text-sm text-retro-text outline-none transition-colors placeholder:text-retro-text/60 focus:border-retro-primary"
          />
        </label>

        {activeState?.error ? (
          <div
            role="alert"
            className="border-2 border-retro-border bg-retro-card px-3 py-3 font-mono text-xs uppercase tracking-[0.08em] text-retro-text/90"
          >
            {activeState.error}
          </div>
        ) : null}

        {activeState?.message ? (
          <div className="border-2 border-retro-border bg-retro-card px-3 py-3 font-mono text-xs uppercase tracking-[0.08em] text-retro-text/90">
            {activeState.message}
          </div>
        ) : null}

        <AuthSubmitButton isRegister={isRegister} />
      </form>

      <p className="mt-6 border-t border-retro-border/50 pt-4 font-mono text-sm uppercase tracking-[0.15em] text-retro-text/60">
        Uplink Security Layer v1.0 // Unauthorized access prohibited
      </p>
    </div>
  );
}
