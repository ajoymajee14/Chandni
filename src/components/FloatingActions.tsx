import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Navigation, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

export const FloatingActions: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 9000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* 1. Floating Desktop WhatsApp Widget */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2 pointer-events-none">
        
        {/* Chat teaser bubble in Bold Typography styling */}
        {showTooltip && (
          <div className="pointer-events-auto bg-[#FDFCF0] p-3.5 shadow-xl border-2 border-[#800000] max-w-xs text-xs text-[#1A1A1A] animate-fade-in relative mb-1">
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              className="absolute top-1.5 right-1.5 text-[#888] hover:text-[#1A1A1A]"
              aria-label="Close message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-start gap-2.5 pr-3">
              <div className="w-7 h-7 bg-[#800000] text-[#D4AF37] flex items-center justify-center font-serif font-black text-xs shrink-0">
                CG
              </div>
              <div>
                <p className="font-serif font-bold text-[#800000] uppercase text-[11px] tracking-wider">
                  Chandni Garment
                </p>
                <p className="text-[11px] font-mono text-[#555] mt-0.5">
                  Namaste! Need price or size details? Chat directly with us.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Circular Floating WhatsApp Button */}
        <div className="relative pointer-events-auto">
          <a
            href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-[#128C7E] hover:bg-[#0f7267] text-white shadow-2xl hover:scale-105 transition-all duration-200 border-2 border-[#FDFCF0]"
            aria-label="Chat on WhatsApp with Chandni Garment"
            id="floating-whatsapp-btn"
          >
            <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-current" />
          </a>
        </div>

      </div>

      {/* 2. Mobile Sticky Quick Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FDFCF0] border-t-2 border-[#800000] py-2 px-3 shadow-2xl">
        <div className="grid grid-cols-4 gap-1.5 text-center font-mono">
          
          <a
            href="#collection"
            className="flex flex-col items-center justify-center p-1 text-[#1A1A1A] hover:text-[#800000]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-[9.5px] font-bold uppercase mt-0.5">Shop</span>
          </a>

          <a
            href={`tel:${STORE_CONFIG.rawPhone}`}
            className="flex flex-col items-center justify-center p-1 text-[#800000] font-bold"
          >
            <Phone className="w-4 h-4 text-[#800000]" />
            <span className="text-[9.5px] uppercase mt-0.5">Call</span>
          </a>

          <a
            href={STORE_CONFIG.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-1 text-[#1A1A1A] hover:text-[#800000]"
          >
            <Navigation className="w-4 h-4 text-[#800000]" />
            <span className="text-[9.5px] font-bold uppercase mt-0.5">Maps</span>
          </a>

          <a
            href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-1 bg-[#128C7E] text-white shadow-xs"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span className="text-[9.5px] font-bold uppercase mt-0.5">WhatsApp</span>
          </a>

        </div>
      </div>
    </>
  );
};
