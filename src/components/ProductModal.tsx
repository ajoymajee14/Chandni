import React, { useState } from 'react';
import { Product } from '../types';
import { STORE_CONFIG } from '../data/storeData';
import { X, MessageCircle, Tag, Ruler } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');

  const getWhatsAppInquiryUrl = () => {
    const text = `Hello Chandni Garment, I want to inquire about:\n*Product:* ${product.name}\n*Category:* ${product.categoryLabel}\n*Size:* ${selectedSize || 'Any'}\n*Color:* ${selectedColor || 'Default'}\nPlease confirm availability and best price.`;
    return `https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      
      {/* Modal Container with Bold Editorial Framing */}
      <div className="bg-[#FDFCF0] max-w-3xl w-full overflow-hidden border-2 border-[#800000] relative flex flex-col md:flex-row shadow-2xl">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 bg-[#800000] text-white hover:bg-black transition-colors cursor-pointer"
          aria-label="Close Product Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Column */}
        <div className="md:w-1/2 relative bg-[#F5F1E6] min-h-[300px] sm:min-h-[400px] border-b md:border-b-0 md:border-r border-[#D4AF37]/30">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#800000] text-[#D4AF37] font-mono font-bold text-[10px] px-3 py-1 uppercase tracking-widest border border-[#D4AF37]/40">
              {product.badge}
            </span>
          )}
        </div>

        {/* Product Details Column */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            
            <div>
              <span className="text-[10px] font-mono font-bold text-[#800000] uppercase tracking-[0.2em]">
                {product.categoryLabel}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] mt-0.5 leading-tight">
                {product.name}
              </h3>
            </div>

            {/* Price Badge */}
            <div className="p-2.5 bg-[#F5F1E6] border border-[#D4AF37]/40">
              <span className="text-xs font-mono font-bold text-[#800000] uppercase tracking-wider block">
                {product.pricePlaceholder}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#444] leading-relaxed">
              {product.description}
            </p>

            {/* Fabric Details */}
            <div className="p-3 bg-[#F5F1E6] border border-[#D4AF37]/30 text-xs font-mono space-y-0.5">
              <span className="font-bold text-[#800000] uppercase">FABRIC / WEAVE: </span>
              <span className="text-[#333]">{product.fabric}</span>
            </div>

            {/* Sizes Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-[#1A1A1A] uppercase">
                  <span>Available Sizes:</span>
                  <span className="text-[10.5px] text-[#777] font-normal">Trial Fitting Available</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-3 py-1 text-xs font-mono font-bold border transition-colors cursor-pointer ${
                        selectedSize === sz
                          ? 'bg-[#800000] text-white border-[#800000]'
                          : 'bg-white text-[#1A1A1A] border-[#D4AF37]/40 hover:border-[#800000]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-xs font-mono font-bold text-[#1A1A1A] uppercase">
                  Color: <span className="font-normal text-[#800000]">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.colors.map((col) => (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => setSelectedColor(col.name)}
                      className={`px-2.5 py-1 text-[11px] font-mono border flex items-center gap-1.5 cursor-pointer ${
                        selectedColor === col.name
                          ? 'border-[#800000] bg-white text-[#800000] font-bold'
                          : 'border-[#D4AF37]/40 bg-white/70 text-[#666]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 border border-black/20 shrink-0"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* WhatsApp Action Button */}
          <div className="pt-3 border-t border-[#D4AF37]/30 space-y-2">
            <a
              href={getWhatsAppInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 bg-[#128C7E] hover:bg-[#0f7267] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Inquire on WhatsApp</span>
            </a>

            <p className="text-[10px] font-mono text-center text-[#777] uppercase tracking-wider">
              📍 Visit Rajajipuram Store for live trial and fitting
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
