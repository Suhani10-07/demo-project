"use client";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef } from "react";
import { Play, X, Film } from "lucide-react";
import { videos } from "@/data/storyData";

function VideoModal({ video, onClose }: { video: typeof videos[0]; onClose: () => void }) {
  const isEmbed = video.src?.includes("youtube") || video.src?.includes("vimeo");

  return (
    <motion.div
      className="fixed inset-0 z-[8000] flex items-center justify-center p-4 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" />
      <motion.div
        className="relative w-full max-w-4xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-[#A0A0A0] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video player */}
        <div className="aspect-video bg-black rounded-sm overflow-hidden border border-white/10">
          {video.src ? (
            isEmbed ? (
              // ✏️ YouTube/Vimeo embed — set src in storyData.ts
              <iframe
                src={video.src}
                className="w-full h-full"
                allowFullScreen
                allow="autoplay"
              />
            ) : (
              // ✏️ MP4 video — place in /public/media/videos/ and set src in storyData.ts
              <video
                src={video.src}
                controls
                autoPlay
                className="w-full h-full"
              />
            )
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-[#0a0a0a]">
              <Film className="w-12 h-12 text-white/20" />
              <p className="text-[#A0A0A0] text-sm font-mono-ui tracking-widest">
                Add video to /public/media/videos/
              </p>
              <p className="text-[#A0A0A0]/50 text-xs font-mono-ui">
                Then update src in storyData.ts
              </p>
            </div>
          )}
        </div>

        {/* Title */}
        <div className="mt-4">
          <h3 className="font-display text-xl text-white">{video.title}</h3>
          <p className="text-[#A0A0A0] text-sm font-body mt-1">{video.description}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function VideoCinemaSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <>
      <section id="videos" ref={ref} className="relative py-20 bg-[#050505]">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 40% at 50% 100%, rgba(229,9,20,0.04) 0%, transparent 70%)" }}
        />

        <div className="px-6 md:px-10 max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-10"
          >
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui mb-3">Cinema</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-normal">Videos</h2>
          </motion.div>

          {/* Video grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative cursor-pointer"
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedVideo(video)}
              >
                {/* Poster */}
                <div className="relative aspect-video overflow-hidden rounded-sm border border-white/8 hover:border-white/20 transition-colors">
                  {video.thumbnail ? (
                    // ✏️ Replace thumbnail images in storyData.ts
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, hsl(${(video.id * 60) % 360}, 25%, 8%) 0%, #060606 100%)`
                      }}
                    >
                      <Film className="w-10 h-10 text-white/10" />
                    </div>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Play overlay */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center bg-black/40"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === video.id ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-white/80 flex items-center justify-center glow-red">
                      <Play className="w-6 h-6 text-white fill-white ml-1" />
                    </div>
                  </motion.div>

                  {/* Year badge */}
                  <div className="absolute top-3 right-3">
                    <span className="text-[#D4AF37] text-xs font-mono-ui tracking-widest">{video.year}</span>
                  </div>

                  {/* Duration badge */}
                  <div className="absolute top-3 left-3">
                    <span className="glass text-white/70 text-xs font-mono-ui px-2 py-0.5 rounded-sm">{video.duration}</span>
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display text-lg text-white">{video.title}</h3>
                    <p className="text-[#A0A0A0] text-xs font-body mt-1 line-clamp-1">{video.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      </section>

      <AnimatePresence>
        {selectedVideo && (
          <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
