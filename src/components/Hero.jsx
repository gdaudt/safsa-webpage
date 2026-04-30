import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#F4E8D5]"
    >
      {/* Decorative background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#EDD9BC]/60" />
        <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-[#C9A06A]/20" />
        <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-[#8EA065]/10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Text column */}
        <div className="text-left space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#B08550]/10 text-[#8C6535] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full border border-[#B08550]/30">
            <Sparkles size={13} />
            New Collection 2026
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C1810] leading-tight">
            Jewels That Tell{" "}
            <span className="text-[#B08550] italic">Your Story</span>
          </h1>

          <p className="text-base sm:text-lg text-[#5C3D2A] max-w-md leading-relaxed">
            Handcrafted pieces born from nature's beauty and timeless elegance.
            Each jewel is made with love to become a part of your most precious memories.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Shop Now <ArrowRight size={16} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 border border-[#B08550] text-[#B08550] hover:bg-[#B08550]/10 font-semibold px-6 py-3 rounded-full transition-colors duration-200"
            >
              Our Story
            </a>
          </div>

          {/* Quick stats */}
          <div className="flex gap-8 pt-4">
            {[
              { value: "500+", label: "Unique Pieces" },
              { value: "12k+", label: "Happy Clients" },
              { value: "15yr", label: "Of Craftsmanship" },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold text-[#B08550]">{value}</p>
                <p className="text-xs text-[#5C3D2A] mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual column — elegant jewelry showcase card */}
        <div className="hidden md:flex flex-col items-center justify-center">
          <div className="relative w-full max-w-sm">
            {/* Main card */}
            <div className="bg-white/60 backdrop-blur rounded-3xl p-8 shadow-2xl border border-[#EDD9BC] flex flex-col items-center gap-6">
              <div className="w-56 h-56 rounded-full bg-gradient-to-br from-[#EDD9BC] to-[#C0A070] flex items-center justify-center shadow-inner">
                <span className="text-8xl select-none">💍</span>
              </div>
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-widest text-[#8C6535] font-semibold">Featured Piece</p>
                <h3 className="text-xl font-bold text-[#2C1810] mt-1">Golden Leaf Ring</h3>
                <p className="text-[#B08550] font-semibold mt-1">$189.00</p>
              </div>
              <button className="w-full bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold py-2.5 rounded-full transition-colors duration-200 text-sm">
                Add to Cart
              </button>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-[#6B8049] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
              New Arrival
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
