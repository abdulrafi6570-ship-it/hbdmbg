import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";

export default function GalleryApp() {
  const { content } = useAdmin();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const BASE = import.meta.env.BASE_URL;

  const items = content.galleryItems.map((item, i) => ({
    src: item.src || `${BASE}images/gallery-${(i % 8) + 1}.png`,
    caption: item.caption,
  }));

  return (
    <div className="w-full min-h-[calc(100vh-8rem)] flex flex-col relative pb-4">
      <div className="py-4">
        <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>
          Galeri
        </h1>
        <p className="text-foreground/50 text-xs mt-0.5">Koleksi foto indah untukmu 📷 · {items.length} foto</p>
      </div>

      <div className="columns-2 sm:columns-3 gap-3 space-y-3">
        {items.map((img, i) => (
          <motion.div key={i} className="break-inside-avoid cursor-pointer group"
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.05, 0.4) }}
            onClick={() => setSelectedIdx(i)}>
            <div className="rounded-xl overflow-hidden relative">
              <img src={img.src} alt={img.caption} className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white font-serif italic text-xs">{img.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
          >
            <button className="absolute top-5 right-5 p-2.5 bg-white/20 backdrop-blur rounded-full text-white z-50 cursor-pointer" onClick={() => setSelectedIdx(null)}>
              <X className="w-5 h-5" />
            </button>
            <motion.img src={items[selectedIdx].src} alt={items[selectedIdx].caption}
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              initial={{ scale: 0.88 }} animate={{ scale: 1 }} exit={{ scale: 0.88 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={e => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
