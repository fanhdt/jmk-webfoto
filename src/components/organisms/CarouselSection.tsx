"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// DATA GAMBAR UNSPLASH
const items = [
  { id: 1, url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=500&auto=format&fit=crop" },
  { id: 2, url: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=500&auto=format&fit=crop" },
  { id: 3, url: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=500&auto=format&fit=crop" },
  { id: 4, url: "https://images.unsplash.com/photo-1598550476439-cce12e3e4a3c?q=80&w=500&auto=format&fit=crop" },
  { id: 5, url: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44c?q=80&w=500&auto=format&fit=crop" },
  { id: 6, url: "https://images.unsplash.com/photo-1616423664033-63518d396d63?q=80&w=500&auto=format&fit=crop" },
  { id: 7, url: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=500&auto=format&fit=crop" },
];

export default function CarouselSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(3);
  const [direction, setDirection] = useState(0);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Get visible items (center + 3 on each side)
  const getVisibleItems = () => {
    const visible = [];
    for (let i = -3; i <= 3; i++) {
      const index = (currentIndex + i + items.length) % items.length;
      visible.push({ ...items[index], position: i });
    }
    return visible;
  };

  // SETUP SCROLL TRIGGER - Lighter scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // LOGIC ANIMASI MEMBELAH - Faster animation
  const yTop = useTransform(scrollYProgress, [0, 0.25], ["0%", "-150%"]);
  const yBottom = useTransform(scrollYProgress, [0, 0.25], ["0%", "150%"]);

  // Carousel muncul + Blur effect for text
  const opacity = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.05, 0.2], [0.8, 1]);
  const textBlur = useTransform(scrollYProgress, [0.15, 0.3], [0, 8]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.3], [1, 0.3]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-neutral-900">
      {/* STICKY CONTAINER */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* TEKS "MADE IN" (ATAS) dengan Blur Effect */}
        <motion.div
          style={{
            y: yTop,
            filter: useTransform(textBlur, (v) => `blur(${v}px)`),
            opacity: textOpacity,
          }}
          className="z-10 relative mb-2"
        >
          <h2 className="text-6xl md:text-[8rem] lg:text-[10rem] font-black text-white leading-none tracking-tighter uppercase text-center drop-shadow-2xl">MADE IN</h2>
        </motion.div>

        {/* CAROUSEL (TENGAH) */}
        <motion.div style={{ opacity, scale }} className="absolute inset-0 z-30 flex items-center justify-center">
          <div className="relative w-full max-w-[1600px] h-[500px] flex items-center justify-center">
            {/* Navigation Buttons */}
            <button onClick={prevSlide} className="absolute left-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all duration-300 hover:scale-110">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button onClick={nextSlide} className="absolute right-4 z-50 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all duration-300 hover:scale-110">
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Carousel Items */}
            <div className="relative w-full h-full flex items-center justify-center">
              <AnimatePresence initial={false} custom={direction}>
                {getVisibleItems().map((item) => {
                  const position = item.position;
                  const isCenter = position === 0;

                  return (
                    <motion.div
                      key={`${item.id}-${currentIndex}`}
                      custom={direction}
                      initial={{
                        x: direction > 0 ? 300 : -300,
                        scale: 0.6,
                        opacity: 0,
                        filter: "brightness(0.4)",
                      }}
                      animate={{
                        x: position * 200,
                        scale: isCenter ? 1.2 : Math.max(0.5, 1 - Math.abs(position) * 0.15),
                        opacity: Math.abs(position) <= 3 ? 1 : 0,
                        filter: isCenter ? "brightness(1)" : `brightness(${Math.max(0.3, 0.6 - Math.abs(position) * 0.1)})`,
                        zIndex: isCenter ? 40 : 30 - Math.abs(position),
                      }}
                      exit={{
                        x: direction > 0 ? -300 : 300,
                        scale: 0.6,
                        opacity: 0,
                        filter: "brightness(0.4)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        mass: 0.8,
                      }}
                      className={`absolute rounded-xl overflow-hidden shadow-2xl cursor-pointer ${isCenter ? "w-64 h-96 md:w-80 md:h-[500px]" : "w-48 h-64 md:w-56 md:h-80"}`}
                      onClick={() => !isCenter && goToSlide((currentIndex + position + items.length) % items.length)}
                    >
                      <img src={item.url} alt="Space" className="w-full h-full object-cover" />
                      {!isCenter && <div className="absolute inset-0 bg-black/30" />}
                      {isCenter && <div className="absolute inset-0 border-2 border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.1)]" />}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* TEKS "J.M.K" (BAWAH) dengan Blur Effect */}
        <motion.div
          style={{
            y: yBottom,
            filter: useTransform(textBlur, (v) => `blur(${v}px)`),
            opacity: textOpacity,
          }}
          className="z-10 relative mt-2"
        >
          <h2 className="text-6xl md:text-[8rem] lg:text-[10rem] font-black text-white leading-none tracking-tighter uppercase text-center drop-shadow-2xl">J.M.K</h2>
          <div className="mt-6 flex justify-center">
            <span className="text-white/40 text-xs md:text-sm tracking-[0.5em] border-b border-white/20 pb-2 uppercase">Designed for Creators</span>
          </div>
        </motion.div>

        {/* INDICATORS (Positioned above bottom text) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-2">
          {items.map((item, index) => (
            <button key={item.id} onClick={() => goToSlide(index)} className="group relative">
              <div className={`w-2 h-2 rounded-full transition-all duration-500 ${index === currentIndex ? "bg-white scale-125" : "bg-white/30 hover:bg-white/60"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
