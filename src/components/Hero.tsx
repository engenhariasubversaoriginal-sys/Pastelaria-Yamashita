import React from 'react';
import { MessageCircle, Utensils, Star, MapPin, Award, ShieldCheck, Flame } from 'lucide-react';
import { BusinessInfo } from '../types';
import { generateGeneralWhatsappLink } from '../utils/whatsapp';
import heroImg from '../assets/images/hero_pastel_yamachita_1785456192413.jpg';

interface HeroProps {
  businessInfo: BusinessInfo;
  onOpenCart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ businessInfo }) => {
  const whatsappUrl = generateGeneralWhatsappLink(businessInfo.whatsappNumber);

  return (
    <section className="relative overflow-hidden bg-[#0F0F0F] text-white py-12 md:py-20 lg:py-24 border-b border-white/10">
      {/* Background radial glow & image overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Pastéis artesanais recém-fritos e dourados da Pastelaria Yamachita"
          className="w-full h-full object-cover object-center opacity-25 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-[#0F0F0F]/80"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-amber-500 text-xs sm:text-sm font-bold uppercase tracking-[0.3em]">
                Desde 1985 em Lençóis Paulista
              </h2>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight font-light text-white">
                O sabor da <span className="italic font-bold text-amber-500">tradição</span> em cada mordida.
              </h1>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-md font-sans">
                Pastéis artesanais crocantes, recheios generosos e o carinho de um ambiente familiar que conquista gerações.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-600/20 hover:scale-[1.02] active:scale-95 transition-all text-sm uppercase tracking-wider group"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600 group-hover:rotate-12 transition-transform" />
                <span>WhatsApp Agora</span>
              </a>

              <a
                href="#cardapio"
                className="border border-white/20 hover:bg-white/5 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2 text-sm uppercase tracking-wider transition-all"
              >
                <Utensils className="w-4 h-4 text-amber-500" />
                <span>Ver Cardápio Completo</span>
              </a>
            </div>

            {/* Micro feature check grid */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0"></div>
                <span className="text-sm text-zinc-300">Massa Artesanal Secreta</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0"></div>
                <span className="text-sm text-zinc-300">Recheios Super Generosos</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0"></div>
                <span className="text-sm text-zinc-300">Atendimento Ágil</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0"></div>
                <span className="text-sm text-zinc-300">Ingredientes Selecionados</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl group">
              <img
                src={heroImg}
                alt="Pastel especial recheado Yamachita"
                className="w-full h-80 sm:h-96 lg:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/30 to-transparent"></div>

              {/* Floating Highlight Card on Image */}
              <div className="absolute bottom-6 left-6 right-6 bg-white text-black p-5 rounded-2xl shadow-2xl transform rotate-2 flex items-center gap-4 transition-transform group-hover:rotate-0">
                <div className="text-4xl shrink-0">🥟</div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Favorito da Casa</p>
                  <p className="text-xl font-serif font-black truncate text-stone-900">Yamachita Especial</p>
                  <p className="text-xs text-stone-600">O pastel mais pedido da região</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
