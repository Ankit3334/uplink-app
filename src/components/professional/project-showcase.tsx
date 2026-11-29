"use client";

import { useActionState, useState } from "react";
import { ExternalLink, FolderKanban, Plus } from "lucide-react";
import { createProject } from "@/app/actions/projects";
import { BottomSheet } from "@/src/components/bottom-sheet";
import { triggerHaptic } from "@/src/lib/utils";

export type ProjectCardData = {
  id: string;
  title: string;
  description: string;
  link: string | null;
  tech_stack: string[] | null;
  image_url: string | null;
};

const fieldClass =
  "w-full rounded-none border-2 border-retro-border/50 bg-retro-bg px-3 py-2.5 text-lg leading-relaxed text-retro-text outline-none transition-colors placeholder:text-retro-text/60 focus:border-retro-primary";

function ProjectCard({ project }: { project: ProjectCardData }) {
  const hasLink = Boolean(project.link);
  const tech = Array.isArray(project.tech_stack) ? project.tech_stack : [];

  return (
    <article className="relative rounded-none border-2 border-retro-border/50 bg-retro-bg p-4 transition-colors hover:border-retro-border">
      {hasLink ? (
        <a
          href={project.link ?? "#"}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title}`}
          className="absolute right-3 top-3 text-retro-text/60 transition-colors hover:text-retro-primary focus-visible:text-retro-primary focus-visible:outline-none"
        >
          <ExternalLink size={13} strokeWidth={1.8} />
        </a>
      ) : null}

      {project.image_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image_url}
          alt={`${project.title} preview`}
          className="mb-3 h-24 w-full rounded-none border-2 border-retro-border/50 object-cover"
          loading="lazy"
        />
      ) : null}

      <h3 className={`font-semibold text-retro-text ${hasLink ? "pr-6" : ""}`}>
        {project.title}
      </h3>
      <p className="mt-1 line-clamp-2 text-lg leading-relaxed text-retro-text/75">
        {project.description}
      </p>

      {tech.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tech.slice(0, 6).map((item) => (
            <span
              key={item}
              className="rounded bg-retro-card px-2 py-0.5 text-sm text-retro-text/90"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function ProjectSection({
  projects,
  isSelf,
}: {
  projects: ProjectCardData[];
  isSelf: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createProject, {});
  const [ackSuccess, setAckSuccess] = useState<number | null>(null);

  // Each successful save returns a fresh token, so every save closes the
  // sheet – including when adding several projects in one session.
  const successToken = typeof state.success === "number" ? state.success : null;
  if (successToken !== null && successToken !== ackSuccess) {
    setAckSuccess(successToken);
    setOpen(false);
  }

  const toggleOpen = () => {
    triggerHaptic();
    setOpen((value) => !value);
  };

  return (
    <section className="rounded-none border-2 border-retro-border/50 bg-retro-card/70 p-6 shadow-lg shadow-black/20">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-retro-text/60">
            Projects
          </h2>
          <p className="mt-1 text-lg font-semibold leading-relaxed text-retro-text">
            Things I&apos;ve built
          </p>
        </div>
        {isSelf ? (
          <button
            type="button"
            onClick={toggleOpen}
            className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-none border-2 border-retro-border/50 bg-retro-card px-2.5 py-1.5 text-sm font-medium text-retro-text/90 transition-colors hover:bg-retro-card hover:text-retro-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-retro-primary/50"
          >
            <Plus size={12} strokeWidth={2} />
            Add Project
          </button>
        ) : null}
      </div>

      <div className="mt-5">
        {projects.length === 0 ? (
          <div className="rounded-none border-2 border-dashed border-retro-border/50 p-6 text-center">
            <FolderKanban
              size={18}
              strokeWidth={1.8}
              className="mx-auto text-retro-text/60"
            />
            <p className="mt-2 text-xs text-retro-text/60">
              {isSelf
                ? "No projects shared yet. Add your first one."
                : "No projects shared yet."}
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>

      {isSelf ? (
        <BottomSheet open={open} onClose={() => setOpen(false)} title="Add project">
          <form action={formAction} className="space-y-4 bg-retro-bg">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-retro-text/75">
                Title
              </span>
              <input
                name="title"
                required
                maxLength={120}
                placeholder="Side project, launch, open source tool..."
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-retro-text/75">
                Description
              </span>
              <textarea
                name="description"
                required
                rows={3}
                maxLength={600}
                placeholder="What does it do and why did you build it?"
                className={`${fieldClass} resize-y`}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-retro-text/75">
                Link <span className="text-retro-text/60">(optional)</span>
              </span>
              <input
                name="link"
                type="url"
                placeholder="https://..."
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-retro-text/75">
                Tech stack <span className="text-retro-text/60">(comma separated)</span>
              </span>
              <input
                name="tech_stack"
                placeholder="Next.js, TypeScript, Supabase"
                className={fieldClass}
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-retro-text/75">
                Image URL <span className="text-retro-text/60">(optional)</span>
              </span>
              <input
                name="image_url"
                type="url"
                placeholder="https://..."
                className={fieldClass}
              />
            </label>

            {state.error ? (
              <p
                role="alert"
                className="rounded-none border-2 border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300"
              >
                {state.error}
              </p>
            ) : null}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-none border-2 border-retro-border px-4 py-2 text-sm font-medium text-retro-text/90 transition-colors hover:bg-retro-card"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pending}
                onClick={triggerHaptic}
                className="rounded-none bg-retro-primary px-4 py-2 text-sm font-semibold text-retro-bg transition-colors hover:bg-retro-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </BottomSheet>
      ) : null}
    </section>
  );
}
