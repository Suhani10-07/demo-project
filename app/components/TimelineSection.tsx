"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { timeline } from "@/data/storyData";

function TimelineItem({ item, index }: { item: typeof timeline[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className={`relative flex items-center gap-8 ${isLeft ? "flex-row" : "flex-row-reverse"} mb-16`}>
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40, filter: "blur(6px)" }}
        animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 max-w-md"
      >
        <div className={`glass-dark border border-white/8 rounded-sm p-6 hover:border-white/16 transition-colors ${isLeft ? "text-right" : "text-left"}`}>
          {/* Date */}
          <span className="text-[#D4AF37] text-xs font-mono-ui tracking-widest uppercase block mb-2">
            {item.date}
          </span>
          {/* Title */}
          <h3 className="font-display text-xl text-white mb-3">{item.title}</h3>
          {/* Description */}
          <p className="text-[#A0A0A0] text-sm font-body leading-relaxed">{item.description}</p>

          {/* Image if provided */}
          {item.image && (
            // ✏️ Replace images via timeline data in storyData.ts
            <div className="mt-4 overflow-hidden rounded-sm">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-32 object-cover opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Center node */}
      <div className="relative flex-shrink-0 z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-4 h-4 rounded-full bg-[#E50914] border-2 border-black relative"
          style={{ boxShadow: "0 0 20px rgba(229,9,20,0.6), 0 0 40px rgba(229,9,20,0.3)" }}
        >
          {/* Ping effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-[#E50914]"
            animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
        </motion.div>
      </div>

      {/* Spacer for other side */}
      <div className="flex-1 max-w-md" />
    </div>
  );
}

export default function TimelineSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="timeline" className="relative py-24 px-6 bg-black overflow-hidden">
      {/* Background ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(212,175,55,0.03) 0%, transparent 70%)" }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui mb-4">How We Got Here</p>
          <h2 className="font-display text-5xl md:text-6xl text-white font-normal">The Timeline</h2>
          <div className="w-16 h-px bg-gradient-to-r from-[#E50914] to-[#D4AF37] mx-auto mt-6" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.12) 10%, rgba(255,255,255,0.12) 90%, transparent 100%)" }}
          />

          {timeline.map((item, index) => (
            <TimelineItem key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>

      {/* Mobile: stack timeline vertically */}
      <style jsx>{`
        @media (max-width: 640px) {
          .flex-row, .flex-row-reverse {
            flex-direction: column !important;
            text-align: left !important;
          }
        }
      `}</style>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </section>
  );
}
