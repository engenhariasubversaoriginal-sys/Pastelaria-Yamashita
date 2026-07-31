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
    <section className="relative overflow-hidden bg-stone-950 text-white py-12 md:py-20 lg:py-24">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Pastéis artesanais recém-fritos e dourados da Pastelaria Yamachita"
          className="w-full h-full object-cover object-center opacity-35 scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/90 to-stone-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Text & CTA Content */}
          <div className="lg:col-span-7 space-y-6 text-left">

            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-semibold backdrop-blur-md">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                Lençóis Paulista - SP
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 text-xs font-semibold backdrop-blur-md">
                <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                4.9 no Google (380+ avaliações)
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold backdrop-blur-md">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                Frito na Hora!
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <p className="text-amber-500 font-sans font-bold uppercase tracking-widest text-xs sm:text-sm">
                A melhor pastelaria de Lençóis Paulista
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-tight">
                Pastelaria <span className="text-amber-500 underline decoration-amber-500/40 decoration-wavy decoration-2">Yamachita</span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-stone-300 max-w-2xl font-sans font-normal leading-relaxed">
              "Pastéis crocantes, recheios generosos e sabor que conquista gerações."
            </p>

            {/* Key Value Micro Features */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-stone-300 text-xs font-medium">
              <div className="flex items-center gap-2 bg-stone-900/60 backdrop-blur border border-stone-800 p-2.5 rounded-xl">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Massa Artesanal Fina</span>
              </div>
              <div className="flex items-center gap-2 bg-stone-900/60 backdrop-blur border border-stone-800 p-2.5 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zero Oleosidade</span>
              </div>
              <div className="flex items-center gap-2 bg-stone-900/60 backdrop-blur border border-stone-800 p-2.5 rounded-xl col-span-2 sm:col-span-1">
                <Utensils className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Ingredientes Nobres</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              {/* Button: Fazer Pedido Agora -> WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-extrabold text-base sm:text-lg py-4 px-8 rounded-2xl shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all text-center group"
              >
                <MessageCircle className="w-6 h-6 fill-stone-950 text-emerald-500 group-hover:scale-110 transition-transform" />
                <span>Fazer Pedido Agora</span>
              </a>

              {/* Button: Ver Cardápio */}
              <a
                href="#cardapio"
                className="inline-flex items-center justify-center gap-2 bg-stone-800/90 hover:bg-stone-700 text-amber-400 font-bold text-base py-4 px-6 rounded-2xl border border-stone-700 hover:border-amber-500/50 transition-all text-center"
              >
                <Utensils className="w-5 h-5" />
                <span>Ver Cardápio</span>
              </a>
            </div>

            {/* Quick Info text */}
            <p className="text-xs text-stone-400 pt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Entregamos em toda Lençóis Paulista • Pedidos diretos no WhatsApp
            </p>

          </div>

          {/* Right Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-amber-500/30 shadow-2xl shadow-amber-500/10 group">
              <img
                src={heroImg}
                alt="Pastel especial recheado Yamachita"
                className="w-full h-80 sm:h-96 lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent"></div>

              {/* Floating Highlight Card on Image */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-amber-500/40 shadow-xl flex items-center justify-between">
                <div>
                  <div className="text-amber-400 font-bold text-sm">Especial do Dia</div>
                  <div className="text-white font-serif font-bold text-lg">Pastel de Carne com Queijo</div>
                  <div className="text-stone-400 text-xs">Massa ultra crocante e recheio cremoso</div>
                </div>
                <div className="text-right">
                  <span className="text-amber-400 font-black text-xl">R$ 14,00</span>
                  <a
                    href="#cardapio"
                    className="block text-[11px] text-emerald-400 font-semibold underline hover:text-emerald-300 mt-0.5"
                  >
                    Pedir no Menu
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
