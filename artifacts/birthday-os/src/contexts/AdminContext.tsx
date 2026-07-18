import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { loadAudioFromIDB, clearAudioFromIDB } from "@/lib/audioStorage";

export interface MemoryCard {
  date: string;
  title: string;
  desc: string;
  img: string; // base64 or ""
}

export interface AdminContent {
  siteTitle: string;
  loadingSubtitle: string;
  bootLines: string[];
  letterText: string;
  reasons: string[];
  songTitle: string;
  songArtist: string;
  songDuration: string;
  cakeBlownMessage: string;
  cakeWishMessage: string;
  skyMessages: string[];
  giftTexts: string[];
  // Images
  portraitImage: string;
  coverImage: string;
  // Dynamic gallery: array of { src, caption }
  galleryItems: { src: string; caption: string }[];
  // Dynamic memories
  memoryCards: MemoryCard[];
  // Audio — stored in IndexedDB, restored as object URL on load
  audioObjectUrl: string;
  audioFileName: string;
}

const STORAGE_KEY = "birthdayos_admin_v5";
const IMG_STORAGE_KEY = "birthdayos_images_v5";

const all100Reasons: string[] = [
  "Karena kamu selalu ada saat dibutuhkan",
  "Karena tawamu bisa menerangi hari yang paling gelap sekalipun",
  "Karena kamu tidak pernah menghakimi siapapun",
  "Karena kamu selalu berusaha menjadi versi terbaik dirimu",
  "Karena kamu peduli dengan hal-hal kecil yang sering orang lupakan",
  "Karena ketulusanmu terasa nyata dan hangat",
  "Karena kamu berani bermimpi besar",
  "Karena cara kamu tertawa itu sangat menular",
  "Karena kamu tahu kapan seseorang butuh dipeluk",
  "Karena kamu tidak pernah menyerah meski situasinya sulit",
  "Karena kamu membuat orang-orang di sekitarmu merasa berharga",
  "Karena kamu selalu mau belajar hal baru",
  "Karena kamu jujur bahkan ketika kejujuran itu berat",
  "Karena kamu ingat hal-hal kecil yang berarti bagi orang lain",
  "Karena senyummu bisa mengubah suasana ruangan",
  "Karena kamu tidak takut untuk tampil apa adanya",
  "Karena kamu mau mendengarkan dengan sepenuh hati",
  "Karena kamu selalu punya kata-kata yang tepat di saat yang tepat",
  "Karena kamu kuat, bahkan ketika kamu sendiri tidak menyadarinya",
  "Karena kamu tidak berhenti peduli meski lelah",
  "Karena kamu tahu cara membuat orang merasa di rumah",
  "Karena semangat hidupmu itu menginspirasi",
  "Karena kamu tidak pernah berhenti berjuang untuk yang kamu cintai",
  "Karena caramu melihat dunia itu indah dan unik",
  "Karena kamu mau meluangkan waktu untuk orang lain",
  "Karena kamu tulus dalam setiap hal yang kamu lakukan",
  "Karena kamu bisa membuat hal sederhana terasa luar biasa",
  "Karena kamu tidak membutuhkan validasi untuk percaya pada dirimu",
  "Karena kehadiranmu itu selalu menenangkan",
  "Karena kamu berani mengambil risiko demi sesuatu yang kamu percaya",
  "Karena kamu selalu menemukan cara untuk tersenyum",
  "Karena kamu tidak membeda-bedakan orang",
  "Karena kamu tahu cara menikmati momen kecil",
  "Karena matamu menyimpan banyak cerita yang belum terungkap",
  "Karena kamu selalu mencoba memahami sebelum menghakimi",
  "Karena kamu punya kepekaan yang luar biasa terhadap perasaan orang",
  "Karena caramu bicara itu selalu penuh perhatian",
  "Karena kamu mau berubah dan tumbuh setiap hari",
  "Karena kamu tahu bahwa hal-hal besar dimulai dari yang kecil",
  "Karena kamu tidak pernah membuat orang merasa sendirian",
  "Karena kamu selalu mau mengakui kesalahan dengan lapang dada",
  "Karena kamu memiliki ketangguhan yang sunyi tapi nyata",
  "Karena caramu mencintai itu dalam dan sungguh-sungguh",
  "Karena kamu tahu cara menjaga kepercayaan",
  "Karena kamu selalu punya energi untuk mendukung orang lain",
  "Karena kamu percaya bahwa setiap orang punya potensi",
  "Karena kamu tidak menyimpan dendam",
  "Karena kamu berani bilang maaf duluan",
  "Karena caramu menyayangi itu terasa tulus tanpa syarat",
  "Karena kamu tahu kapan harus diam dan kapan harus bicara",
  "Karena kamu tidak pernah berhenti bermimpi",
  "Karena kamu menghargai keberagaman dan perbedaan",
  "Karena caramu menyelesaikan masalah itu penuh kreativitas",
  "Karena kamu selalu ingin yang terbaik untuk orang yang kamu sayangi",
  "Karena keberanianmu tidak selalu terlihat, tapi selalu terasa",
  "Karena kamu punya hati yang besar",
  "Karena kamu tahu bahwa kebahagiaan itu pilihan",
  "Karena kamu membawa kedamaian ke mana pun kamu pergi",
  "Karena kamu tidak mudah menyerah pada tekanan",
  "Karena kamu selalu menemukan sisi baik dari situasi terburuk",
  "Karena caramu menikmati hidup itu menginspirasi banyak orang",
  "Karena kamu tidak pernah lelah untuk terus mencoba",
  "Karena kamu percaya bahwa kebaikan itu selalu terbayar",
  "Karena kamu tidak pernah meremehkan orang lain",
  "Karena kamu selalu hadir secara penuh, bukan setengah hati",
  "Karena kamu tahu cara merayakan keberhasilan orang lain",
  "Karena kamu punya selera humor yang menyenangkan",
  "Karena kamu tidak membiarkan kegagalan mendefinisikanmu",
  "Karena caramu berjalan dalam hidup itu penuh martabat",
  "Karena kamu tahu bahwa cinta itu adalah tindakan, bukan hanya kata",
  "Karena kamu selalu mau meluangkan waktu untuk orang-orang yang penting",
  "Karena kamu tidak takut untuk berbeda",
  "Karena kamu selalu menemukan alasan untuk bersyukur",
  "Karena caramu memperlakukan semua orang itu sama dan adil",
  "Karena kamu tahu cara membuat perayaan kecil terasa besar",
  "Karena kamu tidak pernah berhenti percaya pada kebaikan",
  "Karena kehangatanmu itu terasa bahkan dari jarak jauh",
  "Karena kamu selalu punya ruang untuk menampung cerita orang lain",
  "Karena kamu berani untuk rentan dan jujur tentang perasaanmu",
  "Karena caramu belajar dari pengalaman itu luar biasa",
  "Karena kamu tidak menjadikan masalah orang lain sebagai bebanmu, tapi tetap peduli",
  "Karena kamu tahu cara memberikan semangat tanpa terasa memaksa",
  "Karena kamu tidak pernah membuat orang merasa bodoh",
  "Karena kamu selalu mencari solusi, bukan alasan",
  "Karena kamu menghargai proses, bukan hanya hasil",
  "Karena caramu hadir di momen penting orang lain itu tulus",
  "Karena kamu tidak pernah memanfaatkan kebaikan orang",
  "Karena kamu selalu menjaga komitmenmu",
  "Karena caramu tumbuh setiap hari tanpa henti itu membanggakan",
  "Karena kamu tahu bahwa kesederhanaan itu kekuatan",
  "Karena kamu tidak pernah berhenti menjadi diri sendiri",
  "Karena kamu selalu punya cara untuk membuat orang tertawa",
  "Karena kamu mengingatkan semua orang bahwa hidup itu indah",
  "Karena kamu adalah alasan banyak orang lebih percaya pada kebaikan",
  "Karena keberadaanmu di dunia ini membuat segalanya lebih berwarna",
  "Karena kamu adalah kamu — dan itu lebih dari cukup ♡",
];

