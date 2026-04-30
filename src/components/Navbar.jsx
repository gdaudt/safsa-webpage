import { useState } from "react";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar({ onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const links = ["Collections", "New Arrivals", "Sale", "About", "Contact"];

  return (
    <header className="sticky top-0 z-50 bg-[#FDF6EE]/95 backdrop-blur-sm border-b border-[#EDD9BC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button onClick={() => navigate("/")} className="flex items-center gap-2 group">
            <img src="/brand.png" alt="SAFSA Jewellery" className="h-10 md:h-14 object-contain" />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="text-sm font-medium tracking-wide text-[#5C3D2A] hover:text-[#B08550] transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {searchOpen ? (
              <div className="flex items-center gap-2 bg-[#EDD9BC]/50 rounded-full px-3 py-1.5">
                <Search size={16} className="text-[#8C6535]" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search pieces…"
                  className="bg-transparent text-sm text-[#2C1810] placeholder-[#C0A070] outline-none w-40"
                  onBlur={() => setSearchOpen(false)}
                />
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="p-2 rounded-full text-[#5C3D2A] hover:text-[#B08550] hover:bg-[#EDD9BC]/50 transition-colors duration-200"
              >
                <Search size={20} />
              </button>
            )}

            <button
              onClick={onOpenCart}
              aria-label="Cart"
              className="relative p-2 rounded-full text-[#5C3D2A] hover:text-[#B08550] hover:bg-[#EDD9BC]/50 transition-colors duration-200"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#B08550] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="md:hidden p-2 rounded-full text-[#5C3D2A] hover:text-[#B08550] hover:bg-[#EDD9BC]/50 transition-colors duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FDF6EE] border-t border-[#EDD9BC] px-4 py-4">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#5C3D2A] hover:text-[#B08550] transition-colors duration-200 py-1"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
