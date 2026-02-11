"use client";

import React from "react";
import { useRouter } from "next/navigation";

const FinalSection = () => {
  const router = useRouter(); // Inisialisasi router

  const handleBookingClick = () => {
    router.push("/booking");
  };

  return (
    <section className="relative w-full h-150 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80" alt="Office Space" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-10 tracking-tight leading-tight">
          Where <br />
          the ideas happen
        </h2>

        {/* Button dengan onClick */}
        <button onClick={handleBookingClick} className="bg-[#F97316] hover:bg-[#ea580c] text-black font-bold py-4 px-10 rounded shadow-lg transition-all duration-300 transform hover:scale-105">
          Find your space
        </button>
      </div>
    </section>
  );
};

export default FinalSection;
