import { Bookmark } from "lucide-react";
import { requireUser } from "@/src/lib/auth";
import { PostGrid } from "@/src/components/post-grid";
import { createClient } from "@/src/lib/supabase/server";

type BookmarkRow = {
  post_id: string;
};

type SavedPost = {
  id: string;
  image_url: string | null;
  caption: string | null;
  body: string | null;
};

export default async function SavedPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: bookmarkRows } = await supabase
    .from("bookmarks")
    .select("post_id")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const bookmarks = (bookmarkRows ?? []) as BookmarkRow[];
  const postIds = Array.from(new Set(bookmarks.map((b) => b.post_id)));

  let posts: SavedPost[] = [];
  if (postIds.length > 0) {
    const { data: postsData } = await supabase
      .from("posts")
      .select("id, image_url, caption, body")
      .in("id", postIds);
    const byId = new Map(
      ((postsData ?? []) as SavedPost[]).map((post) => [post.id, post]),
    );
    // Preserve bookmark order (newest save first) rather than post order.
    posts = postIds
      .map((id) => byId.get(id))
      .filter((post): post is SavedPost => Boolean(post));
  }

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in-up">
      <header className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
        <p className="eyebrow flex items-center gap-2">
          <Bookmark size={13} strokeWidth={1.8} />
          Your library
        </p>
        <h1 className="page-title">
          Saved posts
        </h1>
        <p className="page-subtitle">
          Transmissions you bookmarked, all in one place.
        </p>
      </header>

      <div className="flex items-center justify-between border-b border-black/50 dark:border-white/50 pb-3">
        <h2 className="font-retro text-xl md:text-xl text-black dark:text-white">
          Bookmarks
        </h2>
        <span className="text-xl text-black/60 dark:text-white/60">
          {posts.length} saved
        </span>
      </div>

      {posts.length === 0 ? (
        <div className="u-panel u-empty">
          <p className="u-label">{"// NOTHING SAVED YET"}</p>
          <p className="u-empty-copy">Tap the bookmark icon on any post to keep it here.</p>
        </div>
      ) : (
        <PostGrid
          posts={posts.map((post) => ({
            id: post.id,
            image_url: post.image_url,
            caption: post.caption,
            body: post.body,
          }))}
        />
      )}
    </section>
  );
}
