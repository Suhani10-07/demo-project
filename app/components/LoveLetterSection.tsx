"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { loveLetterContent } from "@/data/storyData";

export default function LoveLetterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" ref={ref} className="relative py-28 px-6 bg-black overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)" }}
      />

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui mb-4">Written For You</p>
          <h2 className="font-display text-5xl md:text-6xl text-white font-normal">{loveLetterContent.title}</h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#E50914] to-[#D4AF37] mx-auto mt-6" />
        </motion.div>

        {/* Letter envelope / card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="glass-dark border border-[#D4AF37]/20 rounded-sm overflow-hidden"
          style={{ boxShadow: "0 0 60px rgba(212,175,55,0.08)" }}
        >
          {/* Letter header decoration */}
          <div className="border-b border-[#D4AF37]/15 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#E50914]/60" />
              <div className="w-3 h-3 rounded-full bg-[#D4AF37]/40" />
              <div className="w-3 h-3 rounded-full bg-white/20" />
            </div>
            <span className="text-[#D4AF37]/60 text-xs font-mono-ui tracking-widest">PERSONAL · PRIVATE</span>
          </div>

          {/* Letter content */}
          <div className="px-8 md:px-12 py-10">
            {loveLetterContent.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.15 }}
                className="text-[#D0D0D0] font-body text-lg leading-[1.9] mb-6 last:mb-0"
              >
                {/* ✏️ Replace paragraphs in storyData.ts loveLetterContent */}
                {para}
              </motion.p>
            ))}

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-10 pt-8 border-t border-white/8"
            >
              <p className="text-[#D4AF37] font-display text-xl italic">
                {/* ✏️ Replace signature in storyData.ts loveLetterContent */}
                {loveLetterContent.signature}
              </p>
              <p className="text-[#A0A0A0] text-xs font-mono-ui tracking-widest mt-2">{loveLetterContent.from}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </section>
  );
}
