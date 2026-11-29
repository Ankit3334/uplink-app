import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Terminal } from "lucide-react";
import { requireUser } from "@/src/lib/auth";
import { createClient } from "@/src/lib/supabase/server";
import { ChatRoom } from "./_components/chat-room";

type MessageRow = {
  id: string;
  room_id: string;
  sender_id: string;
  content: string | null;
  media_url: string | null;
  created_at: string;
};

export default async function MessageRoomPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = await params;
  const user = await requireUser();
  const supabase = await createClient();

  const { data: room } = await supabase
    .from("message_rooms")
    .select("id, user_1_id, user_2_id")
    .eq("id", roomId)
    .maybeSingle();

  if (!room) {
    notFound();
  }

  const isParticipant = room.user_1_id === user.id || room.user_2_id === user.id;
  if (!isParticipant) {
    notFound();
  }

  const otherUserId = room.user_1_id === user.id ? room.user_2_id : room.user_1_id;

  const [{ data: otherProfile }, { data: messagesData }] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, username, display_name, avatar_url")
      .eq("id", otherUserId)
      .maybeSingle(),
    supabase
      .from("messages")
      .select("id, room_id, sender_id, content, media_url, created_at")
      .eq("room_id", roomId)
      // Fetch the newest 50 with the index-friendly descending order, then
      // reverse in memory so the thread still renders oldest -> newest.
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  const messages = ((messagesData ?? []) as MessageRow[]).reverse();
  const username = otherProfile?.username ?? "unknown_node";
  const displayName = otherProfile?.display_name ?? username;
  const avatarUrl = otherProfile?.avatar_url ?? null;

  return (
    <section className="mx-auto flex h-[calc(100vh-10rem)] min-h-[32rem] w-full max-w-6xl flex-col px-4 pt-4 animate-fade-in-up">
      <header className="rounded-3xl mb-3 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-3">
        <div className="flex items-center gap-3">
          <Link
            href="/messages"
            className="rounded-xl inline-flex items-center gap-2 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-2.5 py-2 font-retro text-xl uppercase tracking-[0.15em] text-ink/90 transition-colors hover:border-wood hover:text-ink"
          >
            <ArrowLeft size={14} />
            Back
          </Link>
          <div className="rounded-full flex h-9 w-9 flex-shrink-0 items-center justify-center border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] text-ink/75">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={`${username} avatar`}
                className="h-full w-full object-cover"
              />
            ) : (
              <Terminal size={16} strokeWidth={1.8} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-retro text-xl font-semibold uppercase tracking-[0.12em] text-ink">
              @{username}
            </p>
            <p className="truncate font-retro text-xl uppercase tracking-[0.1em] text-ink/60">
              {displayName}
            </p>
          </div>
          <span className="font-retro text-xl uppercase tracking-[0.12em] text-ink/60">
            DM
          </span>
        </div>
      </header>

      <div className="rounded-3xl relative min-h-0 flex-1 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
        <ChatRoom
          roomId={roomId}
          currentUserId={user.id}
          initialMessages={messages}
        />
      </div>
    </section>
  );
}
