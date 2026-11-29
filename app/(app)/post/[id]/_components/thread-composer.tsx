"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { CornerDownRight, X } from "lucide-react";
import { addThread, type AddThreadState } from "@/app/actions/posts";
import { triggerHaptic } from "@/src/lib/utils";
import { useKeyboardInset } from "@/src/lib/use-keyboard-inset";
import { useReply } from "./reply-context";

const initialState: AddThreadState = {};

function PostButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      onClick={triggerHaptic}
      disabled={pending}
      className="inline-flex h-10 flex-shrink-0 items-center justify-center rounded-none border-2 border-black/30 dark:border-white/30 bg-black/10 dark:bg-white/10 px-4 text-xl font-semibold text-black dark:text-white transition-colors hover:border-black/50 dark:hover:border-white/50 hover:bg-black/20 dark:hover:bg-white/20 hover:text-black dark:hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Posting" : "Post"}
    </button>
  );
}

export function ThreadComposer({ postId }: { postId: string }) {
  const [state, formAction] = useActionState(addThread, initialState);
  const { replyTarget, clearReply } = useReply();
  const formRef = useRef<HTMLFormElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const keyboardInset = useKeyboardInset();

  useEffect(() => {
    if (state && !state.error) {
      formRef.current?.reset();
      clearReply();
    }
  }, [state, clearReply]);

  useEffect(() => {
    if (!replyTarget || !inputRef.current) return;
    inputRef.current.value = `@${replyTarget.username} `;
    inputRef.current.focus();
    inputRef.current.scrollIntoView({ block: "end" });
  }, [replyTarget]);

  useEffect(() => {
    if (keyboardInset > 0) {
      inputRef.current?.scrollIntoView({ block: "end" });
    }
  }, [keyboardInset]);

  const cancelReply = () => {
    clearReply();
    formRef.current?.reset();
    inputRef.current?.focus();
  };

  return (
    <div className="composer-bottom fixed inset-x-0 z-40 border-t border-black/50 dark:border-white/50 bg-white dark:bg-black">
      <div className="mx-auto w-full max-w-6xl px-4 py-2">
        {replyTarget ? (
          <div className="mb-1.5 flex items-center gap-2 border-l-2 border-black dark:border-white pl-2 text-xl text-black/75 dark:text-white/75">
            <CornerDownRight size={12} className="flex-shrink-0 text-black dark:text-white" />
            <span className="min-w-0 truncate">
              Replying to{" "}
              <span className="font-semibold text-black dark:text-white">
                @{replyTarget.username}
              </span>
            </span>
            <button
              type="button"
              onClick={cancelReply}
              aria-label="Cancel reply"
              className="ml-auto inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-none text-black/60 dark:text-white/60 transition-colors hover:bg-white dark:hover:bg-black hover:text-black dark:hover:text-white"
            >
              <X size={12} />
            </button>
          </div>
        ) : null}

        <form ref={formRef} action={formAction} className="flex items-center gap-2">
          <input type="hidden" name="postId" value={postId} />
          <input
            type="hidden"
            name="parentId"
            value={replyTarget?.parentId ?? ""}
          />
          <input
            ref={inputRef}
            name="content"
            type="text"
            required
            autoComplete="off"
            enterKeyHint="send"
            placeholder={
              replyTarget ? `Reply to @${replyTarget.username}...` : "Add a thread..."
            }
            className="h-10 min-w-0 flex-1 bg-transparent text-xl text-black dark:text-white outline-none transition-all duration-200 ease-out placeholder:text-black/60 dark:placeholder:text-white/60"
          />
          <PostButton />
        </form>
        {state?.error ? (
          <p role="alert" className="pb-1 font-mono text-xl text-red-700 dark:text-red-300">
            {state.error}
          </p>
        ) : null}
      </div>
    </div>
  );
}
