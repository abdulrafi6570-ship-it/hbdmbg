import { motion } from "framer-motion";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Balloons } from "@/components/ui/balloons";
import { useRef, useState, useEffect } from "react";
import { useAdmin } from "@/contexts/AdminContext";

export default function DashboardHome({ onNavigate }: { onNavigate: (section: string) => void }) {
  const { content } = useAdmin();
  const balloonsRef = useRef<{ launchAnimation: () => void }>(null);
  const [time, setTime] = useState("");
  const [dateStr, setDateStr] = useState("");
  const BASE = import.meta.env.BASE_URL;

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }));
      setDateStr(now.toLocaleDateString("id-ID", { weekday: "long", month: "long", day: "numeric" }));
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  const portraitSrc = content.portraitImage || `${BASE}images/portrait.png`;

  const cards = [
    { emoji: "🎁", title: "Hadiah Menunggumu",    desc: "Buka hadiahmu satu per satu",          action: "Buka →",      nav: "gifts",    style: "glass-white" },
    { emoji: "🌌", title: "Pesan di Bintang",      desc: "Ketuk bintang untuk baca pesannya",    action: "Lihat →",     nav: "sky",      style: "glass-pink" },
    { emoji: "⭐", title: "Kenangan Kita",         desc: "Timeline momen-momen indah",           action: "Ingat →",     nav: "memories", style: "glass-white" },
    { emoji: "🎵", title: "Playlist Ulang Tahun",  desc: "Satu lagu, khusus untukmu.",           action: "Dengarkan →", nav: "music",    style: "glass-pink" },
    { emoji: "📷", title: "Galeri",                desc: "Koleksi foto yang indah",              action: "Lihat →",     nav: "gallery",  style: "glass-white" },
    { emoji: "🎂", title: "Ucapkan Keinginan",     desc: "Tiup lilin dan buat permintaan.",      action: "Tiup →",      nav: "cake",     style: "glass-pink" },
  ];

  return (
    <div className="flex flex-col gap-4 w-full relative">
      <Balloons ref={balloonsRef as any} type="default" />

      {/* Hero */}
      <motion.div
        className="glass-white rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-5 border border-[#FFB6D9]/30 shadow-xl overflow-visible relative"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#FFB6D9]/15 blur-[50px] pointer-events-none" />

        {/* Floating stickers */}
        <motion.img
          src={`${BASE}stickers/love.png`} alt=""
          className="absolute -top-5 -left-3 w-16 select-none pointer-events-none z-10 drop-shadow-md"
          animate={{ rotate: [-4, 2, -4], y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />
        <motion.img
          src={`${BASE}stickers/hearts.png`} alt=""
          className="absolute -top-4 right-2 w-14 select-none pointer-events-none z-10 drop-shadow-md"
          animate={{ rotate: [3, -2, 3], y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.8 }}
        />

        {/* Portrait with TARGET frame */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex-shrink-0">
          {/* TARGET frame overlay */}
          <img src={`${BASE}stickers/target.png`} alt="" className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none select-none" />
          <motion.div
            className="w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-xl"
            initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: "spring" }}
          >
            <img src={portraitSrc} alt="Foto" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Text + CTA */}
        <div className="flex flex-col gap-3 flex-1 relative z-10 text-center sm:text-left">
          <div>
            <p className="text-[#D45A8F] font-mono text-[10px] tracking-widest uppercase mb-1">🎂 Hari Spesialmu</p>
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif", fontStyle: "italic",
                background: "linear-gradient(135deg, #D45A8F, #FF8CBA)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}>
              Selamat<br />Ulang Tahun!
            </h1>
            <p className="text-foreground/55 mt-2 text-sm leading-relaxed">
              Semua ini dibuat spesial untukmu. Jelajahi setiap bagiannya. 🌸
            </p>
          </div>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            <LiquidButton onClick={() => onNavigate("letter")} variant="default" size="lg">💌 Baca Suratnya</LiquidButton>
            <LiquidButton onClick={() => balloonsRef.current?.launchAnimation()} variant="ghost" size="lg">🎈 Balon</LiquidButton>
          </div>
        </div>
      </motion.div>

      {/* Clock */}
      <motion.div
        className="glass-pink rounded-2xl px-5 py-3 flex items-center justify-between border border-[#FFB6D9]/30 shadow-sm"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
      >
        <div>
          <p className="text-foreground/50 text-[11px] font-mono uppercase tracking-widest capitalize">{dateStr}</p>
          <p className="text-2xl font-bold text-[#D45A8F] font-mono tracking-tight">{time}</p>
        </div>
        <div className="text-3xl select-none">✨</div>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.nav}
            className={`${card.style} rounded-2xl p-4 flex flex-col gap-1.5 shadow-sm border border-[#FFB6D9]/20`}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.04 }}
          >
            <div className="text-2xl">{card.emoji}</div>
            <h3 className="text-sm font-bold text-foreground leading-snug">{card.title}</h3>
            <p className="text-foreground/50 text-xs flex-1 leading-relaxed">{card.desc}</p>
            <button
              onClick={() => onNavigate(card.nav)}
              className="mt-1 self-start text-xs font-semibold px-3 py-1.5 rounded-full border border-[#FFB6D9] text-[#D45A8F] hover:bg-[#FFB6D9]/20 transition cursor-pointer"
            >{card.action}</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
