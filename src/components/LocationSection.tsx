import React from 'react';
import { MapPin, Clock, MessageCircle, Navigation, Phone, ExternalLink } from 'lucide-react';
import { BusinessInfo } from '../types';
import { generateGeneralWhatsappLink } from '../utils/whatsapp';

interface LocationSectionProps {
  businessInfo: BusinessInfo;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ businessInfo }) => {
  const whatsappUrl = generateGeneralWhatsappLink(businessInfo.whatsappNumber);

  return (
    <section id="localizacao" className="py-16 md:py-24 bg-[#0A0A0A] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20 inline-flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            Localização e Contato
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-white tracking-tight">
            Venha nos <span className="italic font-bold text-amber-500">visitar</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto font-sans">
            Esperamos por você e sua família em nosso espaço em Lençóis Paulista - SP.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">

            {/* Address Card */}
            <div className="bg-[#141414] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-black flex items-center justify-center shrink-0 font-bold shadow-lg shadow-amber-500/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-white">Endereço Completo</h3>
                  <p className="text-zinc-400 text-sm mt-1 leading-relaxed">
                    {businessInfo.address}, {businessInfo.neighborhood}<br />
                    {businessInfo.city} - {businessInfo.state}<br />
                    CEP: {businessInfo.zipCode}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex gap-2">
                <a
                  href={businessInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-3 bg-amber-500 hover:bg-amber-600 text-black font-bold text-xs uppercase tracking-wider rounded-xl text-center flex items-center justify-center gap-1.5 transition-colors shadow-md"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={businessInfo.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl text-center flex items-center justify-center gap-1.5 transition-colors shadow-md"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Waze Rota</span>
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-[#141414] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-white">Horário de Funcionamento</h3>
                  <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300 mt-2">
                    <p className="flex justify-between items-center font-medium">
                      <span>{businessInfo.hours.weekdays}</span>
                    </p>
                    <p className="flex justify-between items-center font-medium">
                      <span>{businessInfo.hours.weekend}</span>
                    </p>
                    <p className="text-zinc-500 text-xs italic pt-1">
                      * Segunda-feira: Fechado para descanso da equipe.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-[#141414] text-white p-6 sm:p-8 rounded-2xl border border-amber-500/30 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.2em]">Atendimento Rápido</span>
                  <h4 className="font-serif font-bold text-xl text-white mt-1">{businessInfo.phoneDisplay}</h4>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-black flex items-center justify-center font-black shadow-lg shadow-amber-500/20">
                  <Phone className="w-6 h-6" />
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps iFrame Container */}
          <div className="lg:col-span-7 h-[420px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative bg-[#141414]">
            {/* Embedded Google Maps iframe centered on Lençóis Paulista - SP */}
            <iframe
              title="Mapa Pastelaria Yamachita Lençóis Paulista SP"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14732.17646549221!2d-48.8021!3d-22.5975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c74f57502c3955%3A0x897825b4ec2b0120!2sLen%C3%A7%C3%B3is%20Paulista%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-110 opacity-85 hover:opacity-100 transition-opacity"
            ></iframe>

            {/* Custom Map Pin Overlay Card */}
            <div className="absolute top-4 left-4 bg-[#0A0A0A]/95 backdrop-blur-md p-4 rounded-2xl border border-amber-500/30 shadow-xl max-w-xs text-xs text-zinc-300">
              <div className="font-serif font-bold text-sm text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                Pastelaria Yamachita
              </div>
              <p className="text-zinc-400 text-[11px] mt-1">
                Lençóis Paulista - SP • Estacionamento fácil na porta
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
