import React, { useState } from 'react';
import { Search, Plus, MessageCircle, ShoppingBag, Check, Sparkles, Filter } from 'lucide-react';
import { MenuItem, MenuCategory, BusinessInfo } from '../types';
import { generateItemWhatsappLink, formatCurrency } from '../utils/whatsapp';

interface MenuSectionProps {
  menuItems: MenuItem[];
  businessInfo: BusinessInfo;
  onAddToCart: (item: MenuItem, notes?: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  menuItems,
  businessInfo,
  onAddToCart,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'todos'>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const categories: { key: MenuCategory | 'todos'; label: string; icon: string }[] = [
    { key: 'todos', label: 'Todos os Itens', icon: '✨' },
    { key: 'tradicional', label: 'Pastéis Tradicionais', icon: '🥟' },
    { key: 'especial', label: 'Pastéis Especiais', icon: '⭐' },
    { key: 'doce', label: 'Pastéis Doces', icon: '🍫' },
    { key: 'porcoes', label: 'Porções', icon: '🍟' },
    { key: 'bebidas', label: 'Bebidas', icon: '🥤' },
  ];

  // Filter logic
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'todos' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? item.tags?.includes(selectedTag) : true;
    return matchesCategory && matchesSearch && matchesTag;
  });

  const handleAdd = (item: MenuItem) => {
    onAddToCart(item);
    setAddedAnimationId(item.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1200);
  };

  return (
    <section id="cardapio" className="py-16 md:py-24 bg-[#0F0F0F] text-zinc-100 relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20 inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Cardápio Completo
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-white tracking-tight">
            Sabores <span className="italic font-bold text-amber-500">artesanais</span> fritos na hora
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto font-sans">
            Escolha seus favoritos, monte seu pedido completo ou peça diretamente pelo WhatsApp!
          </p>
        </div>

        {/* Controls: Search Bar & Category Selector */}
        <div className="space-y-6 mb-12">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por carne, queijo, catupiry, doce, suco..."
              className="w-full pl-11 pr-4 py-3 bg-[#141414] border border-white/10 rounded-2xl text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all text-sm shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white bg-zinc-800 px-2 py-1 rounded-lg"
              >
                Limpar
              </button>
            )}
          </div>

          {/* Category Tabs Pill Switcher */}
          <div className="flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 scrollbar-none px-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setSelectedTag(null);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20 scale-105 ring-2 ring-amber-400/30'
                    : 'bg-[#141414] text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Quick Filter Tags (Vegetariano, Mais Pedido, etc) */}
          <div className="flex items-center justify-center gap-2 flex-wrap text-xs text-zinc-400">
            <span className="flex items-center gap-1 text-zinc-400 font-semibold mr-1">
              <Filter className="w-3.5 h-3.5 text-amber-500" /> Filtros:
            </span>
            {['Mais Pedido', 'Vegetariano', 'Crocante', 'Especial Yamachita'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1 rounded-lg border text-xs transition-all ${
                  selectedTag === tag
                    ? 'bg-amber-500/20 text-amber-400 border-amber-500/50'
                    : 'bg-[#141414] text-zinc-400 border-white/10 hover:border-white/20'
                }`}
              >
                {tag}
              </button>
            ))}
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="text-amber-500 underline hover:text-amber-400 text-xs ml-2"
              >
                Remover filtro
              </button>
            )}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#141414] rounded-3xl border border-white/10 max-w-lg mx-auto">
            <p className="text-zinc-400 text-lg mb-4">Nenhum pastel ou produto encontrado.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('todos');
                setSelectedTag(null);
              }}
              className="px-5 py-2.5 bg-amber-500 text-black font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 transition-colors"
            >
              Ver Todo o Cardápio
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => {
              const directWhatsappLink = generateItemWhatsappLink(
                businessInfo.whatsappNumber,
                item.name,
                item.price
              );
              const isAdded = addedAnimationId === item.id;

              return (
                <div
                  key={item.id}
                  className="group bg-[#141414] border border-white/10 rounded-2xl overflow-hidden hover:border-amber-500/40 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Top Image Box */}
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-90"></div>

                    {/* Badge Overlay */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.isPopular && (
                        <span className="bg-amber-500 text-black font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md">
                          ★ Mais Pedido
                        </span>
                      )}
                      {item.isVegetarian && (
                        <span className="bg-emerald-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-md">
                          🌱 Veggie
                        </span>
                      )}
                      {item.tags?.map((t) => (
                        <span
                          key={t}
                          className="bg-black/80 backdrop-blur-md text-amber-400 text-[10px] font-semibold px-2 py-0.5 rounded border border-amber-500/30"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Price Tag Overlay */}
                    <div className="absolute bottom-3 right-3 bg-amber-500 text-black font-black text-sm px-3 py-1 rounded-xl shadow-lg">
                      {formatCurrency(item.price)}
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-xl font-bold font-serif text-white group-hover:text-amber-500 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                      {/* Button 1: Add to Interactive Order Cart */}
                      <button
                        onClick={() => handleAdd(item)}
                        className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-tight flex items-center justify-center gap-1.5 transition-all ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-500 hover:bg-amber-600 text-black active:scale-95'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Adicionado!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>Ao Pedido</span>
                          </>
                        )}
                      </button>

                      {/* Button 2: Direct WhatsApp Order */}
                      <a
                        href={directWhatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Pedir este item imediatamente via WhatsApp"
                        className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs uppercase tracking-tight flex items-center justify-center gap-1 transition-all active:scale-95"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="hidden sm:inline">WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Call to Cart Drawer */}
        <div className="mt-12 text-center bg-[#141414] border border-white/10 p-6 rounded-2xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="text-left">
            <h4 className="text-white font-bold text-base flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-500" />
              Quer montar um pedido com vários itens e bebida?
            </h4>
            <p className="text-zinc-400 text-xs mt-1">
              Monte seu carrinho personalizado com observações, endereço e troco antes de enviar.
            </p>
          </div>
          <button
            onClick={() => {
              const firstItem = menuItems[0];
              if (firstItem) onAddToCart(firstItem);
            }}
            className="whitespace-nowrap bg-amber-500 hover:bg-amber-600 text-black font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all shrink-0"
          >
            Montar Pedido
          </button>
        </div>

      </div>
    </section>
  );
};
