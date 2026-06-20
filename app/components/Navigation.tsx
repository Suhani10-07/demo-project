"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { storyMeta } from "@/data/storyData";

const navItems = [
  { label: "Story", href: "#story-meta" },
  { label: "Episodes", href: "#episodes" },
  { label: "Timeline", href: "#timeline" },
  { label: "Memories", href: "#memories" },
  { label: "Cinema", href: "#videos" },
  { label: "Letter", href: "#letter" },
];

export default function Navigation() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((n) => n.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[4000] flex items-center justify-between px-6 md:px-10 py-4"
        style={{}}
      >
        {/* Background */}
        <motion.div
          className="absolute inset-0 border-b border-white/0"
          style={{
            opacity: bgOpacity,
            background: "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.8) 100%)",
            backdropFilter: "blur(20px)",
            borderBottomColor: "rgba(255,255,255,0.06)",
          }}
        />

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="relative z-10 font-display text-white text-lg hover:text-[#D4AF37] transition-colors"
        >
          {storyMeta.title}
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 relative z-10">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`text-xs font-mono-ui tracking-widest uppercase transition-colors ${
                  isActive ? "text-white" : "text-[#A0A0A0] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="h-px bg-[#E50914] mt-1"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden relative z-10 text-white"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[3500] bg-black/98 flex flex-col items-center justify-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {navItems.map((item, i) => (
            <motion.button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="text-white font-display text-3xl hover:text-[#D4AF37] transition-colors"
            >
              {item.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </>
  );
}
