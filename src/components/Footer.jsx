import { Share2, MessageSquareShare, Globe, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Shop: ["Rings", "Necklaces", "Earrings", "Bracelets", "New Arrivals", "Sale"],
  Help: ["FAQ", "Shipping & Returns", "Size Guide", "Care Instructions", "Track Order"],
  Company: ["Our Story", "Sustainability", "Careers", "Press", "Affiliates"],
};

export default function Footer() {
  return (
    <footer className="bg-[#2C1810] text-[#EDD9BC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-4">
            <img
              src="/brand.png"
              alt="SAFSA Jewellery"
              className="h-12 object-contain brightness-150 opacity-90"
            />
            <p className="text-sm text-[#C0A070] leading-relaxed max-w-xs">
              Handcrafted jewels celebrating life's most precious moments. Made
              with love, ethically sourced, timelessly elegant.
            </p>
            {/* Contact */}
            <div className="space-y-2 text-sm text-[#C0A070]">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#B08550]" />
                <span>hello@safsajewellery.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#B08550]" />
                <span>+1 (555) 234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[#B08550]" />
                <span>123 Golden Ave, Artisan District</span>
              </div>
            </div>
            {/* Socials */}
            <div className="flex gap-3 pt-2">
              {[
                { Icon: Globe, label: "Instagram" },
                { Icon: MessageSquareShare, label: "Facebook" },
                { Icon: Share2, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[#5C3D2A] flex items-center justify-center text-[#C0A070] hover:border-[#B08550] hover:text-[#B08550] transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-bold text-[#F4E8D5] text-sm uppercase tracking-widest mb-4">
                {group}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#C0A070] hover:text-[#EDD9BC] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#3E2516] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8C6535]">
          <p>© 2026 SAFSA Jewellery. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[#C0A070] transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-[#C0A070] transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-[#C0A070] transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
