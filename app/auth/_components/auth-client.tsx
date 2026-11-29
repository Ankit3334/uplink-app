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
      className="rounded-xl mt-2 flex w-full items-center justify-center gap-2 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-4 py-3.5 text-xl font-bold uppercase tracking-[0.2em] text-ink transition-colors hover:border-wood hover:bg-parchment focus-visible:border-wood focus-visible:outline-none active:border-wood disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span className="text-ink">Processing...</span>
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
    <div className="rounded-3xl w-full max-w-md border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
      <div className="mb-6 border-b border-wood/50 pb-5">
        <p className="font-retro text-xl uppercase tracking-[0.25em] text-ink/60">
          Secure Terminal // Auth Gate
        </p>
        <h1 className="mt-3 font-retro text-xl md:text-2xl text-ink">
          INITIATE UPLINK
        </h1>
        <p className="mt-3 text-xl leading-relaxed text-ink/75">
          Authenticate operator credentials to access the grid.
        </p>
      </div>

      <div className="rounded-3xl mb-6 grid grid-cols-2 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`px-3 py-2.5 font-retro text-xl uppercase tracking-[0.2em] transition-colors ${
            !isRegister
              ? "bg-parchment text-ink"
              : "bg-transparent text-ink/60 hover:text-ink/90"
          }`}
          aria-pressed={!isRegister}
        >
          [ Sign In ]
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`border-l border-wood/50 px-3 py-2.5 font-retro text-xl uppercase tracking-[0.2em] transition-colors ${
            isRegister
              ? "bg-parchment text-ink"
              : "bg-transparent text-ink/60 hover:text-ink/90"
          }`}
          aria-pressed={isRegister}
        >
          [ Register ]
        </button>
      </div>

      <form action={activeAction} className="space-y-5">
        <label className="block">
          <span className="mb-2 block font-retro text-xl uppercase tracking-[0.2em] text-ink/75">
            &gt; Email_Address
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="operator@uplink.net"
            className="rounded-xl w-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-retro text-xl uppercase tracking-[0.2em] text-ink/75">
            &gt; Passphrase
          </span>
          <input
            type="password"
            name="password"
            required
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder="••••••••"
            className="rounded-xl w-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
          />
        </label>

        {activeState?.error ? (
          <div
            role="alert"
            className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 font-retro text-xl uppercase tracking-[0.08em] text-ink/90"
          >
            {activeState.error}
          </div>
        ) : null}

        {activeState?.message ? (
          <div className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 font-retro text-xl uppercase tracking-[0.08em] text-ink/90">
            {activeState.message}
          </div>
        ) : null}

        <AuthSubmitButton isRegister={isRegister} />
      </form>

      <p className="mt-6 border-t border-wood/50 pt-4 font-retro text-xl uppercase tracking-[0.15em] text-ink/60">
        Uplink Security Layer v1.0 // Unauthorized access prohibited
      </p>
    </div>
  );
}
