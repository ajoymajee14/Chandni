import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Navigation } from 'lucide-react';
import { STORE_CONFIG, CATEGORIES } from '../data/storeData';

interface FooterProps {
  onCategoryClick: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onCategoryClick }) => {
  const quickLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Clothing Categories', href: '#categories' },
    { label: 'Featured Collection', href: '#collection' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact & Location', href: '#contact' },
  ];

  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-24 sm:pb-14 border-t-4 border-[#800000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand Info & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <div className="text-2xl font-serif font-bold tracking-tighter text-white uppercase">
                CHANDNI <span className="text-[#D4AF37]">GARMENT</span>
              </div>
              <p className="text-[10px] font-mono text-[#D4AF37] tracking-[0.2em] uppercase mt-1">
                Rajajipuram • Lucknow, Uttar Pradesh
              </p>
            </div>

            <p className="text-xs text-white/70 leading-relaxed font-light">
              Chandni Garment is your premier family clothing store in Rajajipuram, Lucknow. Handcrafted Lucknowi Chikankari, festive sarees, bridal wear, men’s kurtas, and daily casuals at unmatched prices.
            </p>

            {/* Quick WhatsApp button */}
            <div className="pt-1">
              <a
                href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#128C7E] hover:bg-[#0f7267] text-white font-bold text-xs uppercase tracking-widest transition-colors shadow-xs"
                id="footer-wa-btn"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp: +91 87870 82446</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-mono uppercase tracking-wider text-white/70">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#D4AF37] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Clothing Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              Categories
            </h4>
            <ul className="space-y-2 text-xs font-mono uppercase tracking-wider text-white/70">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onCategoryClick(cat.id);
                      const el = document.getElementById('collection');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#D4AF37] transition-colors text-left py-0.5 cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Store Location Info (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              Store Contact
            </h4>
            
            <div className="space-y-2 text-xs font-mono text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Rajajipuram, Lucknow, Uttar Pradesh 226017</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <a href={`tel:${STORE_CONFIG.rawPhone}`} className="hover:text-[#D4AF37] font-bold">
                  +91 87870 82446
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{STORE_CONFIG.timing}</span>
              </div>

              <div className="pt-2">
                <a
                  href={STORE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4AF37] hover:underline uppercase tracking-wider"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Get GPS Directions ↗</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar matching design theme */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono font-bold uppercase tracking-widest text-white/60">
          <div>© 2026 Chandni Garment. All Rights Reserved.</div>
          <div className="flex gap-6 text-white/40">
            <span>Rajajipuram, Lucknow</span>
            <span>•</span>
            <span>All Types Clothes Store</span>
            <span>•</span>
            <span>Uttar Pradesh</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
