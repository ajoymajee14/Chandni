import React from 'react';
import { CATEGORIES } from '../data/storeData';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Category } from '../types';

interface CategorySectionProps {
  onSelectCategory: (categoryId: string) => void;
}

export const CategorySection: React.FC<CategorySectionProps> = ({ onSelectCategory }) => {
  const getCategoryEmoji = (id: string) => {
    switch (id) {
      case 'women': return '👗';
      case 'men': return '👔';
      case 'kids': return '👕';
      case 'traditional': return '🥻';
      case 'casual': return '👚';
      case 'party': return '✨';
      default: return '🛍️';
    }
  };

  return (
    <section id="categories" className="py-16 sm:py-20 bg-[#FDFCF0] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#D4AF37]/30 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#800000]">
              CATEGORY DIRECTORY
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#800000] tracking-tight">
              Clothing Categories
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#555] max-w-md uppercase tracking-wider">
            All Types Clothes Store in Rajajipuram, Lucknow • Women, Men, Kids & Occasion Wear
          </p>
        </div>

        {/* 6 Category Cards Grid with Editorial Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4AF37]/30">
          {CATEGORIES.map((cat: Category) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className="border-b border-r border-[#D4AF37]/30 bg-[#FDFCF0] hover:bg-white transition-all duration-300 flex flex-col justify-between group cursor-pointer overflow-hidden p-6 sm:p-8 relative"
            >
              {/* Category Top: Emoji, Badge & Image */}
              <div className="space-y-4">
                
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl">{getCategoryEmoji(cat.id)}</span>
                  {cat.badge && (
                    <span className="text-[10px] font-mono font-bold text-[#800000] bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-2.5 py-0.5 uppercase tracking-wider">
                      {cat.badge}
                    </span>
                  )}
                </div>

                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#F5F1E6] border border-[#D4AF37]/20">
                  <img
                    src={cat.image}
                    alt={`${cat.name} - Chandni Garment Lucknow`}
                    className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  {cat.hindiName && (
                    <span className="absolute bottom-2.5 left-2.5 text-[11px] font-serif text-white bg-[#800000]/80 px-2 py-0.5">
                      {cat.hindiName}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#800000] group-hover:text-[#670000] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#555] mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                {/* Popular items pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cat.popularItems.slice(0, 3).map((item, idx) => (
                    <span
                      key={idx}
                      className="text-[10.5px] font-mono px-2 py-0.5 bg-[#F5F1E6] text-[#333] border border-[#D4AF37]/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>

              </div>

              {/* Action: View Collection Button */}
              <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#800000]">
                <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1.5">
                  View Collection <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-mono text-[10px] text-[#D4AF37]">EXPLORE</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
