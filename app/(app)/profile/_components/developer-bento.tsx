"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2, Pencil } from "lucide-react";
import {
  updateDeveloperProfile,
  type UpdateDeveloperProfileState,
} from "@/app/actions/profile";
import { BottomSheet } from "@/src/components/bottom-sheet";
import { TechStackBadges } from "@/src/components/tech-stack-badges";
import { triggerHaptic } from "@/src/lib/utils";

const initialState: UpdateDeveloperProfileState = {};

function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-2.5 py-1 font-retro text-xl uppercase tracking-[0.12em] text-ink/90 transition-colors hover:text-ink"
    >
      <Pencil size={11} strokeWidth={2} />
      Edit
    </button>
  );
}

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      onClick={triggerHaptic}
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-4 py-3 text-xl font-semibold text-ink transition-colors hover:border-wood hover:bg-parchment disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          Saving...
        </>
      ) : (
        "Save developer profile"
      )}
    </button>
  );
}

export function DeveloperBento({
  currentlyBuilding,
  techStack,
}: {
  currentlyBuilding: string | null;
  techStack: string[] | null;
}) {
  const [open, setOpen] = useState(false);
  const [ack, setAck] = useState<number | null>(null);
  const [state, formAction] = useActionState(
    updateDeveloperProfile,
    initialState,
  );
  const stack = Array.isArray(techStack) ? techStack.filter(Boolean) : [];

  // Close the sheet once the save action succeeds.
  if (state?.success != null && state.success !== ack) {
    setAck(state.success);
    setOpen(false);
  }

  const openEditor = () => {
    triggerHaptic();
    setOpen(true);
  };

  return (
    <>
      <div className="col-span-2 rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-retro text-xl uppercase tracking-[0.16em] text-ink/60">
            Currently building
          </p>
          <EditButton onClick={openEditor} />
        </div>
        {currentlyBuilding ? (
          <p className="mt-3 flex items-start gap-2 text-xl leading-relaxed text-ink">
            <span className="relative mt-1.5 flex h-2 w-2 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span>{currentlyBuilding}</span>
          </p>
        ) : (
          <p className="mt-3 text-xl leading-relaxed text-ink/60">
            No active project set. Share what you are shipping.
          </p>
        )}
      </div>

      <div className="col-span-2 rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-retro text-xl uppercase tracking-[0.16em] text-ink/60">
            Tech stack
          </p>
          <EditButton onClick={openEditor} />
        </div>
        {stack.length > 0 ? (
          <TechStackBadges stack={stack} className="mt-3" />
        ) : (
          <p className="mt-3 text-xl leading-relaxed text-ink/60">
            Add the tools you build with to help other builders find you.
          </p>
        )}
      </div>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Developer profile"
      >
        <form action={formAction} className="space-y-5 p-4">
          <label className="block">
            <span className="mb-2 block font-retro text-xl uppercase tracking-[0.16em] text-ink/75">
              &gt; Currently building
            </span>
            <input
              type="text"
              name="currently_building"
              defaultValue={currentlyBuilding ?? ""}
              maxLength={160}
              placeholder="Real-time collaboration engine in Rust"
              className="w-full rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
            />
          </label>

          <label className="block">
            <span className="mb-2 block font-retro text-xl uppercase tracking-[0.16em] text-ink/75">
              &gt; Tech stack
            </span>
            <textarea
              name="tech_stack"
              rows={3}
              defaultValue={stack.join(", ")}
              placeholder="Next.js, Rust, AI, PostgreSQL"
              className="w-full resize-y rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
            />
            <span className="mt-2 block font-retro text-xl text-ink/60">
              Comma separated. Up to 12 technologies.
            </span>
          </label>

          {state?.error ? (
            <div
              role="alert"
              className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3 font-retro text-xl text-red-700"
            >
              {state.error}
            </div>
          ) : null}

          <SaveButton />
        </form>
      </BottomSheet>
    </>
  );
}
