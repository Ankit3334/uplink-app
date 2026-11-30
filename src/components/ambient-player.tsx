"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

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
  const [volume, setVolume] = useState(0.5);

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

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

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

  function changeVolume(event: ChangeEvent<HTMLInputElement>) {
    const val = Number(event.target.value);
    setVolume(val);
    if (audioRef.current) audioRef.current.volume = val;
  }

  function handleTrackEnd() {
    setTrackIndex((index) => (index + 1) % tracks.length);
  }

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center gap-4 rounded-full border border-white/10 bg-white/5 p-2 pl-5 shadow-2xl backdrop-blur-2xl transition-all duration-500 ease-out hover:bg-white/10 hover:shadow-[0_0_30px_rgba(197,160,89,0.18)] dark:bg-black/20 dark:hover:bg-black/30">
      <audio
        ref={audioRef}
        src={tracks[trackIndex].src}
        preload="none"
        muted={isMuted}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleTrackEnd}
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
        title={isPlaying ? "Pause ambient music" : "Play ambient music"}
        className="p-2 rounded-full hover:bg-white/10 transition-colors text-[#f4ecd8]"
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button
        type="button"
        onClick={() => setIsMuted((muted) => !muted)}
        aria-label={isMuted ? "Unmute ambient music" : "Mute ambient music"}
        title={isMuted ? "Unmute ambient music" : "Mute ambient music"}
        className="p-2 rounded-full hover:bg-white/10 transition-colors text-[#f4ecd8]"
      >
        {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={changeVolume}
        aria-label="Ambient volume"
        title="Ambient volume"
      />
    </div>
  );
}
