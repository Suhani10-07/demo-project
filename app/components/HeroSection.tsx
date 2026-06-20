"use client";
import { motion } from "framer-motion";
import { Play, ChevronDown } from "lucide-react";
import { storyMeta } from "@/data/storyData";

export default function HeroSection() {
  const scrollToContent = () => {
    document.getElementById("story-meta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background video */}
      {storyMeta.heroVideo ? (
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          src={storyMeta.heroVideo}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : storyMeta.heroImage ? (
        // ✏️ When no video is set, this uses the hero image
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${storyMeta.heroImage})` }}
        />
      ) : (
        // Placeholder: cinematic gradient
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0d0005] via-black to-[#0a0a14]" />
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(229,9,20,0.06) 0%, transparent 70%)",
          }} />
          {/* Ambient stars */}
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 1,
                height: Math.random() * 2 + 1,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{ opacity: [0.1, 0.7, 0.1] }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
            />
          ))}
        </div>
      )}

      {/* Cinematic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

      {/* Scan lines */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.1) 3px, rgba(0,0,0,0.1) 4px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="h-px w-12 bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui">
            Original Story
          </span>
          <div className="h-px w-12 bg-[#D4AF37]" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="font-display text-[clamp(4rem,14vw,11rem)] font-normal leading-none tracking-tight text-white text-glow-white"
          initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {storyMeta.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 text-[#A0A0A0] text-lg md:text-xl tracking-wide max-w-xl mx-auto font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {storyMeta.subtitle}
        </motion.p>

        {/* Meta pills */}
        <motion.div
          className="flex items-center justify-center gap-3 mt-6 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <span className="text-[#D4AF37] text-xs font-mono-ui tracking-widest">{storyMeta.year}</span>
          <span className="text-white/20">•</span>
          <span className="text-[#A0A0A0] text-xs font-mono-ui">{storyMeta.runtime}</span>
          <span className="text-white/20">•</span>
          {storyMeta.genres.slice(0, 2).map((g) => (
            <span key={g} className="text-[#A0A0A0] text-xs font-mono-ui">{g}</span>
          ))}
        </motion.div>

        {/* Play button */}
        <motion.div
          className="mt-10 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <button
            onClick={() => document.getElementById("episodes")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-sm font-mono-ui text-sm tracking-widest uppercase hover:bg-[#E50914] hover:text-white transition-all duration-300 glow-red"
          >
            <Play className="w-4 h-4 fill-current" />
            Begin
          </button>
          <button
            onClick={() => document.getElementById("story-meta")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center gap-3 glass px-8 py-4 rounded-sm text-white/80 font-mono-ui text-sm tracking-widest uppercase hover:text-white hover:border-white/20 transition-all duration-300"
          >
            More Info
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToContent}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs tracking-[0.3em] uppercase font-mono-ui">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>

      {/* Bottom vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