const defaultGalleryItems = Array.from({ length: 8 }, (_, i) => ({
  src: "",
  caption: ["kopi & cerita","angin laut","mekar","sore hujan","cahaya emas","cahaya kota","lampu bintang","hari yang sepoi"][i],
}));

const defaultMemoryCards: MemoryCard[] = [
  { date: "Januari 2024", title: "Awal yang Indah",      desc: "Momen pertama yang selalu ku ingat. Saat itulah segalanya terasa berbeda.", img: "" },
  { date: "April 2024",   title: "Hari yang Cerah",      desc: "Hari yang penuh tawa dan cerita. Waktu terasa berhenti hanya untuk kita.", img: "" },
  { date: "Juni 2024",    title: "Petualangan Kecil",    desc: "Perjalanan sederhana yang menjadi kenangan luar biasa bersama.", img: "" },
  { date: "September 2024", title: "Malam yang Tenang",  desc: "Bintang-bintang menjadi saksi percakapan kita yang tak pernah habis.", img: "" },
  { date: "Desember 2024", title: "Akhir yang Sempurna", desc: "Menutup tahun bersama — rasanya seperti dunia hanya milik kita berdua.", img: "" },
];

export const defaultContent: Omit<AdminContent, "portraitImage" | "coverImage" | "galleryItems" | "memoryCards" | "audioObjectUrl" | "audioFileName"> = {
  siteTitle: "BirthdayOS ♡",
  loadingSubtitle: "Memuat pengalaman spesialmu...",
  bootLines: ["memulai birthdayOS...", "memuat kenangan...", "selamat datang kembali. ♡"],
  letterText: `Hei, kamu. ♡\n\nSelamat Ulang Tahun.\n\nAku tidak tahu harus mulai dari mana — jadi aku mulai dari ini: kamu adalah salah satu orang yang paling istimewa yang pernah aku kenal. Bukan karena sesuatu yang kamu lakukan, tapi karena siapa kamu apa adanya.\n\nKamu membawa kebaikan seolah itu mudah. Kamu membuat orang merasa dilihat tanpa perlu berusaha keras. Cara kamu tertawa, cara kamu berpikir, cara kamu hadir — semuanya berarti lebih dari yang kamu sadari.\n\nSemoga tahun ini membawa semua yang kamu pantas dapatkan — kehangatan, kedamaian, dan semua momen kecil yang indah yang membuat hidup terasa penuh.\n\nTerima kasih sudah ada di dunia ini.\n\nSelamat Ulang Tahun. ♡`,
  reasons: all100Reasons,
  songTitle: "For You (Always)",
  songArtist: "with love",
  songDuration: "3:47",
  cakeBlownMessage: "Selamat Ulang Tahun!",
  cakeWishMessage: "Ucapkan keinginanmu...",
  skyMessages: [
    "Kamu selalu membuatku tersenyum. ✨","Selamat Ulang Tahun! 🎂","Aku bangga padamu.",
    "Kamu pantas mendapatkan semua yang baik.","Terima kasih sudah menjadi dirimu.",
    "Tawamu sangat menular.","Kamu lebih berani dari yang kamu kira.",
    "Teruslah bersinar, selalu.","Semoga kamu mendapatkan segalanya.","Kehadiranmu sangat berarti.",
  ],
  giftTexts: [
    "Bunga-bunga untukmu 🌸","Kamu adalah notifikasi favoritku. 📱💖",
    "Mengirimkan pelukan virtual yang besar! 🤗✨",
    "Kupon: Satu kencan ngopi gratis bersamaku ☕🎫",
    "Kamu adalah bintang sejati ⭐ Teruslah bersinar.",
  ],
};

