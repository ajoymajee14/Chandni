import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Navigation, Clock, CheckCircle2 } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

export const StoreLocationContact: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formCategory, setFormCategory] = useState('All');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedMsg = `*New Store Inquiry - Chandni Garment*\n\n*Name:* ${formName || 'Customer'}\n*Phone:* ${formPhone || 'Not provided'}\n*Looking for:* ${formCategory}\n*Details:* ${formMessage || 'Interested in seeing your latest collection and prices.'}`;
    
    window.open(`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(formattedMsg)}`, '_blank');
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FDFCF0] border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#D4AF37]/30 gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#800000]">
              STORE & LOCATION
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#800000] tracking-tight">
              Contact & Directions
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#555] max-w-md uppercase tracking-wider">
            Visit us in Rajajipuram, Lucknow or connect instantly on WhatsApp
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Business Details & Map (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Store Information Card */}
            <div className="p-6 sm:p-8 bg-[#F5F1E6] border border-[#D4AF37]/40 space-y-6">
              
              <div className="border-b border-[#D4AF37]/30 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#800000] uppercase tracking-tight">
                    Chandni Garment
                  </h3>
                  <p className="text-xs font-mono text-[#555] uppercase tracking-widest mt-1">
                    All Types Clothes Store • Rajajipuram, Lucknow
                  </p>
                </div>
                <span className="self-start sm:self-auto text-[10px] font-mono font-bold text-white bg-[#800000] px-3 py-1 uppercase tracking-widest">
                  OPEN 7 DAYS
                </span>
              </div>

              {/* Info Items List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Address */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#800000] block">
                    LOCATION & ADDRESS
                  </span>
                  <p className="text-sm font-bold text-[#1A1A1A]">
                    Rajajipuram, Lucknow
                  </p>
                  <p className="text-xs font-mono text-[#666]">
                    Uttar Pradesh 226017, India
                  </p>
                </div>

                {/* Phone & WhatsApp */}
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#800000] block">
                    DIRECT PHONE & WHATSAPP
                  </span>
                  <p className="text-sm font-mono font-bold text-[#1A1A1A]">
                    +91 87870 82446
                  </p>
                  <p className="text-xs font-mono text-[#128C7E] font-bold">
                    Fast WhatsApp Response
                  </p>
                </div>

                {/* Store Timings */}
                <div className="space-y-1 sm:col-span-2 pt-2 border-t border-[#D4AF37]/20">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#800000] block">
                    OPERATING HOURS
                  </span>
                  <p className="text-xs sm:text-sm font-mono text-[#1A1A1A]">
                    {STORE_CONFIG.timing} (Daily)
                  </p>
                </div>

              </div>

              {/* 3 Prominent Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                
                {/* Button 1: Call */}
                <a
                  href={`tel:${STORE_CONFIG.rawPhone}`}
                  className="flex-1 min-w-[140px] py-3.5 px-4 bg-[#800000] hover:bg-[#670000] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-xs"
                  id="contact-call-btn"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>Call +91 87870 82446</span>
                </a>

                {/* Button 2: WhatsApp */}
                <a
                  href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] py-3.5 px-4 bg-[#128C7E] hover:bg-[#0f7267] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-xs"
                  id="contact-wa-btn"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>

                {/* Button 3: Get Directions */}
                <a
                  href={STORE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3.5 px-5 bg-[#FDFCF0] hover:bg-white text-[#800000] border-2 border-[#800000] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                  id="contact-directions-btn"
                >
                  <Navigation className="w-4 h-4 text-[#800000]" />
                  <span>Get Directions</span>
                </a>

              </div>

            </div>

            {/* Embedded Map */}
            <div className="border border-[#D4AF37]/40 bg-[#F5F1E6]">
              <div className="p-3 bg-[#800000] text-white flex items-center justify-between text-xs font-mono">
                <span className="font-bold tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> RAJAJIPURAM, LUCKNOW
                </span>
                <a
                  href={STORE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:underline uppercase font-bold text-[11px]"
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <iframe
                title="Chandni Garment Location - Rajajipuram Lucknow"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14238.995079634032!2d80.88720199999999!3d26.844747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd79b29e0617%3A0x6b1d459bf6a04879!2sRajajipuram%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-64 border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

          {/* Right Column: Direct Store Inquiry Form (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 bg-[#F5F1E6] border border-[#D4AF37]/40 space-y-5">
              
              <div className="space-y-1 border-b border-[#D4AF37]/30 pb-4">
                <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#800000]">
                  QUICK MESSAGE
                </div>
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#800000]">
                  Store Inquiry
                </h4>
                <p className="text-xs font-mono text-[#666]">
                  Instant reply on WhatsApp from our Rajajipuram team
                </p>
              </div>

              {isSubmitted && (
                <div className="p-3 bg-[#128C7E]/10 border border-[#128C7E] text-xs font-mono text-[#128C7E] flex items-center gap-2 font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Opening WhatsApp with your request...</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4" id="store-inquiry-form">
                
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3.5 py-2.5 bg-[#FDFCF0] border border-[#D4AF37]/40 text-xs sm:text-sm font-mono text-[#1A1A1A] placeholder-[#888] focus:outline-hidden focus:border-[#800000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#FDFCF0] border border-[#D4AF37]/40 text-xs sm:text-sm font-mono text-[#1A1A1A] placeholder-[#888] focus:outline-hidden focus:border-[#800000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                    Category of Interest
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#FDFCF0] border border-[#D4AF37]/40 text-xs font-mono text-[#1A1A1A] focus:outline-hidden focus:border-[#800000]"
                  >
                    <option value="Women's Wear (Sarees, Suits, Kurtis)">Women’s Wear (Sarees, Suits, Kurtis)</option>
                    <option value="Men's Wear (Kurtas, Shirts, Jeans)">Men’s Wear (Kurtas, Shirts, Jeans)</option>
                    <option value="Kids' Festive & Casual Wear">Kids’ Festive & Casual Wear</option>
                    <option value="Lucknowi Chikankari Special">Lucknowi Chikankari Special</option>
                    <option value="Wedding & Party Lehengas / Gowns">Wedding & Party Lehengas / Gowns</option>
                    <option value="Daily Casual Wear">Daily Casual Wear</option>
                    <option value="Whole Family Shopping">Whole Family Shopping</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                    Your Requirements (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Style, occasion, size or color preference..."
                    className="w-full px-3.5 py-2.5 bg-[#FDFCF0] border border-[#D4AF37]/40 text-xs sm:text-sm font-mono text-[#1A1A1A] placeholder-[#888] focus:outline-hidden focus:border-[#800000]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 bg-[#128C7E] hover:bg-[#0f7267] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
                  id="submit-inquiry-btn"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Send WhatsApp Inquiry</span>
                </button>

                <p className="text-[10.5px] font-mono text-center text-[#777]">
                  ⚡ Fast Reply from Rajajipuram Store Team
                </p>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
