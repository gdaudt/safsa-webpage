import { useState } from "react";
import { Mail, ArrowRight, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  }

  return (
    <section className="py-20 bg-[#F4E8D5]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#B08550]/10 border border-[#B08550]/30 text-[#B08550]">
          <Mail size={26} />
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-[#2C1810]">
          Join the SAFSA Circle
        </h2>
        <p className="text-[#5C3D2A] leading-relaxed max-w-lg mx-auto">
          Be the first to discover new collections, exclusive offers, and the
          stories behind each piece. No spam — only beauty.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 text-[#6B8049] font-semibold text-lg bg-[#6B8049]/10 border border-[#6B8049]/30 rounded-2xl px-8 py-5">
            <CheckCircle size={22} />
            Thank you! You're on the list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-full border border-[#EDD9BC] bg-white text-[#2C1810] placeholder-[#C0A070] focus:outline-none focus:ring-2 focus:ring-[#B08550]/40 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#B08550] hover:bg-[#8C6535] text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200 shadow-md hover:shadow-lg whitespace-nowrap text-sm"
            >
              Subscribe <ArrowRight size={15} />
            </button>
          </form>
        )}

        <p className="text-[10px] text-[#C0A070] uppercase tracking-wide">
          By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