function loadContent(): AdminContent {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const imgs = localStorage.getItem(IMG_STORAGE_KEY);
    const p = stored ? JSON.parse(stored) : {};
    const pi = imgs ? JSON.parse(imgs) : {};
    return {
      ...defaultContent,
      portraitImage: "",
      coverImage: "",
      galleryItems: defaultGalleryItems,
      memoryCards: defaultMemoryCards,
      audioObjectUrl: "",
      audioFileName: "",
      ...p,
      ...pi,
    };
  } catch {
    return { ...defaultContent, portraitImage: "", coverImage: "", galleryItems: defaultGalleryItems, memoryCards: defaultMemoryCards, audioObjectUrl: "", audioFileName: "" };
  }
}

interface AdminContextType {
  content: AdminContent;
  isAdmin: boolean;
  setAdmin: (v: boolean) => void;
  updateContent: (patch: Partial<Omit<AdminContent, "portraitImage" | "coverImage" | "galleryItems" | "memoryCards" | "audioObjectUrl" | "audioFileName">>) => void;
  updateImages: (patch: Partial<Pick<AdminContent, "portraitImage" | "coverImage" | "galleryItems" | "memoryCards">>) => void;
  setAudioObjectUrl: (url: string, fileName?: string) => void;
  resetContent: () => void;
}

