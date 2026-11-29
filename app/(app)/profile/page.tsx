import Link from "next/link";
import {
  FileText,
  Pin,
  Settings,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { signOut } from "@/app/actions/auth";
import { requireUser } from "@/src/lib/auth";
import { FeedPostCard } from "../_components/feed-list";
import {
  hydrateFeedItems,
  type FeedItem,
  type FeedPost,
} from "@/src/lib/feed";
import { PostGrid } from "@/src/components/post-grid";
import { ProfileHero } from "@/src/components/professional/profile-hero";
import {
  ProjectSection,
  type ProjectCardData,
} from "@/src/components/professional/project-showcase";
import {
  SectionCard,
} from "@/src/components/professional/profile-sections";
import {
  getProfessionalData,
  PROFILE_SELECT,
  type ProfileRow,
} from "@/src/lib/professional-queries";
import { headlineFor } from "@/src/lib/professional";
import { createClient } from "@/src/lib/supabase/server";
import { AvatarUploader } from "./_components/avatar-uploader";
import { DeveloperBento } from "./_components/developer-bento";
import { ProfileEditor } from "./_components/profile-editor";
import { ProfessionalManager } from "./_components/professional-manager";
import {
  SignOutButton,
  SignOutIconButton,
} from "./_components/sign-out-buttons";

function StatCard({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  hint?: string;
}) {
  return (
    <div className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
      <div className="flex items-center gap-2 text-black/60 dark:text-white/60">
        <Icon size={14} strokeWidth={1.8} />
        <p className="text-xl font-medium uppercase tracking-[0.14em]">
          {label}
        </p>
      </div>
      <p className="mt-3 font-retro text-xl md:text-2xl text-black dark:text-white">
        {value}
      </p>
      {hint ? (
        <p className="mt-1 text-xl text-black/60 dark:text-white/60">{hint}</p>
      ) : null}
    </div>
  );
}

export default async function ProfilePage() {
  const user = await requireUser();
  const supabase = await createClient();

  const [{ data: profileData }, { data: postsData }, { data: projectsData }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select(PROFILE_SELECT)
        .eq("id", user.id)
        .maybeSingle(),
      supabase
        .from("posts")
        .select("id, image_url, caption, boost_count, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(60),
      supabase
        .from("projects")
        .select(
          "id, title, description, link, tech_stack, image_url",
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3),
    ]);

  const profile = profileData as ProfileRow | null;
  const { experiences, education, skills, connectionsCount } =
    await getProfessionalData(user.id);

  const pinnedPostId = profile?.pinned_post_id ?? null;
  let pinnedPost: FeedItem | null = null;

  if (pinnedPostId) {
    const { data: pinnedPostData } = await supabase
      .from("posts")
      .select("*, profiles(*)")
      .eq("id", pinnedPostId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (pinnedPostData) {
      [pinnedPost] = await hydrateFeedItems(
        [pinnedPostData as FeedPost],
        user.id,
        pinnedPostId,
      );
    }
  }

  const posts = postsData ?? [];
  const gridPosts = posts.filter((post) => post.id !== pinnedPostId);
  const projects = (projectsData ?? []) as ProjectCardData[];
  const totalBoosts = posts.reduce(
    (sum, row) => sum + (row.boost_count ?? 0),
    0,
  );

  const username = profile?.username ?? "uplink_user";
  const displayName = profile?.display_name ?? username;
  const avatarUrl = profile?.avatar_url ?? null;
  const bio = profile?.bio ?? null;
  const location = profile?.location ?? null;
  const openToWork = Boolean(profile?.open_to_work);
  const currentlyBuilding =
    typeof profile?.currently_building === "string"
      ? profile.currently_building
      : null;
  const techStack = Array.isArray(profile?.tech_stack)
    ? (profile.tech_stack as string[])
    : [];

  return (
    <section className="native-scroll mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 pt-6 pb-8 animate-fade-in-up">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Uplink // Profile</p>
          <h1 className="page-title">
            Your profile
          </h1>
          <p className="page-subtitle">
            Build your professional presence on UPLINK.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/settings"
            aria-label="Settings"
            title="Settings"
            className="flex h-10 w-10 items-center justify-center border-2 border-black dark:border-white bg-white dark:bg-black text-black/75 dark:text-white/75 transition-colors hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white focus-visible:border-black dark:focus-visible:border-white focus-visible:text-black dark:focus-visible:text-white focus-visible:outline-none"
          >
            <Settings size={18} strokeWidth={1.8} />
          </Link>
          <form action={signOut}>
            <SignOutIconButton />
          </form>
        </div>
      </header>

      <ProfileHero
        name={displayName}
        username={username}
        avatarUrl={avatarUrl}
        headline={headlineFor(experiences, currentlyBuilding)}
        location={location}
        openToWork={openToWork}
        connectionsCount={connectionsCount}
        isSelf
      />

      <SectionCard title="About" description="Your professional summary.">
        <p className="whitespace-pre-wrap text-xl leading-relaxed text-black/90 dark:text-white/90">
          {bio || "Add a short introduction so people know what you do."}
        </p>
      </SectionCard>

      <ProjectSection projects={projects} isSelf />

      <ProfileEditor
        initialDisplayName={profile?.display_name ?? ""}
        initialBio={profile?.bio ?? ""}
        initialLocation={profile?.location ?? ""}
        initialOpenToWork={openToWork}
      />

      <ProfessionalManager
        experiences={experiences}
        education={education}
        skills={skills}
      />

      <DeveloperBento
        currentlyBuilding={currentlyBuilding}
        techStack={techStack}
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="Connections"
          value={connectionsCount}
          icon={Users}
          hint="Accepted invitations"
        />
        <StatCard
          label="Posts"
          value={posts.length}
          icon={FileText}
          hint={`${totalBoosts} boosts received`}
        />
        <div className="relative overflow-hidden rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
          <p className="flex items-center gap-2 text-xl font-medium uppercase tracking-[0.14em] text-black/60 dark:text-white/60">
            <Sparkles size={14} strokeWidth={1.8} />
            Status
          </p>
          <div className="mt-3">
            <span className="inline-flex items-center rounded-none border-2 border-black/50 dark:border-white/50 bg-black/10 dark:bg-white/10 px-2.5 py-1 text-xl font-medium text-black dark:text-white">
              Pro Node
            </span>
          </div>
          <p className="mt-2 text-xl leading-relaxed text-black/60 dark:text-white/60">
            Early builder with priority signal routing.
          </p>
        </div>
      </div>

      <AvatarUploader initialAvatarUrl={avatarUrl} />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-black/50 dark:border-white/50 pb-3">
          <h2 className="font-retro text-xl md:text-xl text-black dark:text-white">
            Activity
          </h2>
          <span className="text-xl text-black/60 dark:text-white/60">
            {posts.length} post{posts.length === 1 ? "" : "s"}
          </span>
        </div>
        {pinnedPost ? (
          <div>
            <div className="text-black/60 dark:text-white/60 text-xl flex items-center gap-1 mb-2">
              <Pin size={12} strokeWidth={1.8} />
              Pinned
            </div>
            <FeedPostCard
              item={pinnedPost}
              currentUserId={user.id}
              animationDelay={0}
            />
          </div>
        ) : null}
        <PostGrid
          posts={gridPosts.map((p) => ({
            id: p.id as string,
            image_url: p.image_url as string,
            caption: (p.caption as string | null) ?? null,
          }))}
          canDelete
          deleteRedirectTo="/profile"
        />
      </div>

      <form action={signOut}>
        <SignOutButton />
      </form>
    </section>
  );
}
