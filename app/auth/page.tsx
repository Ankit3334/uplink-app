import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/src/lib/supabase/server";
import { AuthClient } from "./_components/auth-client";

async function AuthGate() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (profile) {
      redirect("/");
    }
    redirect("/onboarding");
  }

  return (
    <div className="flex min-h-[100dvh] items-center justify-center px-4 py-12 animate-fade-in-up">
      <div className="w-full max-w-md">
        <div className="mb-5 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.3em] text-retro-text/60">
            UPLINK // Restricted Access Node
          </p>
        </div>
        <AuthClient />
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center px-4 animate-fade-in">
          <p className="border-2 border-retro-border/50 bg-retro-bg px-5 py-4 text-xs uppercase tracking-[0.2em] text-retro-text/75 animate-pulse">
            Initializing Auth Terminal...
          </p>
        </div>
      }
    >
      <AuthGate />
    </Suspense>
  );
}
