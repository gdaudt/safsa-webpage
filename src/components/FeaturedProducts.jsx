import { useState } from "react";
import { ShoppingBag, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { featuredProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const BADGE_COLORS = {
  Sale: "bg-[#8C6535] text-white",
  New: "bg-[#6B8049] text-white",
  Bestseller: "bg-[#B08550] text-white",
};

function ProductCard({ product, onOpenCart }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const [added, setAdded] = useState(false);

  function handleAdd(e) {
    e.stopPropagation();
    addToCart(product, 1, product.colors[0], product.sizes?.[0] === "One Size" ? "One Size" : null);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
    if (onOpenCart) onOpenCart();
  }

  function handleWishlist(e) {
    e.stopPropagation();
    toggle(product.id);
  }

  const wishlisted = isWishlisted(product.id);

  return (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-[#EDD9BC] hover:border-[#B08550] hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      {/* Image placeholder */}
      <div className="relative w-full aspect-square bg-gradient-to-br from-[#F4E8D5] to-[#EDD9BC] flex items-center justify-center overflow-hidden">
        <span className="text-7xl select-none group-hover:scale-110 transition-transform duration-500">
          {product.category === "Rings" && "💍"}
          {product.category === "Necklaces" && "📿"}
          {product.category === "Earrings" && "✨"}
          {product.category === "Bracelets" && "⌚"}
        </span>

        {/* Badge */}
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${BADGE_COLORS[product.badge] ?? "bg-[#B08550] text-white"}`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur hover:bg-white transition-colors duration-200 shadow-sm"
        >
          <Heart
            size={16}
            className={wishlisted ? "fill-[#B08550] text-[#B08550]" : "text-[#C0A070]"}
          />
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <p className="text-[10px] uppercase tracking-widest text-[#8C6535] font-semibold">
          {product.category}
        </p>
        <h3 className="font-bold text-[#2C1810] text-sm leading-snug line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-[#5C3D2A] leading-snug line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Colors */}
        {product.colors && (
          <div className="flex gap-1.5 mt-1">
            {product.colors.map((c) => (
              <span
                key={c}
                className="text-[10px] px-2 py-0.5 rounded-full border border-[#EDD9BC] text-[#5C3D2A] bg-[#FDF6EE]"
              >
                {c}
              </span>
            ))}
          </div>
        )}

        {/* Price row */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#B08550] text-base">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#C0A070] line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleAdd}
            aria-label="Add to cart"
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200 ${
              added
                ? "bg-[#6B8049] text-white"
                : "bg-[#B08550] hover:bg-[#8C6535] text-white"
            }`}
          >
            <ShoppingBag size={13} />
            {added ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts({ onOpenCart }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];

  const visible =
    filter === "All"
      ? featuredProducts
      : featuredProducts.filter((p) => p.category === filter);

  return (
    <section id="new-arrivals" className="py-20 bg-[#F4E8D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-[#8C6535] text-xs uppercase tracking-widest font-semibold mb-2">
            Handpicked For You
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1810]">
            Featured Pieces
          </h2>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                filter === cat
                  ? "bg-[#B08550] text-white shadow-md"
                  : "bg-white text-[#5C3D2A] border border-[#EDD9BC] hover:border-[#B08550] hover:text-[#B08550]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onOpenCart={onOpenCart} />
          ))}
        </div>

        {/* View all */}
        <div className="text-center mt-12">
          <a
            href="#collections"
            className="inline-flex items-center gap-2 border-2 border-[#B08550] text-[#B08550] hover:bg-[#B08550] hover:text-white font-semibold px-8 py-3 rounded-full transition-all duration-200"
          >
            View All Collections →
          </a>
        </div>
      </div>
    </section>
  );
}
