import React, { useState, useEffect } from 'react';
import { ShoppingBag, MessageCircle, Menu as MenuIcon, X, Settings, Clock, MapPin, PhoneCall } from 'lucide-react';
import { Logo } from './Logo';
import { BusinessInfo, CartItem } from '../types';
import { generateGeneralWhatsappLink } from '../utils/whatsapp';

interface HeaderProps {
  businessInfo: BusinessInfo;
  cart: CartItem[];
  onOpenCart: () => void;
  onOpenOwnerModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  businessInfo,
  cart,
  onOpenCart,
  onOpenOwnerModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { label: 'Início', href: '#' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Localização', href: '#localizacao' },
  ];

  const whatsappUrl = generateGeneralWhatsappLink(businessInfo.whatsappNumber);

  return (
    <>
      {/* Top Banner - Local & Open Status */}
      <div className="bg-stone-900 text-amber-100 text-xs py-1.5 px-4 hidden sm:block border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-stone-300">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>{businessInfo.address}, {businessInfo.neighborhood} - {businessInfo.city} SP</span>
            </span>
            <span className="text-stone-700">•</span>
            <span className="flex items-center gap-1.5 text-stone-300">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>{businessInfo.hours.weekdays}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-medium text-[11px] border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Aberto Agora para Pedidos
            </span>
            <a
              href={`tel:${businessInfo.whatsappNumber}`}
              className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-amber-500" />
              <span>{businessInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-amber-50/95 dark:bg-stone-950/95 backdrop-blur-md shadow-md py-3 border-b border-amber-200/50 dark:border-stone-800'
            : 'bg-amber-50/80 dark:bg-stone-950/80 backdrop-blur-sm py-4 border-b border-amber-100 dark:border-stone-900'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium text-sm tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Owner Edit Mode Toggle */}
            <button
              onClick={onOpenOwnerModal}
              title="Painel de Edição de Preços e Dados"
              className="p-2 rounded-xl text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-amber-100 dark:hover:bg-stone-800 transition-colors"
              aria-label="Editar Preços e Contato"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-amber-100/80 dark:bg-stone-800 text-amber-900 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-stone-700 transition-all active:scale-95 flex items-center gap-2"
              aria-label="Ver Carrinho de Pedidos"
            >
              <ShoppingBag className="w-5 h-5 text-amber-700 dark:text-amber-400" />
              <span className="text-xs font-bold hidden sm:inline">Meu Pedido</span>
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Direct WhatsApp Action Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold py-2.5 px-4 rounded-xl shadow-md shadow-emerald-600/20 hover:shadow-lg transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white text-emerald-600" />
              <span>Pedir no WhatsApp</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-stone-700 dark:text-stone-200 hover:bg-amber-100 dark:hover:bg-stone-800 md:hidden"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-amber-50 dark:bg-stone-900 border-b border-amber-200 dark:border-stone-800 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-stone-800 dark:text-stone-200 font-semibold text-base hover:bg-amber-200/60 dark:hover:bg-stone-800"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-amber-200/60 dark:border-stone-800 flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-md"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>Pedir no WhatsApp</span>
              </a>
              <div className="text-center text-xs text-stone-500 mt-1">
                Lençóis Paulista - SP • {businessInfo.phoneDisplay}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
