"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import StoryMetaSection from "./components/StoryMetaSection";
import EpisodesSection from "./components/EpisodesSection";
import TimelineSection from "./components/TimelineSection";
import MemoryWallSection from "./components/MemoryWallSection";
import VideoCinemaSection from "./components/VideoCinemaSection";
import LoveLetterSection from "./components/LoveLetterSection";
import FinaleSection from "./components/FinaleSection";
import MusicPlayer from "./components/MusicPlayer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <main className="relative bg-black min-h-screen noise">
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <Navigation />
          <HeroSection />
          <StoryMetaSection />
          <EpisodesSection />
          <TimelineSection />
          <MemoryWallSection />
          <VideoCinemaSection />
          <LoveLetterSection />
          <FinaleSection />
          <MusicPlayer />
        </>
      )}
    </main>
  );
}
