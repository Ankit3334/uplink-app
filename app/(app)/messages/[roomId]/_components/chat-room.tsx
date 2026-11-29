"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Send } from "lucide-react";
import { sendMessage, type SendMessageState } from "@/app/actions/messages";
import { createClient } from "@/src/lib/supabase/client";
import { triggerHaptic } from "@/src/lib/utils";
import { useKeyboardInset } from "@/src/lib/use-keyboard-inset";

type Message = {
  id: string;
  room_id: string;
  sender_id: string;
  content: string | null;
  media_url: string | null;
  created_at: string;
};

const initialState: SendMessageState = {};

function formatTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      onClick={triggerHaptic}
      disabled={pending}
      className="flex h-10 w-10 items-center justify-center border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white transition-colors hover:border-black dark:hover:border-white hover:bg-white dark:hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
      aria-label="Send message"
    >
      {pending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
    </button>
  );
}

export function ChatRoom({
  roomId,
  currentUserId,
  initialMessages,
}: {
  roomId: string;
  currentUserId: string;
  initialMessages: Message[];
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [state, formAction] = useActionState(sendMessage, initialState);
  const formRef = useRef<HTMLFormElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const keyboardInset = useKeyboardInset();

  const sortedMessages = useMemo(
    () =>
      [...messages].sort(
        (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      ),
    [messages],
  );

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel(`room-messages-${roomId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `room_id=eq.${roomId}`,
        },
        (payload) => {
          const next = payload.new as Message;
          setMessages((prev) => {
            if (prev.some((m) => m.id === next.id)) return prev;
            return [...prev, next];
          });
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [roomId]);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state?.success]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [sortedMessages.length, keyboardInset]);

  return (
    <div className="flex h-full flex-col">
      <div
        ref={listRef}
        className="native-scroll flex-1 overflow-y-auto px-3 pt-3"
        style={{
          paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px) + ${keyboardInset}px)`,
        }}
      >
        {sortedMessages.length === 0 ? (
          <div className="border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-4 font-mono text-xl uppercase tracking-[0.12em] text-black/75 dark:text-white/75">
            No transmissions in this channel. Send the first signal.
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {sortedMessages.map((msg) => {
              const mine = msg.sender_id === currentUserId;
              return (
                <div
                  key={msg.id}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] rounded-none border px-3 py-2 ${
                      mine
                        ? "border-black/60 dark:border-white/60 bg-white dark:bg-black text-black dark:text-white"
                        : "border-black/50 dark:border-white/50 bg-white dark:bg-black text-black dark:text-white"
                    }`}
                  >
                    {msg.content ? (
                      <p className="whitespace-pre-wrap break-words text-xl leading-relaxed">
                        {msg.content}
                      </p>
                    ) : null}
                    {msg.media_url ? (
                      <p className="mt-1 break-all font-mono text-xl text-black/75 dark:text-white/75">
                        {msg.media_url}
                      </p>
                    ) : null}
                    <p
                      className={`mt-1 text-xl ${
                        mine ? "text-black/80 dark:text-white/80" : "text-black/60 dark:text-white/60"
                      }`}
                    >
                      {formatTime(msg.created_at)}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <div className="composer-bottom fixed inset-x-0 z-40 mx-auto w-full max-w-6xl px-4">
        <form
          ref={formRef}
          action={formAction}
          className="border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-2"
        >
          <input type="hidden" name="roomId" value={roomId} />
          <div className="flex items-center gap-2">
            <input
              name="content"
              type="text"
              autoComplete="off"
              enterKeyHint="send"
              placeholder="ENTER MESSAGE..."
              className="h-10 min-w-0 flex-1 bg-transparent px-2 font-mono text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60"
            />
            <SendButton />
          </div>
          {state?.error ? (
            <p className="mt-2 border-2 border-black dark:border-white bg-white dark:bg-black px-2 py-1.5 font-mono text-xl uppercase tracking-[0.08em] text-black/90 dark:text-white/90">
              {state.error}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
