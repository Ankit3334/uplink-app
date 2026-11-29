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
      className="flex h-7 w-7 items-center justify-center border-2 border-black dark:border-white bg-white dark:bg-black text-black/90 dark:text-white/90 transition-colors hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white focus-visible:border-black dark:focus-visible:border-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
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
          <div className="relative aspect-square border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black">
            <Link href={`/post/${post.id}`} className="block h-full w-full transition-opacity duration-200 ease-out hover:opacity-90">
              {post.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.image_url}
                  alt={post.caption ? post.caption : "Transmission"}
                  className="h-full w-full rounded-none object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-white dark:bg-black p-2">
                  <p className="line-clamp-4 text-center text-xl leading-relaxed text-black/90 dark:text-white/90">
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
