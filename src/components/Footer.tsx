import React from 'react';
import { MessageCircle, MapPin, Phone, Instagram, Facebook, Heart } from 'lucide-react';
import { Logo } from './Logo';
import { BusinessInfo } from '../types';
import { generateGeneralWhatsappLink } from '../utils/whatsapp';

interface FooterProps {
  businessInfo: BusinessInfo;
}

export const Footer: React.FC<FooterProps> = ({ businessInfo }) => {
  const whatsappUrl = generateGeneralWhatsappLink(businessInfo.whatsappNumber);

  const seoKeywords = [
    'Pastelaria em Lençóis Paulista',
    'Melhor Pastel de Lençóis Paulista',
    'Pastel Frito na Hora',
    'Pastéis Artesanais',
    'Pastel Delivery',
    'Pastelaria Yamachita',
    'Pastel Crocante',
    'Pastelaria Lençóis SP',
  ];

  return (
    <footer className="bg-[#0A0A0A] text-zinc-400 pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">

          {/* Col 1: Brand & Description */}
          <div className="lg:col-span-5 space-y-4">
            <Logo size="lg" variant="light" />
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-md font-sans">
              A Pastelaria Yamachita é referência em sabor artesanal, crocância incomparável e recheios generosos em Lençóis Paulista - SP. Tradição familiar e atendimento com carinho.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={businessInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#141414] border border-white/10 hover:border-amber-500 hover:text-amber-400 flex items-center justify-center transition-colors"
                aria-label="Instagram da Pastelaria Yamachita"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={businessInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#141414] border border-white/10 hover:border-amber-500 hover:text-amber-400 flex items-center justify-center transition-colors"
                aria-label="Facebook da Pastelaria Yamachita"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#141414] border border-white/10 hover:border-emerald-500 hover:text-emerald-400 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-3 text-xs font-sans">
            <h4 className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.25em]">Navegação Rápida</h4>
            <ul className="space-y-2.5 text-zinc-300">
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">Início</a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-amber-400 transition-colors">Nossos Diferenciais</a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-amber-400 transition-colors">Cardápio de Pastéis e Bebidas</a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-amber-400 transition-colors">Galeria de Fotos</a>
              </li>
              <li>
                <a href="#avaliacoes" className="hover:text-amber-400 transition-colors">Avaliações dos Clientes</a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-amber-400 transition-colors">Localização e Horários</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Summary */}
          <div className="lg:col-span-4 space-y-3 text-xs font-sans">
            <h4 className="text-[10px] text-zinc-500 uppercase font-bold tracking-[0.25em]">Atendimento e Pedidos</h4>
            <div className="space-y-2.5 text-zinc-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{businessInfo.address}, {businessInfo.neighborhood} - {businessInfo.city} SP</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{businessInfo.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 font-bold hover:underline">
                  Enviar Mensagem no WhatsApp
                </a>
              </p>
            </div>

            <div className="pt-2">
              <div className="p-3 bg.141414 bg-[#141414] border border-white/10 rounded-xl text-[11px] text-zinc-400">
                <span className="text-amber-400 font-bold">Horário Delivery:</span><br />
                {businessInfo.hours.weekdays}<br />
                {businessInfo.hours.weekend}
              </div>
            </div>
          </div>

        </div>

        {/* SEO Local Tags */}
        <div className="pt-6 border-t border-white/10 text-[11px] text-zinc-500 space-y-2">
          <p className="font-semibold text-zinc-400 uppercase tracking-wider text-[10px]">SEO Local - Lençóis Paulista - SP:</p>
          <div className="flex flex-wrap gap-2">
            {seoKeywords.map((kw) => (
              <span
                key={kw}
                className="bg-[#141414] px-2.5 py-1 rounded-lg border border-white/10 text-zinc-400"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Pastelaria Yamachita. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5">
            <span>Lençóis Paulista - SP</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500 inline" />
            <span>Feito com Tradição & Qualidade</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
