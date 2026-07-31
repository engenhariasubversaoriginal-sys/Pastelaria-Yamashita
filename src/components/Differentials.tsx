import React from 'react';
import { ChefHat, UtensilsCrossed, ShieldCheck, Zap, Users, HeartHandshake } from 'lucide-react';
import { DIFFERENTIALS_DATA } from '../data/businessData';

const iconMap: Record<string, React.ElementType> = {
  ChefHat,
  UtensilsCrossed,
  ShieldCheck,
  Zap,
  Users,
  HeartHandshake,
};

export const Differentials: React.FC = () => {
  return (
    <section id="diferenciais" className="py-16 md:py-24 bg-[#0F0F0F] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 md:mb-16">
          <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-xs bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20 inline-block">
            Qualidade & Tradição
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light text-white tracking-tight">
            Nossos <span className="italic font-bold text-amber-500">Diferenciais</span> Yamachita
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto font-sans">
            Cada detalhe da nossa pastelaria é pensado para entregar a receita perfeita com sabor autêntico.
          </p>
        </div>

        {/* Grid 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DIFFERENTIALS_DATA.map((item) => {
            const IconComponent = iconMap[item.iconName] || ChefHat;
            return (
              <div
                key={item.id}
                className="group relative bg-[#141414] rounded-2xl p-6 sm:p-8 shadow-xl border border-white/10 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500 text-black flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform font-bold">
                      <IconComponent className="w-7 h-7 stroke-[2.2]" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-white mb-3 group-hover:text-amber-500 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-semibold text-amber-500">
                  <span>Padrão Yamachita</span>
                  <span className="w-1 h-1 rounded-full bg-amber-500"></span>
                  <span>Garantia de Sabor</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
