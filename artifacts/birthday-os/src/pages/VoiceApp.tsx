import { useState } from "react";
import { motion } from "framer-motion";

export default function VoiceApp() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="w-full min-h-[calc(100vh-6rem)] flex items-center justify-center p-6 relative pb-16">
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-[#FFB6D9]/35 to-transparent rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-64 h-64 bg-gradient-to-bl from-[#E8F4FF]/35 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <div className="glass-white max-w-md w-full p-10 rounded-3xl flex flex-col items-center text-center gap-7 border border-[#FFB6D9]/50 shadow-2xl relative z-10">
        <div className="w-24 h-24 rounded-full bg-[#FFB6D9]/15 flex items-center justify-center border border-[#FFB6D9]/30 shadow-inner">
          <span className="text-4xl">🎤</span>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
            Pesan Khusus Untukmu
          </h2>
          <p className="text-foreground/50 text-sm">sesuatu yang aku rekam, khusus untukmu</p>
        </div>

        {!opened ? (
          <motion.button
            onClick={() => setOpened(true)}
            className="px-8 py-4 bg-white border border-[#FFB6D9] rounded-full text-[#D45A8F] font-medium hover:bg-[#FFB6D9]/10 transition-colors w-full cursor-pointer shadow-sm"
            animate={{ boxShadow: ["0 0 0px #FFB6D9", "0 0 15px rgba(255,182,217,0.5)", "0 0 0px #FFB6D9"] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            jangan dibuka kecuali kamu siap 🤍
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full flex flex-col items-center gap-5"
          >
            {/* Waveform */}
            <div className="flex items-center gap-1 h-14 w-full justify-center">
              {Array.from({ length: 24 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 bg-[#FFB6D9] rounded-full"
                  animate={{ height: ["20%", `${40 + Math.random() * 60}%`, "20%"] }}
                  transition={{ repeat: Infinity, duration: 0.5 + Math.random(), delay: Math.random() }}
                />
              ))}
            </div>
            <p className="text-[#D45A8F] font-serif italic text-lg">pesannya sedang dalam perjalanan...</p>
            <p className="text-foreground/40 text-xs font-mono">direkam dengan cinta ♡</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
