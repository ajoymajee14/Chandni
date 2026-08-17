import React from 'react';
import { Sparkles, MessageCircle, Crown, CheckCircle2 } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

export const ChikankariSpotlight: React.FC = () => {
  const chikankariPoints = [
    'Hand-embroidered shadow work (Bakhiya, Phanda & Murri stitches)',
    'Modal cotton, pure georgette, mulmul, and chanderi fabrics',
    'Subtle mukaish, badla, and pearl embellishments for festive events',
    'Authentic Lucknow artisan craftsmanship at fair local store prices'
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#800000] text-[#FDFCF0] border-b border-[#D4AF37]/30 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute top-0 right-0 text-[180px] font-serif font-black text-[#D4AF37]/5 leading-none select-none pointer-events-none">
        LUCKNOW
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Visual Collage */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none border-2 border-[#D4AF37] p-2 bg-[#800000]">
              <div className="relative overflow-hidden bg-black/40">
                <img
                  src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
                  alt="Authentic Lucknowi Chikankari at Chandni Garment"
                  className="w-full h-96 object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-[#800000]/90 border border-[#D4AF37]/50">
                  <div className="flex items-center gap-2.5">
                    <Crown className="w-5 h-5 text-[#D4AF37]" />
                    <div>
                      <p className="text-xs font-serif font-bold text-[#D4AF37] uppercase tracking-wider">
                        City of Nawabs Heritage
                      </p>
                      <p className="text-[10.5px] font-mono text-[#FDFCF0]/80">
                        Handcrafted Chikankari & Festive Attire
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Text & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LUCKNOW'S SIGNATURE TEXTILE ART</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
              Authentic Lucknowi Chikankari & Festive Attire
            </h2>

            <p className="text-white/85 text-sm sm:text-base font-light leading-relaxed">
              Experience the grace of Lucknow’s signature Chikankari needlework at Chandni Garment. Whether you're dressing for a grand Nawabi wedding, family ceremony, or looking for breezy everyday ethnic suits, our Rajajipuram store brings you the finest selections in pastel hues and rich jewel tones.
            </p>

            <div className="space-y-2.5 pt-2">
              {chikankariPoints.map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#FDFCF0]/90 font-mono">{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent('Hello Chandni Garment, I want to see your Lucknowi Chikankari and festive collection.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#D4AF37] hover:bg-white text-[#800000] font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2 shadow-xs"
                id="chikankari-wa-btn"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Inquire Chikankari on WhatsApp</span>
              </a>

              <a
                href={`tel:${STORE_CONFIG.rawPhone}`}
                className="px-6 py-3.5 border border-white/50 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-widest transition-colors"
                id="chikankari-call-btn"
              >
                <span>Call: +91 87870 82446</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
