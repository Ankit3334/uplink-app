import { requireUser } from "@/src/lib/auth";
import { createClient } from "@/src/lib/supabase/server";
import { PostGrid } from "@/src/components/post-grid";
import { UserSearch } from "./_components/user-search";

export default async function ExplorePage() {
  await requireUser();
  const supabase = await createClient();

  const { data: postsData } = await supabase
    .from("posts")
    .select("id, image_url, caption, boost_count, created_at")
    .order("boost_count", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(30);

  const posts = (postsData ?? []).map((p) => ({
    id: p.id as string,
    image_url: p.image_url as string,
    caption: (p.caption as string | null) ?? null,
  }));

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in-up">
      <header className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-4">
        <p className="eyebrow">
          Channel // Explore
        </p>
        <h1 className="page-title">
          Explore
        </h1>
        <p className="page-subtitle">
          Search nodes and scan high-signal transmissions across the network.
        </p>
      </header>

      <div className="flex flex-col gap-4 border-t border-wood/50 pt-4">
        <div className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-4">
          <p className="mb-3 font-retro text-xl uppercase tracking-[0.2em] text-ink/60">
            Node Search
          </p>
          <UserSearch />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-wood/50 pb-3">
            <h2 className="font-retro text-xl text-ink">
              Explore Grid
            </h2>
            <span className="font-retro text-xl uppercase tracking-[0.15em] text-ink/60">
              Top Signals
            </span>
          </div>
          <PostGrid posts={posts} />
        </div>
      </div>
    </section>
  );
}
