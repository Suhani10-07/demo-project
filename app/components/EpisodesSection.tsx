"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import { useInView } from "framer-motion";
import { Play, Clock, Calendar, Heart } from "lucide-react";
import { episodes } from "@/data/storyData";
import EpisodeViewer from "./EpisodeViewer";

export default function EpisodesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedEpisode, setSelectedEpisode] = useState<typeof episodes[0] | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <>
      <section id="episodes" ref={ref} className="relative py-20 bg-black">
        <div className="px-6 md:px-10 max-w-7xl mx-auto">

          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui mb-3">All Episodes</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-normal">Chapters</h2>
          </motion.div>

          {/* Episode grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {episodes.map((ep, i) => (
              <motion.div
                key={ep.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group relative cursor-pointer"
                onMouseEnter={() => setHoveredId(ep.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedEpisode(ep)}
              >
                {/* Card */}
                <div className="relative overflow-hidden rounded-sm bg-[#0d0d0d] border border-white/8 hover:border-white/20 transition-all duration-300">
                  {/* Cover image / placeholder */}
                  <div className="relative aspect-video overflow-hidden">
                    {ep.cover ? (
                      // ✏️ Replace cover images via storyData.ts
                      <img
                        src={ep.cover}
                        alt={ep.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, hsl(${(i * 37) % 360}, 30%, 8%) 0%, hsl(${(i * 37 + 40) % 360}, 20%, 5%) 100%)`
                        }}
                      >
                        <span className="font-display text-5xl text-white/8 select-none">{ep.number}</span>
                      </div>
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                    {/* Episode number badge */}
                    <div className="absolute top-3 left-3">
                      <span className="text-[#D4AF37] text-xs font-mono-ui tracking-widest">{ep.number}</span>
                    </div>

                    {/* Duration badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 text-[#A0A0A0] text-xs font-mono-ui">
                      <Clock className="w-3 h-3" />
                      {ep.duration}
                    </div>

                    {/* Play button on hover */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredId === ep.id ? 1 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center glow-red">
                        <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Card body */}
                  <div className="p-4">
                    <h3 className="font-display text-base text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                      {ep.title}
                    </h3>
                    <p className="text-[#A0A0A0] text-xs font-body mt-1.5 line-clamp-2 leading-relaxed">
                      {ep.description}
                    </p>
                    <div className="flex items-center gap-1 mt-3 text-[#A0A0A0]/60 text-xs font-mono-ui">
                      <Calendar className="w-3 h-3" />
                      {ep.date}
                    </div>
                  </div>
                </div>

                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 rounded-sm pointer-events-none"
                  animate={{
                    boxShadow: hoveredId === ep.id
                      ? "0 0 30px rgba(229,9,20,0.15), 0 0 60px rgba(229,9,20,0.05)"
                      : "0 0 0px transparent",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </section>

      {/* Episode Viewer Modal */}
      <AnimatePresence>
        {selectedEpisode && (
          <EpisodeViewer
            episode={selectedEpisode}
            onClose={() => setSelectedEpisode(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
