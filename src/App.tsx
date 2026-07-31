/**
 * Pastelaria Yamachita - Site Profissional & Sistema de Pedidos WhatsApp
 * Lençóis Paulista - SP
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Differentials } from './components/Differentials';
import { MenuSection } from './components/MenuSection';
import { CartDrawer } from './components/CartDrawer';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { CtaSection } from './components/CtaSection';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { OwnerEditModal } from './components/OwnerEditModal';
import { Footer } from './components/Footer';

import { INITIAL_BUSINESS_INFO } from './data/businessData';
import { INITIAL_MENU_ITEMS } from './data/menuData';
import { BusinessInfo, MenuItem, CartItem } from './types';

export default function App() {
  // Business Info State with localStorage persistence
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>(() => {
    const saved = localStorage.getItem('yamachita_business_info');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.whatsappNumber === '5514998765432') {
        parsed.whatsappNumber = '5514996548205';
        parsed.phoneDisplay = '(14) 99654-8205';
      }
      return parsed;
    }
    return INITIAL_BUSINESS_INFO;
  });

  // Menu Items State with localStorage persistence for owner edits
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('yamachita_menu_items');
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  });

  // Cart State with localStorage persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('yamachita_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // UI Drawer / Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOwnerModalOpen, setIsOwnerModalOpen] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('yamachita_business_info', JSON.stringify(businessInfo));
  }, [businessInfo]);

  useEffect(() => {
    localStorage.setItem('yamachita_menu_items', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('yamachita_cart', JSON.stringify(cart));
  }, [cart]);

  // JSON-LD Local Business SEO injection
  useEffect(() => {
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'FastFoodRestaurant',
      name: businessInfo.name,
      description: 'Pastelaria tradicional artesanal em Lençóis Paulista - SP. Pastéis crocantes e recheios generosos fritos na hora.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessInfo.address,
        addressLocality: businessInfo.city,
        addressRegion: businessInfo.state,
        postalCode: businessInfo.zipCode,
        addressCountry: 'BR',
      },
      telephone: businessInfo.phoneDisplay,
      servesCuisine: ['Brazilian', 'Pastéis', 'Porções'],
      priceRange: '$$',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: businessInfo.rating,
        reviewCount: businessInfo.totalReviews,
      },
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'yamachita-jsonld';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('yamachita-jsonld');
      if (existing) existing.remove();
    };
  }, [businessInfo]);

  // Cart Actions
  const handleAddToCart = (item: MenuItem, notes?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        if (notes) updated[existingIndex].customNotes = notes;
        return updated;
      }
      return [...prev, { item, quantity: 1, customNotes: notes }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const handleUpdateNotes = (itemId: string, notes: string) => {
    setCart((prev) =>
      prev.map((ci) => (ci.item.id === itemId ? { ...ci, customNotes: notes } : ci))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Owner Edit Actions
  const handleSaveBusinessInfo = (updated: BusinessInfo) => {
    setBusinessInfo(updated);
  };

  const handleUpdateMenuItemPrice = (itemId: string, newPrice: number) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, price: newPrice } : item))
    );
  };

  return (
    <div className="min-h-screen bg-amber-50/40 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased selection:bg-amber-500 selection:text-stone-950">

      {/* Sticky Header Navigation */}
      <Header
        businessInfo={businessInfo}
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOwnerModal={() => setIsOwnerModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          businessInfo={businessInfo}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Diferenciais Section */}
        <Differentials />

        {/* Cardápio Section */}
        <MenuSection
          menuItems={menuItems}
          businessInfo={businessInfo}
          onAddToCart={handleAddToCart}
        />

        {/* Galeria de Fotos */}
        <GallerySection />

        {/* Chamada para Conversão */}
        <CtaSection businessInfo={businessInfo} />

        {/* Avaliações dos Clientes */}
        <ReviewsSection />

        {/* Localização e Horários */}
        <LocationSection businessInfo={businessInfo} />
      </main>

      {/* Footer */}
      <Footer businessInfo={businessInfo} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsapp whatsappNumber={businessInfo.whatsappNumber} />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        businessInfo={businessInfo}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onUpdateNotes={handleUpdateNotes}
        onClearCart={handleClearCart}
      />

      {/* Owner Manager Modal (Edit Prices & Info) */}
      <OwnerEditModal
        isOpen={isOwnerModalOpen}
        onClose={() => setIsOwnerModalOpen(false)}
        businessInfo={businessInfo}
        onSaveBusinessInfo={handleSaveBusinessInfo}
        menuItems={menuItems}
        onUpdateMenuItemPrice={handleUpdateMenuItemPrice}
      />

    </div>
  );
}
