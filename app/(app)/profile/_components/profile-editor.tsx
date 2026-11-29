"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { updateProfile, type UpdateProfileState } from "@/app/actions/profile";
import { BottomSheet } from "@/src/components/bottom-sheet";
import { triggerHaptic } from "@/src/lib/utils";

const initialState: UpdateProfileState = {};

function SaveConfigButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      onClick={triggerHaptic}
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 rounded-none bg-black dark:bg-white px-4 py-3 text-xl font-semibold text-white dark:text-black transition-colors hover:bg-black dark:hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span>Saving...</span>
        </>
      ) : (
        "Save changes"
      )}
    </button>
  );
}

export function ProfileEditor({
  initialDisplayName,
  initialBio,
  initialLocation,
  initialOpenToWork,
}: {
  initialDisplayName: string;
  initialBio: string;
  initialLocation: string;
  initialOpenToWork: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [state, formAction] = useActionState(updateProfile, initialState);
  const [ackSuccess, setAckSuccess] = useState<number | null>(null);

  // Render-time state adjustment closes the sheet after a successful save.
  if (
    state?.success != null &&
    state.success !== ackSuccess
  ) {
    setAckSuccess(state.success);
    setIsOpen(false);
  }

  return (
    <div className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-black dark:text-white">Edit profile</p>
          <p className="mt-1 text-xl leading-relaxed text-black/60 dark:text-white/60">
            Update the name, location, and about text on your profile.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            triggerHaptic();
            setIsOpen(true);
          }}
          className="rounded-none border-2 border-black dark:border-white bg-white dark:bg-black px-3.5 py-1.5 text-xl font-medium text-black dark:text-white transition-colors hover:bg-white dark:hover:bg-black"
        >
          Edit details
        </button>
      </div>

      <BottomSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Edit profile"
      >
        <form action={formAction} className="space-y-4 p-4">
          <label className="block">
            <span className="mb-1.5 block text-xl font-medium text-black/90 dark:text-white/90">
              Name
            </span>
            <input
              type="text"
              name="display_name"
              required
              defaultValue={initialDisplayName}
              maxLength={64}
              className="w-full rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-2.5 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xl font-medium text-black/90 dark:text-white/90">
              Location
            </span>
            <input
              type="text"
              name="location"
              defaultValue={initialLocation}
              maxLength={120}
              className="w-full rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-2.5 text-xl text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
              placeholder="San Francisco, CA"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xl font-medium text-black/90 dark:text-white/90">
              About
            </span>
            <textarea
              name="bio"
              rows={4}
              defaultValue={initialBio}
              maxLength={280}
              className="w-full resize-y rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-2.5 text-xl leading-relaxed text-black dark:text-white outline-none transition-colors placeholder:text-black/60 dark:placeholder:text-white/60 focus:border-black dark:focus:border-white"
              placeholder="A short introduction..."
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-3">
            <span>
              <span className="block text-xl font-medium text-black dark:text-white">
                Show &ldquo;Open to Work&rdquo; badge
              </span>
              <span className="mt-0.5 block text-xl text-black/60 dark:text-white/60">
                Appears beside your name on your profile and in the feed.
              </span>
            </span>
            <input
              type="checkbox"
              name="open_to_work"
              defaultChecked={initialOpenToWork}
              className="h-4 w-4 flex-shrink-0 rounded border-black dark:border-white bg-white dark:bg-black accent-black dark:accent-white"
            />
          </label>

          {state?.error ? (
            <p
              role="alert"
              className="rounded-none border-2 border-red-700 dark:border-red-300 bg-red-100 dark:bg-red-950 px-3 py-2 text-xl text-red-700 dark:text-red-300"
            >
              {state.error}
            </p>
          ) : null}

          {state?.success ? (
            <p role="status" className="rounded-none border-2 border-black/50 dark:border-white/50 bg-black/10 dark:bg-white/10 px-3 py-2 text-xl text-black dark:text-white">
              Profile updated.
            </p>
          ) : null}

          <SaveConfigButton />
        </form>
      </BottomSheet>
    </div>
  );
}
