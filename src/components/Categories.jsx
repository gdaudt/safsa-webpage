import { categories } from "../data/products";

export default function Categories() {
  return (
    <section id="collections" className="py-20 bg-[#FDF6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-[#8C6535] text-xs uppercase tracking-widest font-semibold mb-2">
            Browse by Category
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1810]">
            Explore Our Collections
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.name.toLowerCase()}`}
              className="group relative flex flex-col items-center text-center gap-3 p-6 sm:p-8 rounded-2xl bg-[#F4E8D5] border border-[#EDD9BC] hover:border-[#B08550] hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl select-none">{cat.icon}</span>
              </div>
              <div>
                <h3 className="font-bold text-[#2C1810] text-base group-hover:text-[#B08550] transition-colors duration-200">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#5C3D2A] mt-1 leading-snug">
                  {cat.description}
                </p>
              </div>
              <span className="absolute bottom-3 right-4 text-[#B08550] opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-lg">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
