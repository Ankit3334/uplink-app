import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AmbientPlayer } from "@/src/components/ambient-player";
import { BottomNav } from "@/src/components/bottom-nav";
import { requireUser } from "@/src/lib/auth";
import { createClient } from "@/src/lib/supabase/server";

async function AppGate({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) {
    redirect("/onboarding");
  }

  const { data: unreadData, error: unreadError } = await supabase.rpc(
    "get_unread_notification_count",
    { p_user_id: user.id },
  );

  let unreadCount = typeof unreadData === "number" ? unreadData : 0;
  if (unreadError) {
    const { count } = await supabase
      .from("notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("is_read", false);
    unreadCount = count ?? 0;
  }

  return (
    <div className="min-h-screen w-full bg-[#f4ecd8]/80 text-ink">
      <div className="min-h-screen md:ml-72">
        <main className="mx-auto min-h-screen w-full max-w-6xl p-4 pb-24 text-ink md:p-8 md:pb-8">
          {children}
        </main>
      </div>
      <BottomNav unreadCount={unreadCount} />
      <AmbientPlayer />
    </div>
  );
}

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center px-4 animate-fade-in">
          <p className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-5 py-4 font-retro text-xl uppercase text-ink animate-pulse">
            Verifying Uplink Access...
          </p>
        </div>
      }
    >
      <AppGate>{children}</AppGate>
    </Suspense>
  );
}
