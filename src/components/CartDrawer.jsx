import { X, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const CATEGORY_EMOJI = {
  Rings: "💍",
  Necklaces: "📿",
  Earrings: "✨",
  Bracelets: "⌚",
};

export default function CartDrawer({ open, onClose }) {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  function handleCheckout() {
    onClose();
    navigate("/cart");
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[#FDF6EE] shadow-2xl flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#EDD9BC]">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#B08550]" />
            <h2 className="font-bold text-[#2C1810] text-lg">
              Your Bag
              {items.length > 0 && (
                <span className="ml-2 text-sm font-normal text-[#8C6535]">
                  ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-full hover:bg-[#EDD9BC]/60 text-[#5C3D2A] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
              <span className="text-6xl">🛍️</span>
              <p className="text-[#5C3D2A] font-medium">Your bag is empty</p>
              <p className="text-sm text-[#8C6535]">
                Add some beautiful pieces to get started
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 bg-white rounded-2xl p-4 border border-[#EDD9BC]"
              >
                {/* Emoji thumbnail */}
                <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#F4E8D5] to-[#EDD9BC] flex items-center justify-center text-3xl">
                  {CATEGORY_EMOJI[item.product.category] ?? "💎"}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[#2C1810] text-sm line-clamp-1">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-[#8C6535] mt-0.5">
                    {item.color && <span>{item.color}</span>}
                    {item.color && item.size && <span> · </span>}
                    {item.size && <span>Size {item.size}</span>}
                  </p>
                  <p className="text-[#B08550] font-semibold text-sm mt-1">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>

                  {/* Qty controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      disabled={item.quantity <= 1}
                      className="w-6 h-6 rounded-full border border-[#EDD9BC] flex items-center justify-center text-[#5C3D2A] hover:border-[#B08550] hover:text-[#B08550] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="text-xs font-semibold text-[#2C1810] w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-6 h-6 rounded-full border border-[#EDD9BC] flex items-center justify-center text-[#5C3D2A] hover:border-[#B08550] hover:text-[#B08550] transition-colors"
                    >
                      <Plus size={11} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.key)}
                  aria-label="Remove item"
                  className="self-start p-1.5 rounded-full text-[#C0A070] hover:text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#EDD9BC] space-y-4 bg-white">
            <div className="flex justify-between text-sm text-[#5C3D2A]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#2C1810]">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-[#5C3D2A]">
              <span>Shipping</span>
              <span className="text-[#6B8049] font-medium">
                {cartTotal >= 200 ? "Free" : "$9.90"}
              </span>
            </div>
            {cartTotal < 200 && (
              <p className="text-xs text-[#8C6535] text-center">
                Add ${(200 - cartTotal).toFixed(2)} more for free shipping
              </p>
            )}
            <button
              onClick={handleCheckout}
              className="w-full bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold py-3 rounded-full text-sm transition-colors shadow-md"
            >
              Review Order →
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
