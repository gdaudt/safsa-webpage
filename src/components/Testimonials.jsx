import { Star } from "lucide-react";
import { testimonials } from "../data/products";

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-[#B08550] text-[#B08550]" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#B08550]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#EDD9BC] text-xs uppercase tracking-widest font-semibold mb-2">
            Client Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            What Our Clients Say
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 flex flex-col gap-4 hover:bg-white/20 transition-colors duration-300"
            >
              <Stars count={t.rating} />
              <p className="text-[#FDF6EE] text-sm leading-relaxed italic flex-1">
                "{t.text}"
              </p>
              <p className="font-bold text-[#EDD9BC] text-sm">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
