"use client";

import Link from "next/link";
import { Trash2, Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { deletePost } from "@/app/actions/posts";
import { FadeIn } from "@/src/components/fade-in";

export type GridPost = {
  id: string;
  image_url: string | null;
  caption: string | null;
  body?: string | null;
};

function DeleteGridButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      aria-label="Delete transmission"
      title="Delete transmission"
      disabled={pending}
      className="rounded-full flex h-7 w-7 items-center justify-center border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] text-ink/90 transition-colors hover:border-wood hover:text-ink focus-visible:border-wood focus-visible:text-ink focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <Loader2 size={13} strokeWidth={1.8} className="animate-spin" />
      ) : (
        <Trash2 size={13} strokeWidth={1.8} />
      )}
    </button>
  );
}

export function PostGrid({
  posts,
  canDelete = false,
  deleteRedirectTo,
}: {
  posts: GridPost[];
  canDelete?: boolean;
  deleteRedirectTo?: string;
}) {
  if (posts.length === 0) {
    return (
      <div className="u-panel u-empty py-10">
        <p className="u-label">{"// NO TRANSMISSIONS ON RECORD"}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2">
      {posts.map((post, index) => (
        <FadeIn key={post.id} delay={index * 0.03}>
          <div className="rounded-3xl relative aspect-square border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
            <Link href={`/post/${post.id}`} className="block h-full w-full transition-opacity duration-200 ease-out hover:opacity-90">
              {post.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.image_url}
                  alt={post.caption ? post.caption : "Transmission"}
                  className="h-full w-full rounded-3xl object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-parchment p-2">
                  <p className="line-clamp-4 text-center text-xl leading-relaxed text-ink/90">
                    {post.body || post.caption || "TEXT"}
                  </p>
                </div>
              )}
            </Link>
            {canDelete ? (
              <form
                action={deletePost}
                className="absolute right-1.5 top-1.5 z-10"
              >
                <input type="hidden" name="postId" value={post.id} />
                {deleteRedirectTo ? (
                  <input
                    type="hidden"
                    name="redirectTo"
                    value={deleteRedirectTo}
                  />
                ) : null}
                <DeleteGridButton />
              </form>
            ) : null}
          </div>
        </FadeIn>
      ))}
    </div>
  );
}
