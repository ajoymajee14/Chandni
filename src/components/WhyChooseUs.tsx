import React from 'react';
import { LayoutGrid, Sparkles, ShieldCheck, Tag, Users, HeartHandshake } from 'lucide-react';
import { WHY_CHOOSE_US, STORE_CONFIG } from '../data/storeData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutGrid':
        return <LayoutGrid className="w-5 h-5 text-[#D4AF37]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />;
      case 'Tag':
        return <Tag className="w-5 h-5 text-[#D4AF37]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#D4AF37]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#D4AF37]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#D4AF37]" />;
    }
  };

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-[#FDFCF0] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#D4AF37]/30 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#800000]">
              WHY SHOP WITH US
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#800000] tracking-tight">
              Why Choose Chandni Garment
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#555] max-w-md uppercase tracking-wider">
            Premium fabrics, fair rates, full family range & genuine Lucknow craftsmanship
          </p>
        </div>

        {/* 6 Grid Cards with Crisp Editorial Borders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4AF37]/30">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={item.id}
              className="p-8 border-b border-r border-[#D4AF37]/30 bg-[#FDFCF0] hover:bg-white transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 bg-[#800000] border border-[#D4AF37]/40 flex items-center justify-center shadow-xs">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-xl font-bold text-[#800000]/30 group-hover:text-[#800000] transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#1A1A1A] group-hover:text-[#800000] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#555] mt-2.5 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#800000]">
                <span>QUALITY ASSURED</span>
                <span>• LUCKNOW, UP</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner callout */}
        <div className="mt-12 p-6 sm:p-8 bg-[#800000] text-white border border-[#D4AF37]/50 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl font-bold text-[#D4AF37]">
              Need custom size advice or looking for a specific design?
            </h4>
            <p className="text-xs sm:text-sm text-white/80 font-mono">
              Visit our Rajajipuram store or message us on WhatsApp with photos or sizing queries.
            </p>
          </div>

          <a
            href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent('Hello Chandni Garment, I want assistance with outfits and sizing.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 bg-[#D4AF37] text-[#800000] font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
          >
            WhatsApp Support
          </a>
        </div>

      </div>
    </section>
  );
};
