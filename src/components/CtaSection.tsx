import React from 'react';
import { MessageCircle, Flame, Sparkles } from 'lucide-react';
import { BusinessInfo } from '../types';
import { generateGeneralWhatsappLink } from '../utils/whatsapp';
import fillingImg from '../assets/images/special_pastel_filling_1785456204384.jpg';

interface CtaSectionProps {
  businessInfo: BusinessInfo;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ businessInfo }) => {
  const whatsappUrl = generateGeneralWhatsappLink(businessInfo.whatsappNumber);

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950 text-white overflow-hidden">
      {/* Background Image Effect */}
      <div className="absolute inset-0 opacity-20 z-0">
        <img
          src={fillingImg}
          alt="Pastel Yamachita recheado"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">

        <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-4 py-1.5 rounded-full border border-amber-500/40 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
          <Flame className="w-4 h-4 text-amber-400" />
          <span>Frito na hora para você</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-tight">
          Está com vontade de um pastel de verdade?
        </h2>

        <p className="text-stone-300 text-lg sm:text-2xl max-w-3xl mx-auto font-sans font-light leading-relaxed">
          "Faça seu pedido agora e experimente o sabor e a qualidade da Pastelaria Yamachita."
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-black text-lg sm:text-xl py-4 px-9 rounded-2xl shadow-2xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all group"
          >
            <MessageCircle className="w-7 h-7 fill-stone-950 text-emerald-500 group-hover:rotate-12 transition-transform" />
            <span>Pedir Pelo WhatsApp</span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 text-xs text-stone-400 pt-4">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Atendimento Ágil
          </span>
          <span>•</span>
          <span>Lençóis Paulista - SP</span>
          <span>•</span>
          <span>Pagamento via PIX, Cartão ou Dinheiro</span>
        </div>

      </div>
    </section>
  );
};
