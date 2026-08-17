import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles, MapPin } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

interface NavbarProps {
  onCategorySelect?: (categoryId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Categories', href: '#categories' },
    { name: 'Collections', href: '#collection' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled 
          ? 'bg-[#FDFCF0]/95 backdrop-blur-md shadow-sm py-3.5 border-b border-[#D4AF37]/30' 
          : 'bg-[#FDFCF0] py-4.5 border-b border-[#D4AF37]/30'
      }`}
      id="main-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a href="#hero" className="flex items-center gap-3 group" id="navbar-brand-logo">
            <div className="w-10 h-10 bg-[#800000] border border-[#D4AF37] flex items-center justify-center text-[#FDFCF0] group-hover:bg-[#670000] transition-colors">
              <span className="font-serif font-black text-lg text-[#D4AF37]">CG</span>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-serif font-bold tracking-tighter text-[#800000] uppercase leading-none">
                CHANDNI <span className="text-[#D4AF37]">GARMENT</span>
              </div>
              <span className="block text-[9.5px] font-mono font-bold tracking-[0.2em] text-[#800000]/70 uppercase mt-0.5">
                Rajajipuram • Lucknow
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#1A1A1A]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#800000] transition-colors py-1 relative after:w-0 after:h-0.5 after:bg-[#800000] hover:after:w-full after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons & Location Pill */}
          <div className="hidden sm:flex items-center gap-4">
            
            {/* Lucknow Pill from Theme */}
            <div className="text-xs font-mono font-medium bg-[#800000] text-white px-3 py-1 rounded-full uppercase tracking-wider hidden xl:inline-block">
              LUCKNOW, UP
            </div>

            <a
              href={`tel:${STORE_CONFIG.rawPhone}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#800000] bg-transparent border-2 border-[#800000] hover:bg-[#800000] hover:text-white transition-all"
              id="nav-call-btn"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>

            <a
              href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-[#128C7E] hover:bg-[#0f7267] shadow-xs hover:shadow-md transition-all"
              id="nav-wa-btn"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#800000] hover:bg-[#F5F1E6] transition-colors focus:outline-hidden"
            aria-label="Toggle Navigation Menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFCF0] border-b border-[#D4AF37]/30 px-6 pt-4 pb-6 space-y-4 shadow-xl">
          <div className="text-xs font-mono font-bold text-[#800000] uppercase tracking-widest pb-1 border-b border-[#D4AF37]/20">
            MENU • RAJAJIPURAM LUCKNOW
          </div>
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-xs font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#800000] hover:pl-2 transition-all border-b border-[#D4AF37]/10"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href={`tel:${STORE_CONFIG.rawPhone}`}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#800000] text-white font-bold text-xs uppercase tracking-widest"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Call Now: +91 87870 82446</span>
            </a>

            <a
              href={`https://wa.me/${STORE_CONFIG.rawPhone}?text=${encodeURIComponent(STORE_CONFIG.whatsappDefaultMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#128C7E] text-white font-bold text-xs uppercase tracking-widest"
              onClick={() => setMobileMenuOpen(false)}
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
