import { Leaf, Award, Recycle, Heart } from "lucide-react";

const values = [
  {
    icon: <Leaf size={24} />,
    title: "Nature Inspired",
    text: "Every design draws from the organic beauty of leaves, vines, and natural forms.",
  },
  {
    icon: <Award size={24} />,
    title: "Expert Craftsmanship",
    text: "Over 15 years of artisan expertise poured into each handcrafted piece.",
  },
  {
    icon: <Recycle size={24} />,
    title: "Ethical Sourcing",
    text: "We use responsibly sourced metals and lab-grown gems to protect our planet.",
  },
  {
    icon: <Heart size={24} />,
    title: "Made with Love",
    text: "Each jewel is designed to celebrate life's most meaningful moments.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-[#FDF6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-[#C9A06A]/40 animate-[spin_30s_linear_infinite]" />
              {/* Middle circle */}
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#F4E8D5] to-[#EDD9BC] shadow-xl flex items-center justify-center">
                <span className="text-7xl select-none">📿</span>
              </div>
              {/* Floating gems */}
              {[
                { emoji: "💍", pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
                { emoji: "✨", pos: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2" },
                { emoji: "⌚", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
                { emoji: "🌿", pos: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" },
              ].map(({ emoji, pos }) => (
                <div
                  key={emoji}
                  className={`absolute ${pos} w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border border-[#EDD9BC] text-xl`}
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-[#8C6535] text-xs uppercase tracking-widest font-semibold">
              Our Story
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1810] leading-tight">
              Born from a Passion for{" "}
              <span className="text-[#B08550] italic">Timeless Beauty</span>
            </h2>
            <p className="text-[#5C3D2A] leading-relaxed">
              SAFSA was founded with a simple yet profound belief — that every woman
              deserves jewelry that reflects her unique story. Starting in a small studio
              with a handful of tools and boundless creativity, we have grown into a
              beloved brand known for artistry, quality, and soul.
            </p>
            <p className="text-[#5C3D2A] leading-relaxed">
              We collaborate with skilled artisans who share our commitment to
              sustainability and ethical craftsmanship, ensuring that beauty never comes
              at the expense of our world.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {values.map(({ icon, title, text }) => (
                <div key={title} className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#B08550]/10 text-[#B08550] flex items-center justify-center mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2C1810] text-sm">{title}</h4>
                    <p className="text-xs text-[#5C3D2A] mt-0.5 leading-snug">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
