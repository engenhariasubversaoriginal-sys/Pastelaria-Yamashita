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
    <section id="localizacao" className="py-16 md:py-24 bg-amber-50/70 dark:bg-stone-950/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider text-xs sm:text-sm bg-amber-100 dark:bg-amber-950/80 px-3.5 py-1 rounded-full border border-amber-300 dark:border-amber-800 inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            Localização e Contato
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif text-stone-900 dark:text-white tracking-tight">
            Venha Nos Visitar
          </h1>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg">
            Esperamos por você e sua família em nosso espaço em Lençóis Paulista - SP.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 space-y-6">

            {/* Address Card */}
            <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-lg space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-white">Endereço Completo</h3>
                  <p className="text-stone-700 dark:text-stone-300 text-sm mt-1 leading-relaxed">
                    {businessInfo.address}, {businessInfo.neighborhood}<br />
                    {businessInfo.city} - {businessInfo.state}<br />
                    CEP: {businessInfo.zipCode}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex gap-2">
                <a
                  href={businessInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={businessInfo.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl text-center flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Waze Rota</span>
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-lg space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-white">Horário de Funcionamento</h3>
                  <div className="space-y-1.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 mt-2">
                    <p className="flex justify-between items-center font-medium">
                      <span>{businessInfo.hours.weekdays}</span>
                    </p>
                    <p className="flex justify-between items-center font-medium">
                      <span>{businessInfo.hours.weekend}</span>
                    </p>
                    <p className="text-stone-400 text-xs italic pt-1">
                      * Segunda-feira: Fechado para descanso da equipe.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-stone-900 text-white p-6 rounded-2xl border border-stone-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">Atendimento Rápido</span>
                  <h4 className="font-serif font-bold text-xl">{businessInfo.phoneDisplay}</h4>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-stone-950 flex items-center justify-center font-black">
                  <Phone className="w-6 h-6" />
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
                <span>Conversar e Pedir via WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps iFrame Container */}
          <div className="lg:col-span-7 h-[420px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-2 border-stone-200 dark:border-stone-800 relative bg-stone-900">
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
              className="w-full h-full filter saturate-110"
            ></iframe>

            {/* Custom Map Pin Overlay Card */}
            <div className="absolute top-4 left-4 bg-stone-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-amber-500/40 shadow-xl max-w-xs text-xs text-stone-200">
              <div className="font-serif font-bold text-sm text-white flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                Pastelaria Yamachita
              </div>
              <p className="text-stone-400 text-[11px] mt-0.5">
                Lençóis Paulista - SP • Estacionamento fácil na porta
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
