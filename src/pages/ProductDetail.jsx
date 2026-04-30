import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, Heart, ShoppingBag, ArrowLeft, Minus, Plus, Package, Truck, RefreshCw } from "lucide-react";
import { featuredProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const CATEGORY_EMOJI = {
  Rings: "💍",
  Necklaces: "📿",
  Earrings: "✨",
  Bracelets: "⌚",
};

const BADGE_COLORS = {
  Sale: "bg-[#8C6535] text-white",
  New: "bg-[#6B8049] text-white",
  Bestseller: "bg-[#B08550] text-white",
};

function Stars({ rating, size = 16 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? "fill-[#B08550] text-[#B08550]" : "text-[#EDD9BC] fill-[#EDD9BC]"}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-2xl border border-[#EDD9BC] p-5 space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-bold text-[#2C1810] text-sm">{review.name}</span>
        <span className="text-xs text-[#C0A070]">
          {new Date(review.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
        </span>
      </div>
      <Stars rating={review.rating} size={13} />
      <p className="text-sm text-[#5C3D2A] leading-relaxed">{review.text}</p>
    </div>
  );
}

export default function ProductDetail({ onOpenCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = featuredProducts.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const { toggle, isWishlisted } = useWishlist();

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedFlash, setAddedFlash] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FDF6EE] flex flex-col items-center justify-center gap-4">
        <span className="text-6xl">😢</span>
        <p className="text-[#5C3D2A] font-medium text-lg">Product not found</p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#B08550] text-white font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-[#8C6535] transition-colors"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const avgRating = product.reviews.length
    ? product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length
    : 0;

  const needsSize = product.sizes && product.sizes[0] !== "One Size";

  function handleAddToCart() {
    if (needsSize && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(
      product,
      quantity,
      selectedColor ?? product.colors[0],
      selectedSize ?? (product.sizes[0] === "One Size" ? "One Size" : null)
    );
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1800);
    if (onOpenCart) onOpenCart();
  }

  const wishlisted = isWishlisted(product.id);

  return (
    <div className="min-h-screen bg-[#FDF6EE]">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-sm text-[#8C6535] hover:text-[#B08550] transition-colors"
        >
          <ArrowLeft size={15} />
          Back to shop
        </button>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Image area */}
          <div className="sticky top-24">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#F4E8D5] to-[#EDD9BC] aspect-square flex items-center justify-center shadow-xl border border-[#EDD9BC]">
              <span className="text-[10rem] select-none">
                {CATEGORY_EMOJI[product.category] ?? "💎"}
              </span>
              {product.badge && (
                <span
                  className={`absolute top-5 left-5 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full ${
                    BADGE_COLORS[product.badge] ?? "bg-[#B08550] text-white"
                  }`}
                >
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggle(product.id)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className="absolute top-5 right-5 p-3 rounded-full bg-white/80 backdrop-blur hover:bg-white shadow transition-colors"
              >
                <Heart
                  size={20}
                  className={wishlisted ? "fill-[#B08550] text-[#B08550]" : "text-[#C0A070]"}
                />
              </button>
            </div>

            {/* Guarantees */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { icon: <Package size={16} />, label: "Luxury Packaging" },
                { icon: <Truck size={16} />, label: "Free shipping $200+" },
                { icon: <RefreshCw size={16} />, label: "30-day returns" },
              ].map(({ icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-xl border border-[#EDD9BC] text-center"
                >
                  <span className="text-[#B08550]">{icon}</span>
                  <span className="text-[10px] text-[#5C3D2A] font-medium leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product info */}
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#8C6535] font-semibold mb-1">
                {product.category}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#2C1810] leading-tight">
                {product.name}
              </h1>

              {/* Rating summary */}
              <div className="flex items-center gap-3 mt-3">
                <Stars rating={Math.round(avgRating)} />
                <span className="text-sm text-[#5C3D2A]">
                  {avgRating.toFixed(1)} ({product.reviews.length} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#B08550]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-[#C0A070] line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-sm font-semibold text-[#8C6535] bg-[#8C6535]/10 px-2 py-0.5 rounded-full">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Long description */}
            <p className="text-[#5C3D2A] leading-relaxed text-sm sm:text-base">
              {product.longDescription}
            </p>

            {/* Material & weight */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl border border-[#EDD9BC] p-3">
                <p className="text-[10px] uppercase tracking-widest text-[#8C6535] font-semibold mb-0.5">Material</p>
                <p className="text-xs text-[#2C1810] font-medium">{product.material}</p>
              </div>
              <div className="bg-white rounded-xl border border-[#EDD9BC] p-3">
                <p className="text-[10px] uppercase tracking-widest text-[#8C6535] font-semibold mb-0.5">Weight</p>
                <p className="text-xs text-[#2C1810] font-medium">{product.weight}</p>
              </div>
            </div>

            {/* Color selector */}
            {product.colors.length > 1 && (
              <div>
                <p className="text-xs font-semibold text-[#2C1810] uppercase tracking-wide mb-2">
                  Color: <span className="font-normal normal-case tracking-normal text-[#5C3D2A]">{selectedColor ?? product.colors[0]}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                        (selectedColor ?? product.colors[0]) === c
                          ? "bg-[#B08550] text-white border-[#B08550]"
                          : "border-[#EDD9BC] text-[#5C3D2A] hover:border-[#B08550] hover:text-[#B08550]"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            {product.sizes && product.sizes[0] !== "One Size" && (
              <div>
                <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${sizeError ? "text-red-500" : "text-[#2C1810]"}`}>
                  {sizeError ? "Please select a size" : "Size"}
                  {selectedSize && (
                    <span className="font-normal normal-case tracking-normal text-[#5C3D2A] ml-1">: {selectedSize}</span>
                  )}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => { setSelectedSize(s); setSizeError(false); }}
                      className={`min-w-[2.5rem] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                        selectedSize === s
                          ? "bg-[#B08550] text-white border-[#B08550]"
                          : sizeError
                          ? "border-red-300 text-[#5C3D2A] hover:border-[#B08550]"
                          : "border-[#EDD9BC] text-[#5C3D2A] hover:border-[#B08550] hover:text-[#B08550]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4">
              {/* Quantity */}
              <div className="flex items-center gap-1 border border-[#EDD9BC] rounded-full px-3 py-2 bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  className="p-0.5 rounded-full text-[#5C3D2A] hover:text-[#B08550] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-[#2C1810]">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-0.5 rounded-full text-[#5C3D2A] hover:text-[#B08550] transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 font-semibold py-3 rounded-full text-sm transition-all duration-200 shadow-md ${
                  addedFlash
                    ? "bg-[#6B8049] text-white"
                    : "bg-[#B08550] hover:bg-[#8C6535] text-white"
                }`}
              >
                <ShoppingBag size={16} />
                {addedFlash ? "Added to Bag!" : "Add to Bag"}
              </button>

              <button
                onClick={() => toggle(product.id)}
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`p-3 rounded-full border transition-all duration-200 ${
                  wishlisted
                    ? "border-[#B08550] bg-[#B08550]/10 text-[#B08550]"
                    : "border-[#EDD9BC] text-[#C0A070] hover:border-[#B08550] hover:text-[#B08550]"
                }`}
              >
                <Heart size={18} className={wishlisted ? "fill-[#B08550]" : ""} />
              </button>
            </div>

            {/* Stock note */}
            {product.stock <= 5 && (
              <p className="text-xs text-[#8C6535] font-medium">
                ⚠️ Only {product.stock} left in stock — order soon!
              </p>
            )}
          </div>
        </div>

        {/* Reviews section */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[#2C1810]">Customer Reviews</h2>
              <div className="flex items-center gap-2 mt-1">
                <Stars rating={Math.round(avgRating)} />
                <span className="text-sm text-[#5C3D2A]">
                  {avgRating.toFixed(1)} out of 5 · {product.reviews.length} reviews
                </span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
