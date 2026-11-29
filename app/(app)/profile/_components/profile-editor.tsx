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
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-xl font-semibold text-parchment transition-colors hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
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
    <div className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-ink">Edit profile</p>
          <p className="mt-1 text-xl leading-relaxed text-ink/60">
            Update the name, location, and about text on your profile.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            triggerHaptic();
            setIsOpen(true);
          }}
          className="rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3.5 py-1.5 text-xl font-medium text-ink transition-colors hover:bg-parchment"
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
            <span className="mb-1.5 block text-xl font-medium text-ink/90">
              Name
            </span>
            <input
              type="text"
              name="display_name"
              required
              defaultValue={initialDisplayName}
              maxLength={64}
              className="w-full rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-2.5 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xl font-medium text-ink/90">
              Location
            </span>
            <input
              type="text"
              name="location"
              defaultValue={initialLocation}
              maxLength={120}
              className="w-full rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-2.5 text-xl text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
              placeholder="San Francisco, CA"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xl font-medium text-ink/90">
              About
            </span>
            <textarea
              name="bio"
              rows={4}
              defaultValue={initialBio}
              maxLength={280}
              className="w-full resize-y rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-2.5 text-xl leading-relaxed text-ink outline-none transition-colors placeholder:text-ink/60 focus:border-wood"
              placeholder="A short introduction..."
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-3">
            <span>
              <span className="block text-xl font-medium text-ink">
                Show &ldquo;Open to Work&rdquo; badge
              </span>
              <span className="mt-0.5 block text-xl text-ink/60">
                Appears beside your name on your profile and in the feed.
              </span>
            </span>
            <input
              type="checkbox"
              name="open_to_work"
              defaultChecked={initialOpenToWork}
              className="h-4 w-4 flex-shrink-0 rounded border-wood bg-parchment accent-gold"
            />
          </label>

          {state?.error ? (
            <p
              role="alert"
              className="rounded-xl border-2 border-red-700 bg-red-100 px-3 py-2 text-xl text-red-700"
            >
              {state.error}
            </p>
          ) : null}

          {state?.success ? (
            <p role="status" className="rounded-xl border-2 border-wood/50 bg-gold/10 px-3 py-2 text-xl text-ink">
              Profile updated.
            </p>
          ) : null}

          <SaveConfigButton />
        </form>
      </BottomSheet>
    </div>
  );
}
