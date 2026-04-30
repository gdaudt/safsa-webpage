import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowLeft, Tag, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";

const CATEGORY_EMOJI = {
  Rings: "💍",
  Necklaces: "📿",
  Earrings: "✨",
  Bracelets: "⌚",
};

const PROMO_CODES = {
  SAFSA10: 0.10,
  WELCOME15: 0.15,
  JEWEL20: 0.20,
};

export default function OrderReview() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [openPromo, setOpenPromo] = useState(false);

  const shipping = cartTotal >= 200 ? 0 : 9.90;
  const discount = appliedPromo ? cartTotal * PROMO_CODES[appliedPromo] : 0;
  const orderTotal = cartTotal - discount + shipping;

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try SAFSA10, WELCOME15, or JEWEL20.");
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDF6EE] flex flex-col items-center justify-center gap-4 px-4">
        <span className="text-7xl">🛍️</span>
        <p className="text-xl font-bold text-[#2C1810]">Your bag is empty</p>
        <p className="text-sm text-[#8C6535]">Add some beautiful pieces to continue</p>
        <button
          onClick={() => navigate("/")}
          className="mt-2 bg-[#B08550] text-white font-semibold px-8 py-3 rounded-full text-sm hover:bg-[#8C6535] transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4E8D5]">
      {/* Header bar */}
      <div className="bg-[#FDF6EE] border-b border-[#EDD9BC] py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-1.5 text-sm text-[#8C6535] hover:text-[#B08550] transition-colors"
          >
            <ArrowLeft size={15} />
            Continue shopping
          </button>
          <span className="text-[#EDD9BC]">|</span>
          <h1 className="text-base font-bold text-[#2C1810]">Review Your Order</h1>
        </div>
      </div>

      {/* Progress steps */}
      <div className="bg-[#FDF6EE] border-b border-[#EDD9BC] py-3 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-2 text-xs font-semibold">
          <span className="text-[#B08550] underline underline-offset-2">1. Review</span>
          <span className="text-[#EDD9BC] mx-1">——</span>
          <span className="text-[#C0A070]">2. Payment</span>
          <span className="text-[#EDD9BC] mx-1">——</span>
          <span className="text-[#C0A070]">3. Confirmation</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-3 gap-8 items-start">
        {/* Cart items — left/center */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-bold text-[#2C1810] text-lg mb-2">
            Your Items ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>

          {items.map((item) => (
            <div
              key={item.key}
              className="flex gap-4 bg-white rounded-2xl p-4 border border-[#EDD9BC] shadow-sm"
            >
              {/* Emoji */}
              <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#F4E8D5] to-[#EDD9BC] flex items-center justify-center text-4xl">
                {CATEGORY_EMOJI[item.product.category] ?? "💎"}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#2C1810] text-sm">{item.product.name}</p>
                <p className="text-xs text-[#8C6535] mt-0.5">
                  {item.color && <span>{item.color}</span>}
                  {item.color && item.size && <span> · </span>}
                  {item.size && <span>Size {item.size}</span>}
                </p>
                <p className="text-xs text-[#C0A070] mt-0.5">{item.product.material}</p>

                <div className="flex items-center justify-between mt-3">
                  {/* Qty */}
                  <div className="flex items-center gap-1.5 border border-[#EDD9BC] rounded-full px-2.5 py-1 bg-[#FDF6EE]">
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease"
                      className="text-[#5C3D2A] hover:text-[#B08550] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="w-5 text-center text-xs font-semibold text-[#2C1810]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label="Increase"
                      className="text-[#5C3D2A] hover:text-[#B08550] transition-colors"
                    >
                      <Plus size={11} />
                    </button>
                  </div>

                  <span className="font-bold text-[#B08550]">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.key)}
                    aria-label="Remove"
                    className="text-[#C0A070] hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Promo code */}
          <div className="bg-white rounded-2xl border border-[#EDD9BC] overflow-hidden">
            <button
              onClick={() => setOpenPromo((v) => !v)}
              className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-[#5C3D2A] hover:bg-[#FDF6EE] transition-colors"
            >
              <span className="flex items-center gap-2">
                <Tag size={15} className="text-[#B08550]" />
                {appliedPromo ? `Promo: ${appliedPromo} applied ✓` : "Have a promo code?"}
              </span>
              <ChevronDown
                size={16}
                className={`text-[#C0A070] transition-transform duration-200 ${openPromo ? "rotate-180" : ""}`}
              />
            </button>
            {openPromo && (
              <div className="px-5 pb-4 space-y-2 border-t border-[#EDD9BC]">
                <div className="flex gap-2 mt-3">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => { setPromoInput(e.target.value); setPromoError(""); }}
                    placeholder="Enter code…"
                    className="flex-1 border border-[#EDD9BC] rounded-full px-4 py-2 text-sm text-[#2C1810] bg-[#FDF6EE] outline-none focus:border-[#B08550] transition-colors"
                  />
                  <button
                    onClick={applyPromo}
                    className="bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold px-5 py-2 rounded-full text-sm transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-xs text-red-500">{promoError}</p>}
                {appliedPromo && (
                  <p className="text-xs text-[#6B8049] font-medium">
                    🎉 {Math.round(PROMO_CODES[appliedPromo] * 100)}% discount applied!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Order summary — right column */}
        <div className="lg:sticky lg:top-24 bg-white rounded-2xl border border-[#EDD9BC] shadow-sm overflow-hidden">
          <div className="p-5 border-b border-[#EDD9BC]">
            <h2 className="font-bold text-[#2C1810]">Order Summary</h2>
          </div>
          <div className="p-5 space-y-3">
            <div className="flex justify-between text-sm text-[#5C3D2A]">
              <span>Subtotal</span>
              <span className="font-medium text-[#2C1810]">${cartTotal.toFixed(2)}</span>
            </div>
            {appliedPromo && (
              <div className="flex justify-between text-sm text-[#6B8049]">
                <span>Discount ({Math.round(PROMO_CODES[appliedPromo] * 100)}%)</span>
                <span>−${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-[#5C3D2A]">
              <span>Shipping</span>
              <span className={shipping === 0 ? "text-[#6B8049] font-medium" : "font-medium text-[#2C1810]"}>
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            {cartTotal < 200 && (
              <p className="text-[10px] text-[#8C6535]">
                Add ${(200 - cartTotal).toFixed(2)} more for free shipping
              </p>
            )}
            <div className="border-t border-[#EDD9BC] pt-3 flex justify-between font-bold text-[#2C1810]">
              <span>Total</span>
              <span className="text-[#B08550] text-lg">${orderTotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="px-5 pb-5">
            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold py-3 rounded-full text-sm transition-colors shadow-md"
            >
              Proceed to Payment →
            </button>
            <p className="text-center text-[10px] text-[#C0A070] mt-3">
              🔒 Secure checkout — SSL encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
