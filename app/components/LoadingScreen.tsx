"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { storyMeta } from "@/data/storyData";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"intro" | "title" | "fade">("intro");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("title"), 800);
    const t2 = setTimeout(() => setPhase("fade"), 3000);
    const t3 = setTimeout(() => onComplete(), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "fade" ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Ambient radial glow */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            style={{
              background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(229,9,20,0.08) 0%, transparent 70%)",
            }}
          />

          {/* Horizontal scan lines */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)",
            }}
          />

          {/* Center content */}
          <div className="relative text-center select-none">
            {/* Top rule */}
            <motion.div
              className="flex items-center gap-4 mb-8 justify-center"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={phase === "title" ? { opacity: 1, scaleX: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] font-mono-ui uppercase">A Personal Film</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </motion.div>

            {/* Main title */}
            <motion.h1
              className="font-display text-[clamp(3rem,12vw,9rem)] font-normal tracking-tight leading-none text-white"
              initial={{ opacity: 0, y: 40, filter: "blur(20px)" }}
              animate={phase === "title" ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
            >
              {storyMeta.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="mt-6 text-[#A0A0A0] text-sm tracking-[0.3em] uppercase font-mono-ui"
              initial={{ opacity: 0 }}
              animate={phase === "title" ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {storyMeta.subtitle}
            </motion.p>

            {/* Bottom loading bar */}
            <motion.div
              className="mt-12 mx-auto w-48 h-px bg-white/10 overflow-hidden rounded-full"
              initial={{ opacity: 0 }}
              animate={phase === "title" ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-[#E50914] to-[#D4AF37]"
                initial={{ width: "0%" }}
                animate={phase === "title" ? { width: "100%" } : {}}
                transition={{ duration: 1.8, ease: "easeInOut", delay: 0.9 }}
              />
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
