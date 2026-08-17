import React, { useState } from 'react';
import { PRODUCTS, STORE_CONFIG } from '../data/storeData';
import { Product } from '../types';
import { MessageCircle, Eye, Search, Sparkles } from 'lucide-react';

interface FeaturedCollectionProps {
  selectedCategory: string;
  onCategoryChange: (catId: string) => void;
  onOpenProductModal: (product: Product) => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({
  selectedCategory,
  onCategoryChange,
  onOpenProductModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    { id: 'all', label: 'All Collection' },
    { id: 'women', label: "Women’s Wear" },
    { id: 'men', label: "Men’s Wear" },
    { id: 'kids', label: "Kids’ Wear" },
    { id: 'traditional', label: 'Traditional & Chikankari' },
    { id: 'casual', label: 'Casual Wear' },
    { id: 'party', label: 'Party & Occasion' },
  ];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getWhatsAppProductUrl = (product: Product) => {
    const text = `Hello Chandni Garment, I am interested in "${product.name}" (${product.categoryLabel}). Please share available sizes, colors, and pricing details.`;
    return `https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="collection" className="py-16 sm:py-24 bg-[#F5F1E6] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#D4AF37]/30 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#800000]">
              CURATED SHOWCASE
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#800000] tracking-tight">
              Featured Collection
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#555] max-w-md uppercase tracking-wider">
            Inquire for exact sizes, colors, and prices via WhatsApp • Visit Rajajipuram Store
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="mb-10 space-y-4">
          
          {/* Search bar */}
          <div className="max-w-md relative">
            <Search className="w-4 h-4 text-[#800000] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Chikankari, Kurtis, Sarees, Men's, Kids..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FDFCF0] border border-[#D4AF37]/40 text-xs sm:text-sm font-mono text-[#1A1A1A] placeholder-[#888] focus:outline-hidden focus:border-[#800000] focus:ring-1 focus:ring-[#800000]"
              id="collection-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[#800000] font-bold"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Filter Tabs Styled in Bold Typography Theme */}
          <div className="flex flex-wrap gap-2 pt-1">
            {filterTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onCategoryChange(tab.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#800000] text-white border border-[#800000] shadow-xs'
                      : 'bg-[#FDFCF0] text-[#1A1A1A] hover:bg-white border border-[#D4AF37]/40 hover:border-[#800000]'
                  }`}
                  id={`tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-[#FDFCF0] border border-[#D4AF37]/30 hover:border-[#800000] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image */}
                <div className="relative aspect-4/5 overflow-hidden bg-white border-b border-[#D4AF37]/20">
                  <img
                    src={product.image}
                    alt={`${product.name} - Chandni Garment Lucknow`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Badge */}
                  {product.badge && (
                    <span className="absolute top-2.5 left-2.5 bg-[#800000] text-[#D4AF37] font-mono font-bold text-[10px] px-2.5 py-0.5 uppercase tracking-widest border border-[#D4AF37]/40">
                      {product.badge}
                    </span>
                  )}

                  {/* Quick View Button */}
                  <button
                    type="button"
                    onClick={() => onOpenProductModal(product)}
                    className="absolute bottom-2.5 right-2.5 p-2 bg-[#FDFCF0] hover:bg-[#800000] text-[#800000] hover:text-white border border-[#D4AF37]/40 transition-colors cursor-pointer shadow-sm"
                    title="Quick Details"
                    aria-label={`View details of ${product.name}`}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Product Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#800000] uppercase tracking-[0.15em] block">
                      {product.categoryLabel}
                    </span>
                    
                    <h3 className="font-serif text-base font-bold text-[#1A1A1A] group-hover:text-[#800000] transition-colors mt-1 line-clamp-2 leading-snug">
                      {product.name}
                    </h3>
                    
                    <p className="text-xs text-[#555] mt-1.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Price Placeholder & Action Button */}
                  <div className="space-y-3 pt-3 border-t border-[#D4AF37]/20">
                    
                    <div className="bg-[#F5F1E6] p-2 border border-[#D4AF37]/30 text-center">
                      <span className="text-[11px] font-mono font-bold text-[#800000] block uppercase tracking-wider">
                        {product.pricePlaceholder}
                      </span>
                    </div>

                    <a
                      href={getWhatsAppProductUrl(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-3 bg-[#128C7E] hover:bg-[#0f7267] text-white font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                      id={`enquire-wa-${product.id}`}
                    >
                      <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#FDFCF0] border border-[#D4AF37]/30 p-8 max-w-md mx-auto space-y-3">
            <p className="text-sm font-serif font-bold text-[#800000]">
              No clothing matching "{searchQuery}" found
            </p>
            <p className="text-xs font-mono text-[#666]">
              We have more fresh items in our Rajajipuram store. Chat on WhatsApp for custom requests.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange('all');
              }}
              className="mt-2 px-4 py-2 bg-[#800000] text-white text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
