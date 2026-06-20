"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

type MediaItem = {
  type: "photo" | "video" | "quote" | "text";
  src?: string;
  content?: string;
  caption?: string;
};

type Episode = {
  id: number;
  number: string;
  title: string;
  description: string;
  duration: string;
  cover: string;
  date: string;
  media: MediaItem[];
};

export default function EpisodeViewer({
  episode,
  onClose,
}: {
  episode: Episode;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [direction, setDirection] = useState(1);

  const current = episode.media[currentIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex]);

  useEffect(() => {
    if (!isAutoplay) return;
    const timer = setInterval(() => goNext(), 4000);
    return () => clearInterval(timer);
  }, [isAutoplay, currentIndex]);

  const goNext = () => {
    setDirection(1);
    setCurrentIndex((i) => (i + 1) % episode.media.length);
  };
  const goPrev = () => {
    setDirection(-1);
    setCurrentIndex((i) => (i - 1 + episode.media.length) % episode.media.length);
  };

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 60, filter: "blur(8px)" }),
    center: { opacity: 1, x: 0, filter: "blur(0px)" },
    exit: (dir: number) => ({ opacity: 0, x: -dir * 60, filter: "blur(8px)" }),
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9000] bg-black flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/8 glass-dark flex-shrink-0">
        <div>
          <span className="text-[#D4AF37] text-xs font-mono-ui tracking-widest">{episode.number}</span>
          <h3 className="text-white font-display text-lg mt-0.5">{episode.title}</h3>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsAutoplay(!isAutoplay)}
            className={`flex items-center gap-2 text-xs font-mono-ui tracking-widest uppercase px-4 py-2 rounded-sm border transition-all ${
              isAutoplay
                ? "border-[#E50914] text-[#E50914] bg-[#E50914]/10"
                : "border-white/20 text-[#A0A0A0] hover:border-white/40 hover:text-white"
            }`}
          >
            {isAutoplay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isAutoplay ? "Pause" : "Autoplay"}
          </button>
          <button
            onClick={onClose}
            className="text-[#A0A0A0] hover:text-white transition-colors p-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main media area */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden px-4">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-3xl mx-auto"
          >
            {current?.type === "quote" && (
              <div className="text-center py-16 px-8">
                <div className="text-[#D4AF37] text-6xl font-display opacity-30 leading-none mb-6">"</div>
                <p className="font-display text-3xl md:text-4xl text-white leading-relaxed italic font-normal">
                  {current.content}
                </p>
                {current.caption && (
                  <p className="mt-8 text-[#A0A0A0] text-sm font-mono-ui tracking-widest">{current.caption}</p>
                )}
              </div>
            )}

            {current?.type === "text" && (
              <div className="text-center py-16 px-8 max-w-2xl mx-auto">
                <div className="w-10 h-0.5 bg-[#E50914] mx-auto mb-8" />
                <p className="font-body text-xl md:text-2xl text-[#D0D0D0] leading-relaxed">
                  {current.content}
                </p>
              </div>
            )}

            {current?.type === "photo" && current.src && (
              <div className="relative">
                {/* ✏️ Photo display — replace src in storyData.ts */}
                <img
                  src={current.src}
                  alt={current.caption || "Memory"}
                  className="w-full max-h-[60vh] object-contain rounded-sm"
                />
                {current.caption && (
                  <p className="text-center text-[#A0A0A0] text-sm font-mono-ui mt-4 tracking-wider">{current.caption}</p>
                )}
              </div>
            )}

            {current?.type === "video" && current.src && (
              <div className="relative">
                {/* ✏️ Video display — replace src in storyData.ts */}
                <video
                  src={current.src}
                  controls
                  className="w-full max-h-[60vh] object-contain rounded-sm"
                  autoPlay
                />
                {current.caption && (
                  <p className="text-center text-[#A0A0A0] text-sm font-mono-ui mt-4 tracking-wider">{current.caption}</p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Nav arrows */}
        {episode.media.length > 1 && (
          <>
            <button
              onClick={goPrev}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-3 glass rounded-sm text-white/60 hover:text-white hover:glass-dark transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-3 glass rounded-sm text-white/60 hover:text-white hover:glass-dark transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Progress dots */}
      {episode.media.length > 1 && (
        <div className="flex items-center justify-center gap-2 py-6 flex-shrink-0">
          {episode.media.map((_, i) => (
            <button
              key={i}
              onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
              className={`rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? "w-6 h-1.5 bg-[#E50914]"
                  : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      )}

      {/* Ambient glow from episode color */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(229,9,20,0.04) 0%, transparent 70%)" }}
      />
    </motion.div>
  );
}
