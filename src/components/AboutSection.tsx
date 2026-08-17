import React from 'react';
import { Phone, MessageCircle, Star, Sparkles, CheckCircle } from 'lucide-react';
import { STORE_CONFIG, TESTIMONIALS } from '../data/storeData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F5F1E6] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Main About Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Story & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#800000]">
              OUR STORY & VISION
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#800000] tracking-tight leading-tight">
              About Chandni Garment
            </h2>

            <p className="text-base sm:text-lg text-[#1A1A1A] leading-relaxed font-light">
              Located in <strong>Rajajipuram, Lucknow</strong>, Chandni Garment is a premier clothing destination dedicated to bringing fashionable, comfortable, and top-quality apparel for all age groups and occasions.
            </p>

            <p className="text-xs sm:text-sm text-[#555] leading-relaxed font-mono">
              From authentic handcrafted Lucknowi Chikankari, festive sarees, and grand bridal lehengas to handsome men’s kurta pajamas, sharp formal shirts, cute kids’ dresses, and breezy daily casuals — we offer a complete one-stop wardrobe at honest, transparent rates.
            </p>

            {/* Core Values Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#FDFCF0] border border-[#D4AF37]/30 space-y-1">
                <p className="font-serif font-bold text-sm text-[#800000] flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#D4AF37]" /> All Age Groups
                </p>
                <p className="text-xs text-[#555]">
                  From newborn toddler wear to elders' pure cotton clothing.
                </p>
              </div>

              <div className="p-4 bg-[#FDFCF0] border border-[#D4AF37]/30 space-y-1">
                <p className="font-serif font-bold text-sm text-[#800000] flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#D4AF37]" /> Lucknow Heritage
                </p>
                <p className="text-xs text-[#555]">
                  Deep-rooted in Lucknow’s rich textile culture and hospitable service.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${STORE_CONFIG.rawPhone}`}
                className="px-6 py-3.5 bg-[#800000] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#670000] transition-colors flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Call Store (+91 87870 82446)</span>
              </a>

              <a
                href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent('Hello Chandni Garment, I want to learn more about your store.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#128C7E] text-white font-bold text-xs uppercase tracking-widest hover:bg-[#0f7267] transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visual Collage */}
          <div className="lg:col-span-5">
            <div className="relative border-2 border-[#D4AF37] p-2 bg-[#FDFCF0]">
              <div className="overflow-hidden bg-[#F5F1E6]">
                <img
                  src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80"
                  alt="Clothing shopping experience at Chandni Garment"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                  loading="lazy"
                />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute -bottom-5 -left-4 sm:left-4 p-4 bg-[#800000] text-white border border-[#D4AF37] shadow-xl max-w-xs">
                <p className="font-mono text-xs text-[#D4AF37] font-bold uppercase tracking-wider">
                  FAMILY STORE IN LUCKNOW
                </p>
                <p className="font-serif text-sm font-bold text-white mt-0.5">
                  100% Quality & Customer Satisfaction
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Customer Testimonials Section */}
        <div className="pt-10 border-t border-[#D4AF37]/30">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
            <div>
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#800000]">
                TESTIMONIALS
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#800000]">
                Customer Reviews
              </h3>
            </div>
            <p className="text-xs font-mono text-[#666]">
              Real feedback from shoppers across Lucknow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 bg-[#FDFCF0] border border-[#D4AF37]/30 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-[#333] italic font-serif leading-relaxed">
                    “{t.comment}”
                  </p>
                </div>

                <div className="pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-bold text-[#800000]">{t.name}</h5>
                    <p className="text-[10.5px] font-mono text-[#777]">{t.area}</p>
                  </div>
                  <span className="text-[9.5px] font-mono font-bold text-[#128C7E] uppercase">
                    VERIFIED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
