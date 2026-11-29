"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  useActionState,
} from "react";
import Link from "next/link";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Pin,
  Send,
  X,
} from "lucide-react";
import {
  pinPost,
  toggleBookmark,
  toggleBoostPost,
  editPost,
  type EditPostState,
} from "@/app/actions/posts";
import { BottomSheet } from "@/src/components/bottom-sheet";
import { triggerHaptic } from "@/src/lib/utils";

const initialEditState: EditPostState = {};

const iconButtonClass =
  "flex items-center justify-center bg-white dark:bg-black border-2 border-black/50 dark:border-white/50 rounded-none p-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black/50 dark:focus-visible:ring-white/50";

const inactiveIconClass = "text-black/75 dark:text-white/75 hover:bg-white dark:hover:bg-black hover:text-black dark:hover:text-white";

const activeIconClass =
  "bg-black/10 dark:bg-white/10 border-black/50 dark:border-white/50 text-black dark:text-white hover:bg-black/10 dark:hover:bg-white/10 hover:text-black dark:hover:text-white";

export function PostActions({
  postId,
  initialBoosted,
  initialBoostCount,
  threadCount,
  initialBookmarked,
  shareUrl,
  isOwner = false,
  isPinned = false,
  initialBody = "",
  canEdit = false,
}: {
  postId: string;
  initialBoosted: boolean;
  initialBoostCount: number;
  threadCount: number;
  initialBookmarked: boolean;
  shareUrl: string;
  isOwner?: boolean;
  isPinned?: boolean;
  initialBody?: string;
  canEdit?: boolean;
}) {
  // Refs keep rapid taps accurate: each click flips the instant state from the
  // latest value instead of a stale render closure. The server call follows.
  const boostedRef = useRef(initialBoosted);
  const bookmarkedRef = useRef(initialBookmarked);
  const boostRequestRef = useRef(0);
  const bookmarkRequestRef = useRef(0);

  const [boosted, setBoosted] = useState(initialBoosted);
  const [boostCount, setBoostCount] = useState(initialBoostCount);
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [pinned, setPinned] = useState(isPinned);
  const [pinError, setPinError] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);
  const [ackEditSuccess, setAckEditSuccess] = useState(false);
  const [editState, editAction, editPending] = useActionState(
    editPost,
    initialEditState,
  );

  // Close the sheet once the save action succeeds (render-time state adjust).
  const editSucceeded = Boolean(editState?.success) && !ackEditSuccess;
  if (editSucceeded) {
    setAckEditSuccess(true);
    setEditing(false);
  }
  const isEditing = editing && !editSucceeded;

  useEffect(() => {
    function onBoosted(e: Event) {
      const detail = (
        e as CustomEvent<{
          postId: string;
          boosted: boolean;
          boostCount: number;
        }>
      ).detail;
      if (detail?.postId !== postId) return;
      boostedRef.current = detail.boosted;
      setBoosted(detail.boosted);
      setBoostCount(detail.boostCount);
    }
    window.addEventListener("post:boosted", onBoosted as EventListener);
    return () =>
      window.removeEventListener("post:boosted", onBoosted as EventListener);
  }, [postId]);

  useEffect(() => {
    function onPinned(e: Event) {
      const detail = (
        e as CustomEvent<{
          postId: string;
          pinned: boolean;
          previousPinnedPostId?: string | null;
        }>
      ).detail;
      if (!detail) return;
      if (detail.postId === postId) {
        setPinned(detail.pinned);
      } else if (detail.previousPinnedPostId === postId) {
        setPinned(false);
      }
    }
    window.addEventListener("post:pinned", onPinned as EventListener);
    return () =>
      window.removeEventListener("post:pinned", onPinned as EventListener);
  }, [postId]);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const onTogglePin = () => {
    triggerHaptic();
    setMenuOpen(false);
    setPinError(null);
    const next = !pinned;
    setPinned(next);

    startTransition(async () => {
      const result = await pinPost(postId);
      if (result.error) {
        setPinned(!next);
        setPinError(result.error);
        return;
      }
      setPinned(result.pinned);
      window.dispatchEvent(
        new CustomEvent("post:pinned", {
          detail: {
            postId,
            pinned: result.pinned,
            previousPinnedPostId: result.previousPinnedPostId,
          },
        }),
      );
    });
  };

  const onBoost = () => {
    triggerHaptic();
    const next = !boostedRef.current;
    boostedRef.current = next;
    setBoosted(next);
    setBoostCount((c) => c + (next ? 1 : -1));

    const requestId = ++boostRequestRef.current;
    startTransition(async () => {
      const res = await toggleBoostPost(postId);
      if (requestId !== boostRequestRef.current) return;
      if (!res.error) {
        boostedRef.current = res.boosted;
        setBoosted(res.boosted);
        setBoostCount(res.boostCount);
      } else {
        boostedRef.current = !next;
        setBoosted(!next);
        setBoostCount((c) => c + (next ? -1 : 1));
      }
    });
  };

  const onBookmark = () => {
    triggerHaptic();
    const next = !bookmarkedRef.current;
    bookmarkedRef.current = next;
    setBookmarked(next);

    const requestId = ++bookmarkRequestRef.current;
    startTransition(async () => {
      const res = await toggleBookmark(postId);
      if (requestId !== bookmarkRequestRef.current) return;
      if (!res.error) {
        bookmarkedRef.current = res.bookmarked;
        setBookmarked(res.bookmarked);
      } else {
        bookmarkedRef.current = !next;
        setBookmarked(!next);
      }
    });
  };

  const onShare = async () => {
    triggerHaptic();
    const absoluteUrl =
      typeof window !== "undefined"
        ? new URL(shareUrl, window.location.origin).toString()
        : shareUrl;
    try {
      if (navigator.share) {
        await navigator.share({ url: absoluteUrl });
        return;
      }
    } catch {
      // fall through to copy
    }
    try {
      await navigator.clipboard.writeText(absoluteUrl);
    } catch {
      // no-op
    }
  };

  const openEditor = () => {
    triggerHaptic();
    setMenuOpen(false);
    setEditing((v) => !v);
  };

  return (
    <div className="px-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBoost}
          aria-label={
            boosted
              ? `Remove boost, ${boostCount} boosts`
              : `Boost, ${boostCount} boosts`
          }
          aria-pressed={boosted}
          className={`${iconButtonClass} ${boosted ? activeIconClass : inactiveIconClass}`}
        >
          <Heart
            size={16}
            className="h-4 w-4"
            strokeWidth={1.8}
            fill={boosted ? "currentColor" : "none"}
          />
        </button>

        <Link
          href={`/post/${postId}`}
          aria-label={`View ${threadCount} comments`}
          className={`${iconButtonClass} ${inactiveIconClass}`}
        >
          <MessageCircle size={16} className="h-4 w-4" strokeWidth={1.8} />
        </Link>

        <button
          type="button"
          onClick={onBookmark}
          aria-label={bookmarked ? "Remove bookmark" : "Bookmark"}
          aria-pressed={bookmarked}
          className={`${iconButtonClass} ${bookmarked ? activeIconClass : inactiveIconClass}`}
        >
          <Bookmark
            size={16}
            className="h-4 w-4"
            strokeWidth={1.8}
            fill={bookmarked ? "currentColor" : "none"}
          />
        </button>

        <button
          type="button"
          onClick={onShare}
          aria-label="Share"
          className={`${iconButtonClass} ${inactiveIconClass}`}
        >
          <Send size={16} className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {isOwner && canEdit ? (
          <button
            type="button"
            onClick={openEditor}
            aria-label="Edit post"
            aria-pressed={isEditing}
            className={`${iconButtonClass} ${isEditing ? activeIconClass : inactiveIconClass}`}
          >
            <Pencil size={16} className="h-4 w-4" strokeWidth={1.8} />
          </button>
        ) : null}

        {isOwner ? (
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                triggerHaptic();
                setMenuOpen((open) => !open);
              }}
              aria-label="More post options"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className={`${iconButtonClass} ${menuOpen ? activeIconClass : inactiveIconClass}`}
            >
              <MoreHorizontal size={16} className="h-4 w-4" strokeWidth={1.8} />
            </button>

            {menuOpen ? (
              <div
                role="menu"
                className="absolute bottom-full right-0 z-30 mb-1 w-48 border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-1 shadow-lg shadow-black/40"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={onTogglePin}
                  className="flex w-full items-center gap-2 rounded-none px-2.5 py-2 text-left text-xl text-black/90 dark:text-white/90 transition-colors hover:bg-white dark:hover:bg-black hover:text-black dark:hover:text-white focus-visible:bg-white dark:focus-visible:bg-black focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none"
                >
                  <Pin
                    size={13}
                    strokeWidth={1.8}
                    className={pinned ? "text-black dark:text-white" : "text-black/60 dark:text-white/60"}
                  />
                  {pinned ? "Unpin from profile" : "Pin to profile"}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {pinError ? (
        <p role="alert" className="mt-2 px-4 text-xl text-red-700 dark:text-red-300">
          {pinError}
        </p>
      ) : null}

      <BottomSheet
        open={isEditing}
        onClose={() => setEditing(false)}
        title="Edit transmission"
      >
        <form action={editAction} className="relative z-10 space-y-4 bg-white dark:bg-black">
          <input type="hidden" name="postId" value={postId} />
          <label className="block">
            <span className="mb-1.5 block text-xl font-medium text-black/90 dark:text-white/90">
              Post text
            </span>
            <textarea
              name="body"
              defaultValue={initialBody}
              rows={5}
              className="w-full resize-y rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-2.5 text-xl leading-relaxed text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
              placeholder="Update your post..."
            />
          </label>
          {editState?.error ? (
            <p
              role="alert"
              className="rounded-none border-2 border-red-700 dark:border-red-300 bg-red-100 dark:bg-red-950 px-3 py-2 text-xl text-red-700 dark:text-red-300"
            >
              {editState.error}
            </p>
          ) : null}
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-none border-2 border-black dark:border-white px-4 py-2 text-xl font-medium text-black/90 dark:text-white/90 transition-colors hover:bg-white dark:hover:bg-black"
            >
              <span className="inline-flex items-center gap-1.5">
                <X size={13} /> Cancel
              </span>
            </button>
            <button
              type="submit"
              onClick={triggerHaptic}
              disabled={editPending}
              className="rounded-none bg-black dark:bg-white px-4 py-2 text-xl font-semibold text-white dark:text-black transition-colors hover:bg-black dark:hover:bg-white disabled:opacity-50"
            >
              {editPending ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </BottomSheet>
    </div>
  );
}

export function PostActionMeta({
  boostCount,
  username,
  caption,
  createdAt,
}: {
  boostCount: number;
  username: string;
  caption: string | null;
  createdAt: string;
}) {
  return (
    <div className="px-4 pb-3">
      <p className="text-xl font-medium text-black/60 dark:text-white/60">
        {boostCount} {boostCount === 1 ? "boost" : "boosts"}
      </p>
      {caption ? (
        <p className="mt-1 text-xl leading-relaxed text-black dark:text-white">
          <span className="mr-2 font-semibold text-black dark:text-white">{username}</span>
          <span className="text-black/90 dark:text-white/90">{caption}</span>
        </p>
      ) : null}
      <p className="mt-1 text-xl text-black/60 dark:text-white/60">{createdAt}</p>
    </div>
  );
}
