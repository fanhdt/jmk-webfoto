"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// --- Types & Data (Sama seperti sebelumnya) ---
type Category = "All" | "Wedding Reception" | "Photo Shoot" | "Birthday Party" | "Event" | "Workshop" | "Family" | "School";

interface Photo {
  id: string;
  url: string;
  category: Category;
  alt: string;
  height: number;
}

const categories: Category[] = ["All", "Wedding Reception", "Photo Shoot", "Birthday Party", "Event", "Workshop", "Family", "School"];

const allPhotos: Photo[] = [
  // Wedding Reception
  { id: "w1", url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", category: "Wedding Reception", alt: "Wedding ceremony", height: 400 },
  { id: "w2", url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", category: "Wedding Reception", alt: "Wedding reception", height: 500 },
  { id: "w3", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", category: "Wedding Reception", alt: "Wedding couple", height: 450 },
  { id: "w4", url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80", category: "Wedding Reception", alt: "Wedding venue", height: 380 },
  { id: "w5", url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", category: "Wedding Reception", alt: "Wedding details", height: 420 },
  { id: "w6", url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80", category: "Wedding Reception", alt: "Wedding rings", height: 460 },
  // Photo Shoot
  { id: "p1", url: "https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800&q=80", category: "Photo Shoot", alt: "Portrait photography", height: 500 },
  { id: "p2", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80", category: "Photo Shoot", alt: "Fashion photoshoot", height: 450 },
  { id: "p3", url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80", category: "Photo Shoot", alt: "Model photography", height: 480 },
  { id: "p4", url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80", category: "Photo Shoot", alt: "Studio shoot", height: 400 },
  { id: "p5", url: "https://images.unsplash.com/photo-1492681290082-e932832941e6?w=800&q=80", category: "Photo Shoot", alt: "Creative portrait", height: 520 },
  // Birthday Party
  { id: "b1", url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80", category: "Birthday Party", alt: "Birthday celebration", height: 400 },
  { id: "b2", url: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80", category: "Birthday Party", alt: "Birthday cake", height: 450 },
  { id: "b3", url: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&q=80", category: "Birthday Party", alt: "Birthday party", height: 380 },
  // Event
  { id: "e1", url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80", category: "Event", alt: "Corporate event", height: 450 },
  { id: "e2", url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80", category: "Event", alt: "Concert event", height: 480 },
  { id: "e3", url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80", category: "Event", alt: "Music event", height: 400 },
  // Workshop
  { id: "wo1", url: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80", category: "Workshop", alt: "Workshop session", height: 400 },
  { id: "wo2", url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80", category: "Workshop", alt: "Team workshop", height: 450 },
  // Family
  { id: "f1", url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80", category: "Family", alt: "Family portrait", height: 450 },
  { id: "f2", url: "https://images.unsplash.com/photo-1609220136736-443140cffec6?w=800&q=80", category: "Family", alt: "Family gathering", height: 400 },
  // School
  { id: "s1", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80", category: "School", alt: "School event", height: 400 },
  { id: "s2", url: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80", category: "School", alt: "Graduation", height: 480 },
];

// --- Component Card yang Rapih ---
const PhotoCard = ({ photo, onSelect }: { photo: Photo; onSelect: (photo: Photo) => void }) => {
  return (
    <motion.div
      // Animasi muncul (fade in & slide up) saat di-load
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={() => onSelect(photo)}
      // 'group' memungkinkan child element bereaksi saat parent di-hover
      className="group relative w-full mb-6 overflow-hidden rounded-xl bg-gray-900 cursor-pointer"
      style={{ height: photo.height }} // Tinggi tetap, layout tidak geser
    >
      {/* Gambar */}
      <Image
        src={photo.url}
        alt={photo.alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110" // Zoom halus di dalam
        sizes="(max-width: 768px) 100vw, 25vw"
        unoptimized
      />

      {/* Overlay Gelap + Text */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <p className="text-[#ff6b35] text-xs font-bold uppercase tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{photo.category}</p>
        <h3 className="text-white text-lg font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{photo.alt}</h3>
      </div>
    </motion.div>
  );
};

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  // Pagination
  const [visibleCount, setVisibleCount] = useState(12);

  // Filter Logic
  const filteredPhotos = useMemo(() => {
    return selectedCategory === "All" ? allPhotos : allPhotos.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const visiblePhotos = useMemo(() => {
    return filteredPhotos.slice(0, visibleCount);
  }, [filteredPhotos, visibleCount]);

  useEffect(() => {
    setVisibleCount(12);
  }, [selectedCategory]);

  // Distribusi Kolom (Masonry)
  const columns = useMemo(() => {
    const cols: Photo[][] = [[], [], [], []];
    visiblePhotos.forEach((photo, i) => {
      cols[i % 4].push(photo);
    });
    return cols;
  }, [visiblePhotos]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Hero / Header */}
      <section className="text-center pt-24 pb-12 px-4">
        <h2 className="text-4xl font-bold mb-8 tracking-tight">Gallery Archive</h2>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category ? "bg-white text-black" : "bg-[#1a1a1a] text-gray-400 hover:bg-[#252525] hover:text-white"}`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Main Grid - Menggunakan gap-6 agar berjarak dan rapi */}
      <section className="container mx-auto px-4 pb-20">
        <div className="flex flex-col md:flex-row gap-6">
          {/* gap-6 memberikan jarak horizontal antar kolom */}

          {columns.map((colPhotos, colIndex) => (
            <div key={colIndex} className="flex-1 flex flex-col">
              {/* Jarak vertikal ditangani oleh mb-6 di dalam PhotoCard */}
              {colPhotos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} onSelect={setSelectedPhoto} />
              ))}
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < filteredPhotos.length && (
          <div className="mt-12 text-center">
            <button onClick={handleLoadMore} className="px-8 py-3 rounded-full bg-[#1a1a1a] border border-white/10 hover:bg-white hover:text-black transition-colors font-medium text-sm">
              Load More Photos
            </button>
          </div>
        )}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
            <div className="relative w-full max-w-5xl h-[90vh]">
              <Image src={selectedPhoto.url} alt={selectedPhoto.alt} fill className="object-contain" unoptimized />
            </div>
            <button className="absolute top-6 right-6 text-white text-4xl font-light hover:text-gray-400">&times;</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
