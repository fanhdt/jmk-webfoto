import { ArrowRight } from "lucide-react";

export default function NewOpening() {
  return (
    <section className="w-full bg-orange-500 py-32 md:py-48 px-6 md:px-12 overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row gap-16 md:gap-32 items-center justify-between">
        <div className="flex gap-6 items-end justify-center md:justify-start w-full md:w-1/2">
          {/* Kartu Kiri */}
          <div className="w-28 md:w-56 h-48 md:h-80 bg-white/20 rounded-xl animate-pulse backdrop-blur-sm transform rotate-[-6deg] translate-y-4"></div>

          <div className="w-40 md:w-72 h-64 md:h-[500px] bg-white/40 rounded-xl shadow-2xl backdrop-blur-md z-10 transform hover:scale-105 transition-transform duration-500"></div>

          {/* Kartu Kanan */}
          <div className="w-28 md:w-56 h-48 md:h-80 bg-white/20 rounded-xl animate-pulse backdrop-blur-sm transform rotate-[6deg] translate-y-4"></div>
        </div>

        {/* KANAN: Copywriting (SUPER BOLD & GEDE) */}
        <div className="text-white w-full md:w-1/2 flex flex-col justify-center">
          <p className="text-lg md:text-xl font-bold mb-6 tracking-[0.2em] uppercase opacity-90">Announcing the 2025</p>

          {/* Font size 9xl buat desktop biar nendang */}
          <h2 className="text-7xl md:text-9xl font-black mb-8 leading-[0.85] tracking-tighter">
            NEW
            <br />
            OPENING
          </h2>

          <div className="group flex items-center gap-6 cursor-pointer hover:opacity-80 transition-opacity mt-4">
            <span className="text-xl md:text-3xl font-medium border-b-2 border-transparent group-hover:border-white transition-all">Discover Our Creative Spaces</span>
            <ArrowRight className="w-8 h-8 md:w-12 md:h-12 group-hover:translate-x-4 transition-transform" />
          </div>
        </div>
      </div>
    </section>
  );
}
