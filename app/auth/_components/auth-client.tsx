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
      className="mt-2 flex w-full items-center justify-center gap-2 border-2 border-black dark:border-white bg-white dark:bg-black px-4 py-3.5 text-xl font-bold uppercase tracking-[0.2em] text-black dark:text-white transition-colors hover:border-black dark:hover:border-white hover:bg-white dark:hover:bg-black focus-visible:border-black dark:focus-visible:border-white focus-visible:outline-none active:border-black dark:active:border-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span className="text-black dark:text-white">Processing...</span>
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
    <div className="w-full max-w-md border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
      <div className="mb-6 border-b border-black/50 dark:border-white/50 pb-5">
        <p className="font-mono text-xl uppercase tracking-[0.25em] text-black/60 dark:text-white/60">
          Secure Terminal // Auth Gate
        </p>
        <h1 className="mt-3 font-retro text-xl md:text-2xl text-black dark:text-white">
          INITIATE UPLINK
        </h1>
        <p className="mt-3 text-xl leading-relaxed text-black/75 dark:text-white/75">
          Authenticate operator credentials to access the grid.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black">
        <button
          type="button"
          onClick={() => setMode("signin")}
          className={`px-3 py-2.5 font-mono text-xl uppercase tracking-[0.2em] transition-colors ${
            !isRegister
              ? "bg-white dark:bg-black text-black dark:text-white"
              : "bg-transparent text-black/60 dark:text-white/60 hover:text-black/90 dark:hover:text-white/90"
          }`}
          aria-pressed={!isRegister}
        >
          [ Sign In ]
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`border-l border-black/50 dark:border-white/50 px-3 py-2.5 font-mono text-xl uppercase tracking-[0.2em] transition-colors ${
            isRegister
              ? "bg-white dark:bg-black text-black dark:text-white"
              : "bg-transparent text-black/60 dark:text-white/60 hover:text-black/90 dark:hover:text-white/90"
          }`}
          aria-pressed={isRegister}
        >
          [ Register ]
        </button>
      </div>

      <form action={activeAction} className="space-y-5">
        <label className="block">
          <span className="mb-2 block font-mono text-xl uppercase tracking-[0.2em] text-black/75 dark:text-white/75">
            &gt; Email_Address
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="operator@uplink.net"
            className="w-full border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
          />
        </label>

        <label className="block">
          <span className="mb-2 block font-mono text-xl uppercase tracking-[0.2em] text-black/75 dark:text-white/75">
            &gt; Passphrase
          </span>
          <input
            type="password"
            name="password"
            required
            autoComplete={isRegister ? "new-password" : "current-password"}
            placeholder="••••••••"
            className="w-full border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
          />
        </label>

        {activeState?.error ? (
          <div
            role="alert"
            className="border-2 border-black dark:border-white bg-white dark:bg-black px-3 py-3 font-mono text-xl uppercase tracking-[0.08em] text-black/90 dark:text-white/90"
          >
            {activeState.error}
          </div>
        ) : null}

        {activeState?.message ? (
          <div className="border-2 border-black dark:border-white bg-white dark:bg-black px-3 py-3 font-mono text-xl uppercase tracking-[0.08em] text-black/90 dark:text-white/90">
            {activeState.message}
          </div>
        ) : null}

        <AuthSubmitButton isRegister={isRegister} />
      </form>

      <p className="mt-6 border-t border-black/50 dark:border-white/50 pt-4 font-mono text-xl uppercase tracking-[0.15em] text-black/60 dark:text-white/60">
        Uplink Security Layer v1.0 // Unauthorized access prohibited
      </p>
    </div>
  );
}
