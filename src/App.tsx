import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { FeaturedCollection } from './components/FeaturedCollection';
import { ChikankariSpotlight } from './components/ChikankariSpotlight';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AboutSection } from './components/AboutSection';
import { StoreLocationContact } from './components/StoreLocationContact';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { ProductModal } from './components/ProductModal';
import { Product } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const collectionElement = document.getElementById('collection');
    if (collectionElement) {
      collectionElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShopNowClick = () => {
    const collectionElement = document.getElementById('collection');
    if (collectionElement) {
      collectionElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2A1E1E] selection:bg-[#670B20] selection:text-white">
      
      {/* Announcement Bar */}
      <AnnouncementBar />

      {/* Main Navbar */}
      <Navbar onCategorySelect={handleSelectCategory} />

      {/* Main Page Content */}
      <main className="flex-grow">
        
        {/* Hero Section */}
        <Hero onShopNowClick={handleShopNowClick} />

        {/* Clothing Categories Section */}
        <CategorySection onSelectCategory={handleSelectCategory} />

        {/* Featured Collection with WhatsApp Inquiries */}
        <FeaturedCollection
          selectedCategory={selectedCategory}
          onCategoryChange={(catId) => setSelectedCategory(catId)}
          onOpenProductModal={(product) => setActiveModalProduct(product)}
        />

        {/* Lucknow Chikankari & Festive Special Spotlight */}
        <ChikankariSpotlight />

        {/* Why Choose Chandni Garment */}
        <WhyChooseUs />

        {/* About Chandni Garment */}
        <AboutSection />

        {/* Contact & Store Location with Map */}
        <StoreLocationContact />

        {/* FAQ Section */}
        <FaqSection />

      </main>

      {/* Comprehensive Footer */}
      <Footer onCategoryClick={handleSelectCategory} />

      {/* Floating WhatsApp & Mobile Action Bar */}
      <FloatingActions />

      {/* Product Quick View Modal */}
      {activeModalProduct && (
        <ProductModal
          product={activeModalProduct}
          onClose={() => setActiveModalProduct(null)}
        />
      )}

    </div>
  );
}
