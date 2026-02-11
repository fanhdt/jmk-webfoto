"use client";
import React, { useState, useEffect, useRef } from "react";

const carouselData = [
  {
    title: "Capture Every Precious Moment",
    description: "Layanan fotografi profesional dengan peralatan high-end untuk hasil visual yang bercerita dan bermakna.",
    image: "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Studio & Lab Standar Industri",
    description: "Nikmati fasilitas studio lengkap dan proses editing lab yang presisi untuk mendukung kreativitas tanpa batas.",
    image: "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?w=800&q=80",
  },
  {
    title: "Your Project, Our Priority",
    description: "Mulai dari sesi privat hingga komersial, kami menyesuaikan setup dan teknik kerja sesuai visi unik Anda.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
  },
];

const PromotionSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => {
      if (titleRef.current) {
        observer.unobserve(titleRef.current);
      }
    };
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselData.length) % carouselData.length);
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white relative overflow-hidden pb-16">
      {/* Title Section */}
      <div className="container mx-auto px-4 pt-20 pb-12">
        <h1 ref={titleRef} className={`text-6xl md:text-8xl font-bold text-right transition-all duration-1000 ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          Why JMK
        </h1>
      </div>

      {/* Carousel Section */}
      <div className="">
        <div className="relative">
          {/* Image Container */}
          <div className="relative h-96 md:h-[500px] overflow-hidden mb-8">
            {carouselData.map((slide, index) => (
              <div key={index} className={`absolute inset-0 transition-opacity duration-500 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}>
                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-gray-900/80 to-transparent" />
              </div>
            ))}
          </div>

          {/* Content */}
          <div className=" px-16 md:px-24 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold transition-all duration-300">{carouselData[currentSlide].title}</h2>
            <p className="text-lg md:text-xl text-gray-300 transition-all duration-300">{carouselData[currentSlide].description}</p>
          </div>

          {/* Added px-24 to match content alignment */}
          <div className="flex items-center justify-between mt-4 px-16 md:px-24">
            {/* Slide Counter (Moved to Left) */}
            <div className="text-sm text-gray-400">
              {String(currentSlide + 1).padStart(2, "0")} / {String(carouselData.length).padStart(2, "0")}
            </div>

            <div className="flex gap-5">
              <button onClick={prevSlide} className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300" aria-label="Previous slide">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button onClick={nextSlide} className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300" aria-label="Next slide">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex gap-2 mt-2 px-16 md:px-24">
            {carouselData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 rounded-full transition-all duration-300 ${index === currentSlide ? "w-12 bg-white" : "w-8 bg-white/30 hover:bg-white/50"}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionSection;
