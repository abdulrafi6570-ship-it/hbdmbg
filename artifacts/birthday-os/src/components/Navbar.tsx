import { Volume2, VolumeX, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/contexts/AdminContext";

const tabs = [
  { id: "home",     label: "Beranda",    icon: "🏠" },
  { id: "gallery",  label: "Galeri",     icon: "📷" },
  { id: "letter",   label: "Surat",      icon: "💌" },
  { id: "music",    label: "Musik",      icon: "🎵" },
  { id: "memories", label: "Kenangan",   icon: "⭐" },
  { id: "sky",      label: "Langit",     icon: "🌌" },
  { id: "gifts",    label: "Hadiah",     icon: "🎁" },
  { id: "cake",     label: "Kue",        icon: "🎂" },
  { id: "voice",    label: "Suara",      icon: "🎤" },
];

export function Navbar({
  currentSection, onNavigate, muted, onToggleMute, onOpenAdmin,
}: {
  currentSection: string;
  onNavigate: (section: string) => void;
  muted: boolean;
  onToggleMute: () => void;
  onOpenAdmin: () => void;
}) {
  const { content } = useAdmin();
  const portraitSrc = content.portraitImage || `${import.meta.env.BASE_URL}images/portrait.png`;

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 glass-white border-t border-[#FFB6D9]/20 shadow-[0_-4px_24px_rgba(255,182,217,0.12)]">
      {/* Top strip: logo + avatar + controls */}
      <div className="flex items-center justify-between px-4 pt-2 pb-1">
        <button
          onClick={() => onNavigate("home")}
          className="font-bold italic text-base leading-none cursor-pointer select-none"
          style={{
            fontFamily: "'Playfair Display', serif",
            background: "linear-gradient(135deg, #FF8CBA, #D45A8F)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}
        >
          {content.siteTitle}
        </button>

        <div className="flex items-center gap-2">
          <button onClick={onToggleMute} className="p-1.5 rounded-full text-foreground/50 hover:text-foreground transition-colors cursor-pointer">
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button onClick={onOpenAdmin} className="p-1.5 rounded-full text-foreground/40 hover:text-[#D45A8F] transition-colors cursor-pointer">
            <Lock className="w-4 h-4" />
          </button>
          <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
            <img src={portraitSrc} alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Tabs row */}
      <div className="flex overflow-x-auto pb-2 px-2 gap-0.5 no-scrollbar">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={cn(
              "flex flex-col items-center justify-center px-3 py-1 rounded-xl text-center transition-all cursor-pointer flex-shrink-0 min-w-[56px]",
              currentSection === tab.id
                ? "bg-[#FFB6D9]/20 text-[#D45A8F]"
                : "text-foreground/50 hover:text-foreground"
            )}
          >
            <span className="text-lg leading-tight">{tab.icon}</span>
            <span className={cn("text-[10px] font-medium leading-tight mt-0.5",
              currentSection === tab.id ? "text-[#D45A8F]" : "text-foreground/50"
            )}>{tab.label}</span>
          </button>
        ))}
      </div>

      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </nav>
  );
}
