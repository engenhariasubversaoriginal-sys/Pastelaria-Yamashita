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
    <section className="relative py-16 md:py-24 bg-[#0A0A0A] text-white overflow-hidden border-b border-white/10">
      {/* Background Image Effect */}
      <div className="absolute inset-0 opacity-15 z-0">
        <img
          src={fillingImg}
          alt="Pastel Yamachita recheado"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">

        <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-500 px-4 py-1.5 rounded-full border border-amber-500/20 text-xs font-bold uppercase tracking-[0.3em] backdrop-blur-md">
          <Flame className="w-4 h-4 text-amber-500" />
          <span>Frito na hora para você</span>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light tracking-tight text-white leading-tight">
          Vontade de um <span className="italic font-bold text-amber-500">pastel de verdade</span>?
        </h2>

        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
          Faça seu pedido agora no WhatsApp e receba os pastéis mais crocantes e recheados de Lençóis Paulista.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm uppercase tracking-wider py-4 px-9 rounded-xl shadow-2xl shadow-emerald-600/20 hover:scale-105 active:scale-95 transition-all group"
          >
            <MessageCircle className="w-6 h-6 fill-white text-emerald-600 group-hover:rotate-12 transition-transform" />
            <span>Pedir Pelo WhatsApp</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-zinc-500 pt-4 font-sans">
          <span className="flex items-center gap-1.5 text-zinc-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Atendimento Ágil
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
