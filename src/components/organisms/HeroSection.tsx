import Navbar from "../molecules/Navbar";

export default function HeroSection() {
  return (
    <section className="min-h-screen w-full bg-slate-900 relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-50">
        <Navbar />
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-end px-6 md:px-12 pb-12 md:pb-24">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight">
            Your space, on demand. <br />
            <span className="text-gray-300">For experiments and frames.</span>
          </h1>
        </div>
      </div>
    </section>
  );
}
