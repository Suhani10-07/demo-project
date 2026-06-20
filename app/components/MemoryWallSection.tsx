"use client";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useRef } from "react";
import { X, Calendar, Heart } from "lucide-react";
import { memoryWall } from "@/data/storyData";

type MemoryItem = {
  id: number;
  title: string;
  caption: string;
  image: string;
  date: string;
};

function MemoryModal({ item, onClose }: { item: MemoryItem; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[8000] flex items-center justify-center p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
      <motion.div
        className="relative max-w-2xl w-full glass-dark border border-white/12 rounded-sm overflow-hidden"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        {item.image ? (
          // ✏️ Replace images in storyData.ts
          <img src={item.image} alt={item.title} className="w-full max-h-[60vh] object-cover" />
        ) : (
          <div className="w-full aspect-video memory-placeholder">
            <span className="text-white/20 font-display text-3xl">{item.title[0]}</span>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl text-white">{item.title}</h3>
              <p className="text-[#A0A0A0] font-body mt-2 text-sm leading-relaxed">{item.caption}</p>
              <div className="flex items-center gap-1.5 mt-3 text-[#D4AF37]/60 text-xs font-mono-ui">
                <Calendar className="w-3 h-3" />
                {item.date}
              </div>
            </div>
            <button onClick={onClose} className="text-[#A0A0A0] hover:text-white transition-colors flex-shrink-0 mt-1">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MemoryRow({ category, index }: { category: typeof memoryWall.categories[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [selectedItem, setSelectedItem] = useState<MemoryItem | null>(null);

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: index * 0.1 }}
        className="mb-10"
      >
        {/* Row label */}
        <h3 className="font-display text-lg text-white mb-4 px-6 md:px-10">{category.title}</h3>

        {/* Horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-10 pb-2">
          {category.items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 + index * 0.1 }}
              className="group flex-shrink-0 w-56 md:w-64 cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative overflow-hidden rounded-sm border border-white/8 hover:border-white/20 transition-all duration-300">
                {/* Image or placeholder */}
                <div className="aspect-square overflow-hidden">
                  {item.image ? (
                    // ✏️ Replace memory images in storyData.ts
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className="w-full h-full memory-placeholder group-hover:opacity-80 transition-opacity"
                      style={{
                        background: `linear-gradient(135deg, hsl(${(item.id * 29) % 360}, 20%, 10%) 0%, hsl(${(item.id * 29 + 60) % 360}, 15%, 6%) 100%)`
                      }}
                    >
                      <Heart className="w-8 h-8 text-white/10" />
                    </div>
                  )}
                </div>

                {/* Overlay info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <div>
                    <p className="text-white text-sm font-display">{item.title}</p>
                    <p className="text-[#A0A0A0] text-xs font-mono-ui mt-0.5">{item.date}</p>
                  </div>
                </div>
              </div>

              {/* Below-card info */}
              <div className="mt-2 px-1">
                <p className="text-white/80 text-sm font-display truncate">{item.title}</p>
                <p className="text-[#A0A0A0] text-xs font-body mt-0.5 line-clamp-1">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedItem && (
          <MemoryModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default function MemoryWallSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="memories" className="relative py-20 bg-black">
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="px-6 md:px-10 mb-10"
      >
        <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-mono-ui mb-3">Memory Wall</p>
        <h2 className="font-display text-4xl md:text-5xl text-white font-normal">All The Moments</h2>
      </motion.div>

      {/* Rows */}
      {memoryWall.categories.map((category, i) => (
        <MemoryRow key={category.id} category={category} index={i} />
      ))}

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </section>
  );
}
