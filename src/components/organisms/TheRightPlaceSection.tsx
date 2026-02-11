import { Button } from "@/components/ui/button";

const categories = ["Wedding reception", "Photo Shoot", "Birthday Party", "Event", "Workshop", "Family", "School"];

export default function TheRightPlace() {
  return (
    <section className="w-full bg-white py-24">
      <div className="w-full px-8 md:px-20 lg:px-32 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* KOLOM KIRI (Teks) - Tidak Berubah */}
        <div className="flex flex-col items-start order-1">
          <h2 className="text-4xl md:text-6xl font-bold text-black leading-tight mb-8">
            The right place <br />
            for every moment
          </h2>

          <div className="flex flex-wrap gap-x-6 gap-y-3 mb-10 max-w-md">
            {categories.map((item, index) => (
              <span key={index} className="text-sm md:text-base font-bold text-gray-800 cursor-pointer hover:text-orange-500 transition-colors">
                {item}
              </span>
            ))}
          </div>

          <Button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-8 py-6 rounded-none text-base transition-all">Browse all Project</Button>
        </div>

        {/* KOLOM KANAN (Gambar Portrait Proporsional) */}
        <div className="w-full order-2 flex justify-end">
          <div className="relative w-full max-w-[450px] aspect-[3/4] bg-neutral-900 flex items-center justify-center overflow-hidden group shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?q=80&w=1932&auto=format&fit=crop"
              alt="Background"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>

            {/* EFEK HOVER CAHAYA (Sesuai kode awalmu) */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity duration-500 z-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
