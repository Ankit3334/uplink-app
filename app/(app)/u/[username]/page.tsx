import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Pin } from "lucide-react";
import { FeedPostCard } from "../../_components/feed-list";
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
  EducationList,
  ExperienceList,
  SectionCard,
  SkillsList,
} from "@/src/components/professional/profile-sections";
import { getUser } from "@/src/lib/auth";
import { headlineFor } from "@/src/lib/professional";
import {
  getConnectionView,
  getProfessionalData,
  PROFILE_SELECT,
  type ProfileRow,
} from "@/src/lib/professional-queries";
import { createClient } from "@/src/lib/supabase/server";
import { StartChatButton } from "../../messages/_components/start-chat-button";
import { ConnectButton } from "./_components/connect-button";

function ProfileContentSkeleton() {
  return (
    <>
      <div className="overflow-hidden rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
        <div className="h-24 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="-mt-10 h-24 w-24 animate-pulse rounded-full bg-white dark:bg-black" />
        <div className="mt-4 space-y-3">
          <div className="h-5 w-40 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-4 w-56 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-4 w-32 animate-pulse rounded-none bg-white dark:bg-black" />
        </div>
      </div>
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="h-36 animate-pulse rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black"
        />
      ))}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="aspect-square animate-pulse border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black" />
        ))}
      </div>
    </>
  );
}

async function ProfileContent({ username }: { username: string }) {
  const supabase = await createClient();
  const [currentUser, { data: profileData }] = await Promise.all([
    getUser(),
    supabase.from("profiles").select(PROFILE_SELECT).eq("username", username).maybeSingle(),
  ]);

  if (!profileData) {
    notFound();
  }

  const profile = profileData as ProfileRow;
  const isSelf = currentUser?.id === profile.id;

  const [{ data: postsData }, { data: projectsData }, professionalData, connection] =
    await Promise.all([
      supabase
        .from("posts")
        .select("id, image_url, caption, boost_count, created_at")
        .eq("user_id", profile.id)
        .order("created_at", { ascending: false })
        .limit(60),
      supabase
        .from("projects")
        .select("id, title, description, link, tech_stack, image_url")
        .eq("user_id", profile.id)
        .order("created_at", { ascending: false })
        .limit(3),
      getProfessionalData(profile.id),
      getConnectionView(currentUser?.id, profile.id),
    ]);

  const pinnedPostId = profile.pinned_post_id ?? null;
  const viewerId = currentUser?.id ?? "";
  let pinnedPost: FeedItem | null = null;

  if (pinnedPostId) {
    const { data: pinnedPostData } = await supabase
      .from("posts")
      .select("*, profiles(*)")
      .eq("id", pinnedPostId)
      .eq("user_id", profile.id)
      .maybeSingle();

    if (pinnedPostData) {
      [pinnedPost] = await hydrateFeedItems(
        [pinnedPostData as FeedPost],
        viewerId,
        pinnedPostId,
      );
    }
  }

  const posts = postsData ?? [];
  const gridPosts = posts.filter((post) => post.id !== pinnedPostId);
  const projects = (projectsData ?? []) as ProjectCardData[];
  const { experiences, education, skills, connectionsCount } = professionalData;

  const displayName = profile.display_name ?? profile.username;
  const avatarUrl = profile.avatar_url ?? null;
  const bio = profile.bio ?? null;
  const location = profile.location ?? null;
  const openToWork = Boolean(profile.open_to_work);
  const techStack = Array.isArray(profile.tech_stack) ? profile.tech_stack : [];

  return (
    <>
      <ProfileHero
        name={displayName}
        username={profile.username}
        avatarUrl={avatarUrl}
        headline={headlineFor(experiences, profile.currently_building)}
        location={location}
        openToWork={openToWork}
        connectionsCount={connectionsCount}
        isSelf={isSelf}
        action={
          currentUser ? (
            <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
              <ConnectButton
                addresseeId={profile.id}
                initialStatus={connection.status}
                initialConnectionId={connection.connectionId}
                isSelf={isSelf}
              />
              {connection.status === "accepted" ? (
                <StartChatButton targetUserId={profile.id} />
              ) : null}
            </div>
          ) : null
        }
      />

      {bio ? (
        <SectionCard title="About">
          <p className="whitespace-pre-wrap text-xl leading-relaxed text-black/90 dark:text-white/90">
            {bio}
          </p>
        </SectionCard>
      ) : null}

      <ProjectSection projects={projects} isSelf={false} />

      <SectionCard title="Experience">
        <ExperienceList experiences={experiences} />
      </SectionCard>

      <SectionCard title="Education">
        <EducationList education={education} />
      </SectionCard>

      <SectionCard title="Skills">
        <SkillsList skills={skills} />
      </SectionCard>

      {techStack.length > 0 ? (
        <SectionCard title="Tech stack">
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-none bg-white dark:bg-black px-4 py-1.5 text-xl text-black dark:text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </SectionCard>
      ) : null}

      <div>
        <div className="mb-3 flex items-center justify-between border-b border-black/50 dark:border-white/50 pb-3">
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
              currentUserId={viewerId}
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
          canDelete={isSelf}
        />
      </div>
    </>
  );
}

export default async function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  return (
    <section className="native-scroll mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 pb-8 pt-6 animate-fade-in-up">
      <header>
        <p className="eyebrow">Uplink // Node</p>
        <h1 className="page-title">
          Member profile
        </h1>
      </header>

      <Suspense fallback={<ProfileContentSkeleton />}>
        <ProfileContent username={username} />
      </Suspense>
    </section>
  );
}
