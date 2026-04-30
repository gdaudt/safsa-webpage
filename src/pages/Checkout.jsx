import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Lock, CheckCircle } from "lucide-react";
import { useCart } from "../context/CartContext";

const CATEGORY_EMOJI = {
  Rings: "💍",
  Necklaces: "📿",
  Earrings: "✨",
  Bracelets: "⌚",
};

function Field({ label, id, type = "text", placeholder, value, onChange, error, maxLength, pattern }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs font-semibold text-[#2C1810] uppercase tracking-wide">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        pattern={pattern}
        className={`border rounded-xl px-4 py-2.5 text-sm text-[#2C1810] bg-[#FDF6EE] outline-none transition-colors ${
          error ? "border-red-400 focus:border-red-400" : "border-[#EDD9BC] focus:border-[#B08550]"
        }`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function formatCardNumber(raw) {
  return raw
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})/g, "$1 ")
    .trim();
}

function formatExpiry(raw) {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  return digits;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, cartTotal, clearCart } = useCart();

  const shipping = cartTotal >= 200 ? 0 : 9.90;
  const orderTotal = cartTotal + shipping;

  // Form state
  const [form, setForm] = useState({
    firstName: "", lastName: "",
    email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "United States",
    cardName: "", cardNumber: "", expiry: "", cvv: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderNum] = useState(
    () => `SAFSA-${Math.floor(100000 + Math.random() * 900000)}`
  );

  function set(field) {
    return (e) => {
      let val = e.target.value;
      if (field === "cardNumber") val = formatCardNumber(val);
      if (field === "expiry") val = formatExpiry(val);
      if (field === "cvv") val = val.replace(/\D/g, "").slice(0, 4);
      setForm((f) => ({ ...f, [field]: val }));
      setErrors((er) => ({ ...er, [field]: "" }));
    };
  }

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim()) e.lastName = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.zip.trim()) e.zip = "Required";
    if (!form.cardName.trim()) e.cardName = "Required";
    if (form.cardNumber.replace(/\s/g, "").length !== 16) e.cardNumber = "Enter a valid 16-digit card number";
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = "Format MM/YY";
    if (form.cvv.length < 3) e.cvv = "3–4 digits required";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      clearCart();
    }, 1800);
  }

  // ---- Confirmation screen ----
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F4E8D5] flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-[#EDD9BC] shadow-xl p-10 max-w-md w-full text-center space-y-5">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-[#6B8049]/10 flex items-center justify-center">
              <CheckCircle size={44} className="text-[#6B8049]" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#2C1810]">Order Confirmed! 🎉</h1>
            <p className="text-sm text-[#5C3D2A] mt-2 leading-relaxed">
              Thank you, {form.firstName}! Your order <span className="font-bold text-[#B08550]">{orderNum}</span> has been placed successfully.
            </p>
          </div>
          <div className="bg-[#F4E8D5] rounded-xl p-4 text-sm text-[#5C3D2A] space-y-1">
            <p>A confirmation email will be sent to</p>
            <p className="font-semibold text-[#2C1810]">{form.email}</p>
            <p className="text-xs text-[#8C6535] mt-2">Estimated delivery: 3–5 business days</p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="w-full bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold py-3 rounded-full text-sm transition-colors"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FDF6EE] flex flex-col items-center justify-center gap-4">
        <span className="text-7xl">🛍️</span>
        <p className="font-bold text-[#2C1810] text-lg">Your bag is empty</p>
        <button onClick={() => navigate("/")} className="bg-[#B08550] text-white font-semibold px-8 py-3 rounded-full text-sm hover:bg-[#8C6535] transition-colors">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4E8D5]">
      {/* Header */}
      <div className="bg-[#FDF6EE] border-b border-[#EDD9BC] py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <button onClick={() => navigate("/cart")} className="inline-flex items-center gap-1.5 text-sm text-[#8C6535] hover:text-[#B08550] transition-colors">
            <ArrowLeft size={15} />
            Back to review
          </button>
          <span className="text-[#EDD9BC]">|</span>
          <h1 className="text-base font-bold text-[#2C1810]">Secure Checkout</h1>
          <Lock size={14} className="text-[#6B8049]" />
        </div>
      </div>

      {/* Progress */}
      <div className="bg-[#FDF6EE] border-b border-[#EDD9BC] py-3 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-center gap-2 text-xs font-semibold">
          <span className="text-[#C0A070]">1. Review</span>
          <span className="text-[#EDD9BC] mx-1">——</span>
          <span className="text-[#B08550] underline underline-offset-2">2. Payment</span>
          <span className="text-[#EDD9BC] mx-1">——</span>
          <span className="text-[#C0A070]">3. Confirmation</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-3 gap-8 items-start">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-8" noValidate>
          {/* Shipping info */}
          <div className="bg-white rounded-2xl border border-[#EDD9BC] p-6 space-y-5">
            <h2 className="font-bold text-[#2C1810] text-base flex items-center gap-2">
              <span className="text-[#B08550]">📦</span> Shipping Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="First Name" id="firstName" placeholder="Sofia" value={form.firstName} onChange={set("firstName")} error={errors.firstName} />
              <Field label="Last Name" id="lastName" placeholder="Santos" value={form.lastName} onChange={set("lastName")} error={errors.lastName} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Email" id="email" type="email" placeholder="sofia@example.com" value={form.email} onChange={set("email")} error={errors.email} />
              <Field label="Phone (optional)" id="phone" type="tel" placeholder="+1 555 000 0000" value={form.phone} onChange={set("phone")} error={errors.phone} />
            </div>
            <Field label="Address" id="address" placeholder="123 Golden Avenue" value={form.address} onChange={set("address")} error={errors.address} />
            <div className="grid sm:grid-cols-3 gap-4">
              <Field label="City" id="city" placeholder="New York" value={form.city} onChange={set("city")} error={errors.city} />
              <Field label="State / Province" id="state" placeholder="NY" value={form.state} onChange={set("state")} error={errors.state} />
              <Field label="ZIP / Postal Code" id="zip" placeholder="10001" value={form.zip} onChange={set("zip")} error={errors.zip} />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="country" className="text-xs font-semibold text-[#2C1810] uppercase tracking-wide">Country</label>
              <select
                id="country"
                value={form.country}
                onChange={set("country")}
                className="border border-[#EDD9BC] rounded-xl px-4 py-2.5 text-sm text-[#2C1810] bg-[#FDF6EE] outline-none focus:border-[#B08550] transition-colors"
              >
                {["United States", "Canada", "United Kingdom", "Australia", "Brazil", "Germany", "France", "Other"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Payment info */}
          <div className="bg-white rounded-2xl border border-[#EDD9BC] p-6 space-y-5">
            <h2 className="font-bold text-[#2C1810] text-base flex items-center gap-2">
              <CreditCard size={18} className="text-[#B08550]" />
              Payment Details
            </h2>
            <p className="text-xs text-[#8C6535]">
              This is a demo — no real payment is processed. Use any test card number.
            </p>
            <Field label="Name on Card" id="cardName" placeholder="Sofia Santos" value={form.cardName} onChange={set("cardName")} error={errors.cardName} />
            <Field label="Card Number" id="cardNumber" placeholder="1234 5678 9012 3456" value={form.cardNumber} onChange={set("cardNumber")} error={errors.cardNumber} maxLength={19} />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Expiry Date" id="expiry" placeholder="MM/YY" value={form.expiry} onChange={set("expiry")} error={errors.expiry} maxLength={5} />
              <Field label="CVV" id="cvv" placeholder="•••" value={form.cvv} onChange={set("cvv")} error={errors.cvv} maxLength={4} />
            </div>

            {/* Card brand logos (decorative) */}
            <div className="flex items-center gap-3 pt-1">
              {["VISA", "MC", "AMEX", "DISC"].map((b) => (
                <span key={b} className="text-[9px] font-bold border border-[#EDD9BC] rounded px-1.5 py-0.5 text-[#C0A070]">
                  {b}
                </span>
              ))}
              <Lock size={13} className="ml-auto text-[#6B8049]" />
              <span className="text-[10px] text-[#6B8049] font-medium">SSL Secured</span>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#B08550] hover:bg-[#8C6535] disabled:bg-[#C0A070] text-white font-semibold py-4 rounded-full text-sm transition-colors shadow-md flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Processing…
              </>
            ) : (
              <>
                <Lock size={15} />
                Place Order · ${orderTotal.toFixed(2)}
              </>
            )}
          </button>
        </form>

        {/* Order summary sidebar */}
        <div className="lg:sticky lg:top-24 bg-white rounded-2xl border border-[#EDD9BC] shadow-sm overflow-hidden">
          <div className="p-5 border-b border-[#EDD9BC]">
            <h2 className="font-bold text-[#2C1810]">Order Summary</h2>
          </div>

          {/* Items mini-list */}
          <div className="divide-y divide-[#EDD9BC]">
            {items.map((item) => (
              <div key={item.key} className="flex items-center gap-3 px-5 py-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#F4E8D5] to-[#EDD9BC] flex items-center justify-center text-xl flex-shrink-0">
                  {CATEGORY_EMOJI[item.product.category] ?? "💎"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#2C1810] line-clamp-1">{item.product.name}</p>
                  <p className="text-[10px] text-[#8C6535]">Qty {item.quantity}</p>
                </div>
                <span className="text-xs font-bold text-[#B08550]">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="p-5 space-y-2 border-t border-[#EDD9BC]">
            <div className="flex justify-between text-sm text-[#5C3D2A]">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-[#5C3D2A]">
              <span>Shipping</span>
              <span className={shipping === 0 ? "text-[#6B8049] font-medium" : ""}>
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="border-t border-[#EDD9BC] pt-2 flex justify-between font-bold text-[#2C1810]">
              <span>Total</span>
              <span className="text-[#B08550]">${orderTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
