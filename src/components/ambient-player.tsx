"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";

const tracks = [
  { src: "/audio/track1.m4a", label: "Celtic Hearth" },
  { src: "/audio/track2.m4a", label: "Forest Take II" },
  { src: "/audio/track3.m4a", label: "Fantasy Ambient" },
] as const;

export function AmbientPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const shouldPlayRef = useRef(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    if (shouldPlayRef.current) {
      void audio.play().catch(() => {
        shouldPlayRef.current = false;
        setIsPlaying(false);
      });
    }
  }, [trackIndex]);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      shouldPlayRef.current = false;
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      shouldPlayRef.current = true;
      setIsPlaying(true);
    } catch {
      shouldPlayRef.current = false;
      setIsPlaying(false);
    }
  }

  function changeTrack(event: ChangeEvent<HTMLSelectElement>) {
    setTrackIndex(Number(event.target.value));
  }

  return (
    <div className="fixed bottom-20 right-4 z-[60] flex items-center gap-2 rounded-3xl border border-white/20 bg-white/10 px-2 py-2 font-retro text-gold shadow-2xl backdrop-blur-xl dark:bg-black/30 md:bottom-6 md:right-6">
      <audio
        ref={audioRef}
        src={tracks[trackIndex].src}
        loop
        muted={isMuted}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <Music2 size={16} className="hidden flex-shrink-0 md:block" />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
        title={isPlaying ? "Pause ambient music" : "Play ambient music"}
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-gold/70 text-gold transition-colors hover:bg-gold hover:text-[#2c1e12]"
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button
        type="button"
        onClick={() => setIsMuted((muted) => !muted)}
        aria-label={isMuted ? "Unmute ambient music" : "Mute ambient music"}
        title={isMuted ? "Unmute ambient music" : "Mute ambient music"}
        className="p-2 rounded-full backdrop-blur-md bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300 text-[#f4ecd8] dark:text-[#c5a059]"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <select
        value={trackIndex}
        onChange={changeTrack}
        aria-label="Ambient track"
        className="max-w-[132px] rounded-xl border border-white/20 bg-white/10 px-1 py-1 font-retro text-xs text-gold outline-none dark:bg-black/30"
      >
        {tracks.map((track, index) => (
          <option key={track.src} value={index}>
            {track.label}
          </option>
        ))}
      </select>
    </div>
  );
}
