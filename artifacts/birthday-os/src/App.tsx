import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCursorParticles } from "@/hooks/useCursorParticles";
import { AdminProvider } from "@/contexts/AdminContext";

import LoadingScreen from "@/pages/LoadingScreen";
import BootScreen from "@/pages/BootScreen";
import AdminPanel from "@/pages/AdminPanel";

import { Navbar } from "@/components/Navbar";
import DashboardHome from "@/pages/DashboardHome";
import GalleryApp from "@/pages/GalleryApp";
import LetterApp from "@/pages/LetterApp";
import MusicApp from "@/pages/MusicApp";
import MemoriesApp from "@/pages/MemoriesApp";
import SkyApp from "@/pages/SkyApp";
import GiftsApp from "@/pages/GiftsApp";
import BirthdayCakeApp from "@/pages/BirthdayCakeApp";
import VoiceApp from "@/pages/VoiceApp";
import FinalScene from "@/pages/FinalScene";

type BootState = "loading" | "boot" | "unlocked";
type SectionState =
  | "home" | "gallery" | "letter" | "music" | "memories"
  | "sky" | "gifts" | "cake" | "voice" | "finale";

function AppInner() {
  const [bootState, setBootState] = useState<BootState>("loading");
  const [currentSection, setCurrentSection] = useState<SectionState>("home");
  const [muted, setMuted] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);

  useCursorParticles();

  const handleNavigate = (section: string) => setCurrentSection(section as SectionState);
  const triggerFinale = () => setCurrentSection("finale");

  return (
    <div className="min-h-screen w-full font-sans">
      <AnimatePresence mode="wait">
        {bootState === "loading" && (
          <LoadingScreen key="loading" onComplete={() => setBootState("boot")} />
        )}
        {bootState === "boot" && (
          <BootScreen key="boot" onComplete={() => setBootState("unlocked")} />
        )}
      </AnimatePresence>

      {bootState === "unlocked" && (
        /* Full-viewport flex column — content scrolls inside, navbar stays at bottom.
           Avoids position:fixed issues on mobile (backdrop-filter / transform ancestors). */
        <div className="fixed inset-0 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto overscroll-contain">
            <div className="pt-4 pb-6 px-3 sm:px-6 max-w-7xl mx-auto w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSection}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="w-full"
                >
                  {currentSection === "home"     && <DashboardHome onNavigate={handleNavigate} />}
                  {currentSection === "gallery"  && <GalleryApp />}
                  {currentSection === "letter"   && <LetterApp />}
                  {currentSection === "music"    && <MusicApp />}
                  {currentSection === "memories" && <MemoriesApp />}
                  {currentSection === "sky"      && <SkyApp />}
                  {currentSection === "gifts"    && <GiftsApp />}
                  {currentSection === "cake"     && <BirthdayCakeApp onFinale={triggerFinale} />}
                  {currentSection === "voice"    && <VoiceApp />}
                  {currentSection === "finale"   && <FinalScene />}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>

          {/* Navbar is a plain flex sibling — never scrolls, always visible */}
          <Navbar
            currentSection={currentSection}
            onNavigate={handleNavigate}
            muted={muted}
            onToggleMute={() => setMuted(!muted)}
            onOpenAdmin={() => setShowAdmin(true)}
          />

          <AnimatePresence>
            {showAdmin && <AdminPanel key="admin" onClose={() => setShowAdmin(false)} />}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <AppInner />
    </AdminProvider>
  );
}
