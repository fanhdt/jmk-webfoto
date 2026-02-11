"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const cities = [
  {
    id: 1,
    name: "Bandung",
    image: "https://images.unsplash.com/photo-1611638281871-1063d3e76e1f?q=80&w=1133&auto=format&fit=crop",
    desc: "The creative hub of West Java.",
  },
  {
    id: 2,
    name: "Jakarta",
    image: "https://plus.unsplash.com/premium_photo-1733306526358-ccebc598f0a2?q=80&w=1632&auto=format&fit=crop",
    desc: "The bustling capital center.",
  },
  {
    id: 3,
    name: "Surabaya",
    image: "https://images.unsplash.com/photo-1688525141547-2e4c04a218d7?q=80&w=1170&auto=format&fit=crop",
    desc: "Innovation meets heritage.",
  },
  {
    id: 4,
    name: "Medan",
    image: "https://images.unsplash.com/photo-1673877547012-577aec9ed2d7?q=80&w=1173&auto=format&fit=crop",
    desc: "Gateway to the west.",
  },
];

export default function LocationSection() {
  const [activeCity, setActiveCity] = useState(cities[0]);

  return (
    <section className="w-full bg-neutral-900 text-white">
      {/* Container Gambar */}
      <div className="relative w-full h-[50vh] md:h-[60vh] bg-neutral-800 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeCity.id}
            src={activeCity.image}
            alt={activeCity.name}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Gradient Overlay supaya teks terbaca */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-neutral-900 via-neutral-900/50 to-transparent" />

        {/* Teks Current View */}
        <div className="absolute bottom-6 left-6 md:left-20 z-10">
          <p className="text-white/60 text-sm tracking-widest uppercase mb-1">Current View</p>
          <h3 className="text-3xl font-bold">{activeCity.name}</h3>
        </div>
      </div>

      <div className="mx-auto px-6 md:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col items-start justify-between h-full">
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
              We bring <br />
              the space to you
            </h2>

            <div className="group flex items-center gap-2 cursor-pointer text-white/80 hover:text-white transition-colors mt-4 md:mt-0">
              <span className="text-lg font-medium border-b border-white/30 pb-1 group-hover:border-white transition-all">View all cities</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

          {/* Kolom Kanan: List Kota */}
          <div className="flex flex-col w-full">
            {cities.map((city) => (
              <div key={city.id} onMouseEnter={() => setActiveCity(city)} className="group relative border-b border-white/20 py-6 cursor-pointer overflow-hidden transition-all duration-300 hover:border-white">
                <div className="flex justify-between items-center relative z-10">
                  <span className={`text-2xl md:text-3xl font-medium transition-colors duration-300 ${activeCity.id === city.id ? "text-orange-500 pl-4" : "text-neutral-400 group-hover:text-white"}`}>{city.name}</span>

                  <ArrowRight className={`w-6 h-6 -rotate-45 transition-all duration-300 ${activeCity.id === city.id ? "opacity-100 text-orange-500 translate-x-0" : "opacity-0 -translate-x-4"}`} />
                </div>

                {/* Hover Background Effect */}
                <div className={`absolute inset-0 bg-white/5 transform origin-left transition-transform duration-500 ${activeCity.id === city.id ? "scale-x-100" : "scale-x-0"}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
