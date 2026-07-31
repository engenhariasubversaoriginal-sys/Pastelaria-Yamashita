import React, { useState } from 'react';
import { Camera, X, Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/businessData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'todos' | 'pasteis' | 'recheios' | 'ambiente' | 'equipe'>('todos');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { key: 'todos', label: 'Todas as Fotos' },
    { key: 'pasteis', label: 'Pastéis e Porções' },
    { key: 'recheios', label: 'Recheios Generosos' },
    { key: 'ambiente', label: 'Ambiente Yamachita' },
    { key: 'equipe', label: 'Nossa Equipe' },
  ];

  const filteredGallery = GALLERY_ITEMS.filter((item) =>
    activeFilter === 'todos' ? true : item.category === activeFilter
  );

  return (
    <section id="galeria" className="py-16 md:py-24 bg-amber-50/50 dark:bg-stone-950/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider text-xs sm:text-sm bg-amber-100 dark:bg-amber-950/80 px-3.5 py-1 rounded-full border border-amber-300 dark:border-amber-800 inline-flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            Galeria de Fotos
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-serif text-stone-900 dark:text-white tracking-tight">
            Conheça Nossa Pastelaria em Imagens
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg">
            Um olhar de perto na crocância, nos recheios generosos e no nosso ambiente familiar acolhedor.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                activeFilter === tab.key
                  ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-500/20 scale-105'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-amber-100 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold bg-amber-500/20 px-2.5 py-0.5 rounded border border-amber-500/30">
                  {item.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-white mt-1.5">{item.title}</h3>
                <p className="text-stone-300 text-xs mt-1 line-clamp-2 opacity-90">{item.caption}</p>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-900/80 backdrop-blur text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <Maximize2 className="w-4 h-4 text-amber-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl space-y-0"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-950/80 text-white flex items-center justify-center hover:bg-amber-500 hover:text-stone-950 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[70vh] bg-stone-950 flex items-center justify-center overflow-hidden">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="max-h-[70vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 bg-stone-900 border-t border-stone-800">
                <h3 className="text-2xl font-serif font-bold text-white">{selectedImage.title}</h3>
                <p className="text-stone-300 text-sm mt-2">{selectedImage.caption}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-amber-400 font-semibold">
                  <span>Pastelaria Yamachita • Lençóis Paulista - SP</span>
                  <a
                    href="#cardapio"
                    onClick={() => setSelectedImage(null)}
                    className="underline hover:text-amber-300"
                  >
                    Fazer Pedido Desta Delícia →
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
