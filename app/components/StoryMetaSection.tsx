"use client";
import { motion, Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { storyMeta } from "@/data/storyData";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: "easeOut" },
  }),
};

export default function StoryMetaSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story-meta" ref={ref} className="relative py-24 px-6 bg-black">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — big title */}
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui mb-4"
            >
              The Story
            </motion.p>
            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="font-display text-5xl md:text-6xl font-normal leading-tight text-white cinematic-underline"
            >
              {storyMeta.title}
            </motion.h2>

            {/* Genre tags */}
            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex flex-wrap gap-2 mt-10"
            >
              {storyMeta.genres.map((g) => (
                <span
                  key={g}
                  className="glass px-3 py-1 text-xs text-[#A0A0A0] font-mono-ui tracking-widest uppercase rounded-sm border border-white/10"
                >
                  {g}
                </span>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex gap-8 mt-10"
            >
              {[
                { label: "Since", value: storyMeta.year },
                { label: "Together", value: storyMeta.runtime },
                { label: "Chapters", value: "10" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-display text-white font-normal">{stat.value}</div>
                  <div className="text-xs text-[#A0A0A0] font-mono-ui tracking-widest uppercase mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — description */}
          <div>
            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass-dark rounded-sm p-8 border border-white/8"
            >
              {/* Decorative red bar */}
              <div className="w-10 h-0.5 bg-[#E50914] mb-6" />
              <p className="text-[#D0D0D0] text-lg leading-relaxed font-body italic">
                "{storyMeta.description}"
              </p>

              {/* Bottom metadata */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                {[
                  { label: "Genre", value: storyMeta.genres[0] },
                  { label: "Started", value: storyMeta.year },
                  { label: "Duration", value: storyMeta.runtime },
                  { label: "Rating", value: "∞ / 10" },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-xs text-[#A0A0A0] font-mono-ui tracking-widest uppercase block">{item.label}</span>
                    <span className="text-sm text-white font-body mt-1 block">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </section>
  );
}