const AdminContext = createContext<AdminContextType>({
  content: { ...defaultContent, portraitImage: "", coverImage: "", galleryItems: defaultGalleryItems, memoryCards: defaultMemoryCards, audioObjectUrl: "", audioFileName: "" },
  isAdmin: false,
  setAdmin: () => {},
  updateContent: () => {},
  updateImages: () => {},
  setAudioObjectUrl: () => {},
  resetContent: () => {},
});

export function AdminProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<AdminContent>(loadContent);
  const [isAdmin, setAdmin] = useState(false);

  // On mount: restore audio from IndexedDB
  useEffect(() => {
    loadAudioFromIDB().then(result => {
      if (result) {
        setContent(prev => ({ ...prev, audioObjectUrl: result.url, audioFileName: result.name }));
      }
    });
  }, []);

  const updateContent = useCallback((patch: Partial<Omit<AdminContent, "portraitImage" | "coverImage" | "galleryItems" | "memoryCards" | "audioObjectUrl" | "audioFileName">>) => {
    setContent(prev => {
      const next = { ...prev, ...patch };
      const { portraitImage, coverImage, galleryItems, memoryCards, audioObjectUrl, audioFileName, ...rest } = next;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(rest)); } catch {}
      return next;
    });
  }, []);

  const updateImages = useCallback((patch: Partial<Pick<AdminContent, "portraitImage" | "coverImage" | "galleryItems" | "memoryCards">>) => {
    setContent(prev => {
      const next = { ...prev, ...patch };
      const imgData = { portraitImage: next.portraitImage, coverImage: next.coverImage, galleryItems: next.galleryItems, memoryCards: next.memoryCards };
      try { localStorage.setItem(IMG_STORAGE_KEY, JSON.stringify(imgData)); } catch (e) {
        console.warn("Storage penuh – gambar tidak tersimpan:", e);
      }
      return next;
    });
  }, []);

  const setAudioObjectUrl = useCallback((url: string, fileName?: string) => {
    setContent(prev => ({ ...prev, audioObjectUrl: url, audioFileName: fileName || prev.audioFileName }));
  }, []);

  const resetContent = useCallback(() => {
    setContent({ ...defaultContent, portraitImage: "", coverImage: "", galleryItems: defaultGalleryItems, memoryCards: defaultMemoryCards, audioObjectUrl: "", audioFileName: "" });
    try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(IMG_STORAGE_KEY); } catch {}
    clearAudioFromIDB();
  }, []);

  return (
    <AdminContext.Provider value={{ content, isAdmin, setAdmin, updateContent, updateImages, setAudioObjectUrl, resetContent }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() { return useContext(AdminContext); }
