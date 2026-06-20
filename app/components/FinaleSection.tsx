"use client";
import { motion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { finaleContent } from "@/data/storyData";

function Particle({ delay, x, y }: { delay: number; x: number; y: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: Math.random() * 3 + 1,
        height: Math.random() * 3 + 1,
        background: Math.random() > 0.5 ? "#D4AF37" : "#E50914",
      }}
      initial={{ opacity: 0, y: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.8, 0],
        y: [-20, -80 - Math.random() * 60],
        scale: [0, 1, 0],
        x: [0, (Math.random() - 0.5) * 40],
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay: delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 4,
        ease: "easeOut",
      }}
    />
  );
}

function FloatingLight({ delay, x }: { delay: number; x: number }) {
  return (
    <motion.div
      className="absolute rounded-full blur-xl"
      style={{
        left: `${x}%`,
        bottom: "0%",
        width: 60 + Math.random() * 80,
        height: 60 + Math.random() * 80,
        background: Math.random() > 0.5
          ? "rgba(212,175,55,0.15)"
          : "rgba(229,9,20,0.1)",
      }}
      animate={{
        y: [0, -200 - Math.random() * 200],
        opacity: [0, 0.6, 0],
        scale: [0.5, 1.2, 0.3],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        delay: delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 3,
        ease: "easeOut",
      }}
    />
  );
}

export default function FinaleSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [particles] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      delay: Math.random() * 5,
      x: Math.random() * 100,
      y: 40 + Math.random() * 50,
    }))
  );
  const [lights] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      delay: i * 0.8,
      x: 10 + Math.random() * 80,
    }))
  );

  return (
    <section id="finale" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black py-24 px-6">
      {/* Deep background gradient */}
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 80%, rgba(229,9,20,0.08) 0%, rgba(212,175,55,0.04) 40%, transparent 70%)" }}
      />

      {/* Stars */}
      {Array.from({ length: 80 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() * 2 + 0.5,
            height: Math.random() * 2 + 0.5,
            top: `${Math.random() * 70}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Particles */}
      {particles.map((p) => (
        <Particle key={p.id} delay={p.delay} x={p.x} y={p.y} />
      ))}

      {/* Floating lights */}
      {lights.map((l) => (
        <FloatingLight key={l.id} delay={l.delay} x={l.x} />
      ))}

      {/* Scan lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.015) 3px, rgba(255,255,255,0.015) 4px)",
        }}
      />

      {/* Center content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Glowing orb */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 rounded-full"
          style={{ width: 400, height: 400, filter: "blur(80px)" }}
          animate={{
            background: [
              "radial-gradient(circle, rgba(229,9,20,0.15) 0%, transparent 70%)",
              "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
              "radial-gradient(circle, rgba(229,9,20,0.15) 0%, transparent 70%)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui">Chapter ∞</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </motion.div>

        {/* Main title */}
        <motion.h2
          initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight"
          style={{ textShadow: "0 0 80px rgba(255,255,255,0.3), 0 0 120px rgba(212,175,55,0.2)" }}
        >
          {/* ✏️ Replace in storyData.ts finaleContent */}
          {finaleContent.title}
        </motion.h2>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-8 text-[#A0A0A0] text-lg md:text-xl font-body leading-relaxed max-w-xl mx-auto"
        >
          {finaleContent.message}
        </motion.p>

        {/* Closing note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12"
        >
          <div className="w-px h-12 bg-gradient-to-b from-[#D4AF37]/60 to-transparent mx-auto mb-6" />
          <p className="font-display text-2xl md:text-3xl text-gradient-gold italic">
            {finaleContent.closingNote}
          </p>
        </motion.div>

        {/* Final glow pulse */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2 }}
          className="mt-16"
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-[#E50914] mx-auto"
            animate={{
              boxShadow: [
                "0 0 10px rgba(229,9,20,0.6), 0 0 20px rgba(229,9,20,0.3)",
                "0 0 30px rgba(229,9,20,0.8), 0 0 60px rgba(229,9,20,0.4), 0 0 100px rgba(212,175,55,0.2)",
                "0 0 10px rgba(229,9,20,0.6), 0 0 20px rgba(229,9,20,0.3)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      {/* Bottom fade out */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
