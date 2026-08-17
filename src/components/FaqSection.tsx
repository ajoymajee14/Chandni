import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { STORE_FAQS, STORE_CONFIG } from '../data/storeData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-20 bg-[#FDFCF0] border-b border-[#D4AF37]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-2">
          <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#800000]">
            QUESTIONS & ANSWERS
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#800000] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm font-mono text-[#555] max-w-md mx-auto uppercase tracking-wider">
            Shopping info for Chandni Garment, Rajajipuram, Lucknow
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {STORE_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-[#F5F1E6] border border-[#D4AF37]/40 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-bold text-[#1A1A1A] hover:text-[#800000] transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#800000] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#444] font-mono leading-relaxed border-t border-[#D4AF37]/20">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Help footer banner */}
        <div className="mt-10 p-6 bg-[#800000] text-white border border-[#D4AF37]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-serif font-bold text-base text-[#D4AF37]">Have any other specific questions?</p>
            <p className="text-xs font-mono text-white/80">Our store team in Rajajipuram is happy to assist you immediately.</p>
          </div>
          <a
            href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent('Hello Chandni Garment, I have a quick question.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#D4AF37] hover:bg-white text-[#800000] text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
