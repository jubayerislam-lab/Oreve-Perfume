import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProduct from './components/FeaturedProduct';
import FragranceNotes from './components/FragranceNotes';
import BrandStory from './components/BrandStory';
import WhyOreve from './components/WhyOreve';
import Collection from './components/Collection';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import OrderModal from './components/OrderModal';
import { PRODUCTS } from './data/products';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderProduct, setOrderProduct] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const handleOpenDetails = (product) => {
    setSelectedProduct(product);
  };

  const handleOpenOrder = (product = PRODUCTS[0]) => {
    setOrderProduct(product);
    setIsOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B18] font-sans selection:bg-[#C5A059]/25 selection:text-[#121110] relative">
      
      {/* 1. NAVIGATION */}
      <Navbar onOrderNow={() => handleOpenOrder(PRODUCTS[0])} />

      <main id="main-content">
        {/* 2. HERO SECTION */}
        <Hero onOrderNow={handleOpenOrder} />

        {/* 3. FEATURED PRODUCT SHOWCASE */}
        <FeaturedProduct
          onOpenDetails={handleOpenDetails}
          onOrderNow={handleOpenOrder}
        />

        {/* 4. FRAGRANCE NOTES */}
        <FragranceNotes />

        {/* 5. BRAND STORY */}
        <BrandStory />

        {/* 6. WHY OREVÉ */}
        <WhyOreve />

        {/* 7. COLLECTION SECTION */}
        <Collection
          onOpenDetails={handleOpenDetails}
          onOrderNow={handleOpenOrder}
        />

        {/* 8. TESTIMONIAL SECTION */}
        <Testimonials />

        {/* 9. FINAL CALL TO ACTION */}
        <FinalCTA onOrderNow={handleOpenOrder} />
      </main>

      {/* 10. FOOTER */}
      <Footer />

      {/* Pure Olfactory Profile & Perfume Details Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOrderNow={handleOpenOrder}
      />

      {/* Luxury Direct Order Modal (Buy Now / Order Now) */}
      <OrderModal
        product={orderProduct}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />

    </div>
  );
}
