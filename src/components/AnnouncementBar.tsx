import React from 'react';
import { Phone, MapPin, Clock, MessageCircle, Sparkles } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#800000] text-[#FDFCF0] text-xs border-b border-[#D4AF37]/30 py-2.5 px-4 sm:px-8 tracking-wider">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
        
        {/* Left: Special Notice */}
        <div className="flex items-center gap-2.5 text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-[#800000] font-black px-2.5 py-0.5 rounded text-[10.5px] uppercase tracking-[0.15em]">
            <Sparkles className="w-3 h-3 animate-pulse" /> Festive Season 2026
          </span>
          <span className="text-[#FDFCF0] font-semibold text-xs uppercase tracking-wider hidden sm:inline">
            New Festive & Daily Collections Available at Rajajipuram Store
          </span>
        </div>

        {/* Right: Quick Contacts & Timings */}
        <div className="flex items-center gap-5 text-xs">
          <div className="hidden lg:flex items-center gap-1.5 text-[#F5F1E6]/90 font-mono text-[11px]">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{STORE_CONFIG.timing}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-[#F5F1E6]/90 font-mono text-[11px]">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>RAJAJIPURAM, LUCKNOW</span>
          </div>

          <a 
            href={`tel:${STORE_CONFIG.rawPhone}`}
            className="flex items-center gap-1.5 text-[#D4AF37] hover:text-white transition-colors font-mono font-bold text-[11.5px] uppercase"
            id="announcement-call-link"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>+91 87870 82446</span>
          </a>

          <a 
            href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#25D366] hover:text-[#4ade80] transition-colors font-bold text-xs uppercase tracking-wider"
            id="announcement-wa-link"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp Us</span>
          </a>
        </div>

      </div>
    </div>
  );
};
