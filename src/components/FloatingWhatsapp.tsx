import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { generateGeneralWhatsappLink } from '../utils/whatsapp';

interface FloatingWhatsappProps {
  whatsappNumber: string;
}

export const FloatingWhatsapp: React.FC<FloatingWhatsappProps> = ({ whatsappNumber }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = generateGeneralWhatsappLink(
    whatsappNumber,
    'Olá! Gostaria de fazer um pedido na Pastelaria Yamachita.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2 group">

      {/* Pop-up Tooltip Message Bubble */}
      {showTooltip && (
        <div className="relative bg-stone-900 text-white p-3 sm:p-4 rounded-2xl shadow-2xl border border-amber-500/40 max-w-xs animate-bounce flex items-start gap-3">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 text-stone-400 hover:text-white p-1"
            title="Fechar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 mt-1 animate-ping"></div>
          <div>
            <p className="font-bold text-xs text-amber-400">Atendimento WhatsApp</p>
            <p className="text-[11px] text-stone-200 mt-0.5">
              Fome de pastel crocante? Faça seu pedido agora mesmo! 🥟
            </p>
          </div>
        </div>
      )}

      {/* Main Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp para Pedidos"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl shadow-emerald-500/50 hover:scale-110 active:scale-95 transition-all duration-300 ring-4 ring-emerald-400/30"
      >
        <MessageCircle className="w-8 h-8 sm:w-9 sm:h-9 fill-white text-emerald-500" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
      </a>

    </div>
  );
};
