import React from 'react';
import { ShoppingBag, MessageCircle, Phone, Sparkles, MapPin, CheckCircle2, ChevronRight, Clock } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

interface HeroProps {
  onShopNowClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNowClick }) => {
  return (
    <section id="hero" className="border-b border-[#D4AF37]/30 bg-[#FDFCF0] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Left Column: Bold Maroon Hero Block (7 cols) */}
        <div className="lg:col-span-7 bg-[#800000] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden">
          
          {/* Giant Background Monogram Watermark */}
          <div className="absolute -top-6 -left-6 text-[180px] sm:text-[240px] font-serif font-black text-[#D4AF37]/5 leading-none select-none pointer-events-none">
            CG
          </div>

          <div className="relative z-10 space-y-6">
            
            {/* Top Subtitle & Tagline */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-[0.25em] text-[#D4AF37]">
                <span>RAJAJIPURAM'S PREMIER CLOTHING STORE</span>
              </div>
              <p className="text-[#D4AF37] font-serif italic text-xl sm:text-2xl pt-1">
                “Fashion for Every Style, Every Occasion”
              </p>
            </div>

            {/* Giant Bold Serif Title */}
            <h1 className="text-white text-5xl sm:text-7xl lg:text-8xl font-serif font-bold leading-[0.92] tracking-tight">
              Chandni<br />
              <span className="text-[#D4AF37]">Garment</span>
            </h1>

            {/* Description */}
            <p className="text-white/85 text-base sm:text-lg max-w-lg font-light leading-relaxed">
              Discover stylish and comfortable clothing for the whole family at Chandni Garment, Rajajipuram, Lucknow. Explore authentic Lucknowi Chikankari, festive sarees, bridal lehengas, men’s ethnic wear, and daily casuals.
            </p>

            {/* Bold Theme CTA Buttons */}
            <div className="flex flex-wrap gap-3.5 pt-4">
              
              {/* Button 1: Shop Now */}
              <button
                type="button"
                onClick={onShopNowClick}
                className="bg-[#D4AF37] text-[#800000] px-7 py-3.5 font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors cursor-pointer flex items-center gap-2 shadow-sm"
                id="hero-shop-now-btn"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </button>

              {/* Button 2: WhatsApp Us */}
              <a
                href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/50 text-white px-7 py-3.5 font-bold uppercase text-xs tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2"
                id="hero-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Us</span>
              </a>

              {/* Button 3: Call Now */}
              <a
                href={`tel:${STORE_CONFIG.rawPhone}`}
                className="border border-[#D4AF37]/80 text-[#D4AF37] px-6 py-3.5 font-bold uppercase text-xs tracking-widest hover:bg-[#D4AF37] hover:text-[#800000] transition-colors flex items-center gap-2"
                id="hero-call-now-btn"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>

            </div>

          </div>

          {/* Bottom Editorial Strip */}
          <div className="relative z-10 pt-10 mt-8 border-t border-white/15 flex flex-wrap gap-4 sm:gap-8 text-white/60 text-[10.5px] font-bold uppercase tracking-[0.2em]">
            <span>Est. Rajajipuram</span>
            <span>•</span>
            <span>All Family Wear</span>
            <span>•</span>
            <span>Lucknowi Chikankari</span>
            <span>•</span>
            <span>Affordable Luxury</span>
          </div>

        </div>

        {/* Right Column: Editorial Visual Grid & Quick Store Summary (5 cols) */}
        <div className="lg:col-span-5 flex flex-col bg-[#FDFCF0]">
          
          {/* Visual Showcase Card with High-Res Fashion Visual */}
          <div className="relative h-72 sm:h-80 lg:h-96 overflow-hidden border-b border-l border-[#D4AF37]/30 bg-[#F5F1E6] group">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85"
              alt="Chandni Garment Fashion in Lucknow"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
            
            {/* Top Badge */}
            <div className="absolute top-4 left-4">
              <span className="bg-[#800000] text-white text-[10px] font-mono font-bold px-3 py-1 uppercase tracking-widest border border-[#D4AF37]/50">
                LATEST 2026 ARRIVALS
              </span>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">
                Women • Men • Kids • Traditional
              </p>
              <h3 className="font-serif text-lg font-bold">
                Exclusive Lucknowi & Modern Apparel
              </h3>
            </div>
          </div>

          {/* Store Quick Summary Card from Theme */}
          <div className="p-6 sm:p-8 bg-[#F5F1E6] border-l border-[#D4AF37]/30 flex-1 flex flex-col justify-between space-y-4">
            
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[#800000] font-serif text-sm font-bold uppercase tracking-widest">
                  Visit Our Store
                </h4>
                <span className="text-[10px] font-mono font-bold text-[#800000] bg-[#D4AF37]/30 px-2 py-0.5 rounded">
                  OPEN TODAY
                </span>
              </div>

              <div className="space-y-3 text-[#1A1A1A]">
                <p className="text-xs flex items-start gap-2.5 leading-snug">
                  <span className="text-[#800000] font-bold text-sm">📍</span>
                  <span><strong>Rajajipuram</strong>, Lucknow, Uttar Pradesh 226017</span>
                </p>
                
                <p className="text-xs flex items-center gap-2.5 font-mono">
                  <span className="text-[#800000] font-bold text-sm">📞</span>
                  <a href={`tel:${STORE_CONFIG.rawPhone}`} className="hover:text-[#800000] font-bold">
                    +91 87870 82446
                  </a>
                </p>

                <p className="text-xs flex items-center gap-2.5">
                  <span className="text-[#800000] font-bold text-sm">🕒</span>
                  <span className="text-[#555]">{STORE_CONFIG.timing}</span>
                </p>

                <p className="text-xs flex items-center gap-2.5 font-bold text-[#800000] pt-1">
                  <span className="text-[#D4AF37] text-sm">💬</span>
                  <span>Chat with us on WhatsApp for size & price check!</span>
                </p>
              </div>
            </div>

            {/* Quick WhatsApp Action button styled per design theme */}
            <a
              href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent('Hello Chandni Garment, I want to inquire about your collection.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#128C7E] hover:bg-[#0f7267] text-white text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-xs transition-colors"
              id="hero-quick-wa-btn"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Enquire on WhatsApp</span>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};
