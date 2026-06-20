"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Music, ChevronUp, ChevronDown } from "lucide-react";
import { musicConfig } from "@/data/storyData";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [audioError, setAudioError] = useState("");
  const hasMusic = !!musicConfig.src;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
    };
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onPlay = () => {
      setAudioError("");
      setIsPlaying(true);
    };
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      setIsPlaying(false);
      setAudioError("Audio could not be loaded");
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    audio.volume = volume;

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, [volume]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !hasMusic) return;
    try {
      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch {
      setIsPlaying(false);
      setAudioError("Tap play again to start music");
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (audioRef.current) {
      audioRef.current.volume = v;
      if (audioRef.current.muted && v > 0) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const p = Number(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = p * audioRef.current.duration;
    }
    setProgress(p);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <>
      {/* Hidden audio element */}
      {/* ✏️ Place your music file in /public/media/music/ and update musicConfig.src in storyData.ts */}
      {hasMusic && <audio ref={audioRef} src={musicConfig.src} loop preload="metadata" />}

      {/* Floating player */}
      <motion.div
        className="fixed bottom-6 right-6 z-[5000]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
      >
        <div className={`glass-dark border border-white/10 rounded-sm overflow-hidden transition-all duration-300 ${isExpanded ? "w-64" : "w-auto"}`}
          style={{ boxShadow: isPlaying ? "0 0 30px rgba(229,9,20,0.15)" : "none" }}
        >
          {/* Expanded panel */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-4 pt-4 pb-2">
                  {/* Song info */}
                  <div className="mb-3">
                    <p className="text-white text-sm font-display truncate">{musicConfig.title}</p>
                    <p className="text-[#A0A0A0] text-xs font-mono-ui mt-0.5 truncate">{musicConfig.artist}</p>
                    {audioError && (
                      <p className="text-[#E50914] text-xs font-mono-ui mt-2">{audioError}</p>
                    )}
                  </div>

                  {/* Progress */}
                  <div className="mb-3">
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.001}
                      value={progress}
                      onChange={handleSeek}
                      className="w-full h-0.5 appearance-none bg-white/20 rounded-full cursor-pointer"
                      style={{ accentColor: "#E50914" }}
                    />
                    <div className="flex justify-between text-[#A0A0A0] text-xs font-mono-ui mt-1">
                      <span>{formatTime((progress * duration) || 0)}</span>
                      <span>{formatTime(duration || 0)}</span>
                    </div>
                  </div>

                  {/* Volume */}
                  <div className="flex items-center gap-2">
                    <button onClick={toggleMute} className="text-[#A0A0A0] hover:text-white transition-colors">
                      {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={isMuted ? 0 : volume}
                      onChange={handleVolume}
                      className="flex-1 h-0.5 appearance-none bg-white/20 rounded-full cursor-pointer"
                      style={{ accentColor: "#D4AF37" }}
                    />
                  </div>
                </div>
                <div className="h-px bg-white/8 mx-4" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main controls row */}
          <div className="flex items-center gap-3 px-4 py-3">
            {/* Music note with playing animation */}
            <motion.div
              animate={isPlaying ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Music className={`w-4 h-4 ${isPlaying ? "text-[#E50914]" : "text-[#A0A0A0]"}`} />
            </motion.div>

            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                hasMusic
                  ? "bg-white hover:bg-[#E50914] text-black hover:text-white"
                  : "bg-white/20 text-white/40 cursor-not-allowed"
              }`}
              type="button"
              title={hasMusic ? undefined : "Add music to musicConfig.src in storyData.ts"}
            >
              {isPlaying
                ? <Pause className="w-3 h-3 fill-current" />
                : <Play className="w-3 h-3 fill-current ml-0.5" />
              }
            </button>

            {/* Title (when not expanded) */}
            {!isExpanded && (
              <span className="text-[#A0A0A0] text-xs font-mono-ui truncate max-w-24">
                {hasMusic ? musicConfig.title : "No music"}
              </span>
            )}

            {/* Expand toggle */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[#A0A0A0] hover:text-white transition-colors ml-auto"
              type="button"
            >
              {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
