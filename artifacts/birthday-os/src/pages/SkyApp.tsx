import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "@/contexts/AdminContext";

export default function SkyApp() {
  const { content } = useAdmin();
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
  const [activeMessage, setActiveMessage] = useState<{ text: string; x: number; y: number; id: number } | null>(null);

  useEffect(() => {
    setStars(
      Array.from({ length: 160 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
      }))
    );
  }, []);

  const handleStarClick = (x: number, y: number) => {
    if (activeMessage) return;
    const msgs = content.skyMessages;
    const msg = msgs[Math.floor(Math.random() * msgs.length)];
    setActiveMessage({ text: msg, x, y, id: Date.now() });
    if (navigator.vibrate) navigator.vibrate(50);
    setTimeout(() => setActiveMessage(null), 2500);
  };

  return (
    <div className="w-full min-h-[calc(100vh-6rem)] bg-[#020205] rounded-3xl overflow-hidden relative shadow-2xl pb-16">
      <div className="absolute bottom-0 inset-x-0 h-[40vh] bg-gradient-to-t from-[#FFB6D9]/8 via-[#E8F4FF]/4 to-transparent blur-3xl pointer-events-none" />
      {/* Pink clouds + hot air balloons — top banner */}
      <motion.img
        src={`${import.meta.env.BASE_URL}deco/clouds-balloon.png`} alt=""
        className="absolute top-0 inset-x-0 w-full object-contain select-none pointer-events-none opacity-30"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 0.3, y: 0 }} transition={{ duration: 1 }}
      />
      {/* Pink moon */}
      <motion.img
        src={`${import.meta.env.BASE_URL}deco/moon-pink.png`} alt=""
        className="absolute top-6 right-6 w-20 h-20 object-contain select-none pointer-events-none opacity-60"
        animate={{ scale: [1, 1.04, 1], opacity: [0.55, 0.7, 0.55] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      />

      {/* Stars */}
      <div className="absolute inset-0">
        {stars.map(star => (
          <motion.div
            key={star.id}
            className="absolute bg-white rounded-full cursor-pointer"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              boxShadow: `0 0 ${star.size * 2}px rgba(255,255,255,0.8)`,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
            onClick={() => handleStarClick(star.x, star.y)}
          />
        ))}
      </div>

      {/* Shooting star */}
      <motion.div
        className="absolute w-28 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent rotate-[35deg]"
        animate={{ x: ["-100vw", "100vw"], y: ["-50vh", "150vh"] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 9, ease: "linear" }}
      />

      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-white/40 font-serif italic text-sm pointer-events-none">
        Ketuk bintang untuk pesan
      </div>

      <AnimatePresence>
        {activeMessage && (
          <motion.div
            key={activeMessage.id}
            className="absolute glass-panel px-4 py-2.5 rounded-xl text-white font-medium text-sm border-white/20 shadow-[0_0_20px_rgba(255,182,217,0.3)] pointer-events-none z-10 whitespace-nowrap"
            style={{
              left: `clamp(20px, ${activeMessage.x}%, calc(100% - 220px))`,
              top: `calc(${activeMessage.y}% - 52px)`,
            }}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
          >
            {activeMessage.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
