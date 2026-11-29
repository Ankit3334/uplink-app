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
      className="inline-flex items-center gap-1 rounded-none border-2 border-black dark:border-white bg-white dark:bg-black px-2.5 py-1 font-mono text-xl uppercase tracking-[0.12em] text-black/90 dark:text-white/90 transition-colors hover:text-black dark:hover:text-white"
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
      className="flex w-full items-center justify-center gap-2 rounded-none border-2 border-black dark:border-white bg-white dark:bg-black px-4 py-3 text-xl font-semibold text-black dark:text-white transition-colors hover:border-black dark:hover:border-white hover:bg-white dark:hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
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
      <div className="col-span-2 rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xl uppercase tracking-[0.16em] text-black/60 dark:text-white/60">
            Currently building
          </p>
          <EditButton onClick={openEditor} />
        </div>
        {currentlyBuilding ? (
          <p className="mt-3 flex items-start gap-2 text-xl leading-relaxed text-black dark:text-white">
            <span className="relative mt-1.5 flex h-2 w-2 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-black dark:bg-white opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-black dark:bg-white" />
            </span>
            <span>{currentlyBuilding}</span>
          </p>
        ) : (
          <p className="mt-3 text-xl leading-relaxed text-black/60 dark:text-white/60">
            No active project set. Share what you are shipping.
          </p>
        )}
      </div>

      <div className="col-span-2 rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xl uppercase tracking-[0.16em] text-black/60 dark:text-white/60">
            Tech stack
          </p>
          <EditButton onClick={openEditor} />
        </div>
        {stack.length > 0 ? (
          <TechStackBadges stack={stack} className="mt-3" />
        ) : (
          <p className="mt-3 text-xl leading-relaxed text-black/60 dark:text-white/60">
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
            <span className="mb-2 block font-mono text-xl uppercase tracking-[0.16em] text-black/75 dark:text-white/75">
              &gt; Currently building
            </span>
            <input
              type="text"
              name="currently_building"
              defaultValue={currentlyBuilding ?? ""}
              maxLength={160}
              placeholder="Real-time collaboration engine in Rust"
              className="w-full rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 block font-mono text-xl uppercase tracking-[0.16em] text-black/75 dark:text-white/75">
              &gt; Tech stack
            </span>
            <textarea
              name="tech_stack"
              rows={3}
              defaultValue={stack.join(", ")}
              placeholder="Next.js, Rust, AI, PostgreSQL"
              className="w-full resize-y rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
            />
            <span className="mt-2 block font-mono text-xl text-black/60 dark:text-white/60">
              Comma separated. Up to 12 technologies.
            </span>
          </label>

          {state?.error ? (
            <div
              role="alert"
              className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3 font-mono text-xl text-red-700 dark:text-red-700 dark:text-red-300"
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
