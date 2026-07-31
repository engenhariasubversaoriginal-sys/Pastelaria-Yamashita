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
    <section id="diferenciais" className="py-16 md:py-24 bg-amber-50/60 dark:bg-stone-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 md:mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider text-xs sm:text-sm bg-amber-100 dark:bg-amber-950/60 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Por Que Escolher A Yamachita
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-stone-900 dark:text-stone-100 tracking-tight">
            Nossos Diferenciais de Qualidade
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-base sm:text-lg">
            Cada detalhe da Pastelaria Yamachita é pensado para levar o verdadeiro sabor artesanal até você e sua família.
          </p>
        </div>

        {/* Grid 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DIFFERENTIALS_DATA.map((item) => {
            const IconComponent = iconMap[item.iconName] || ChefHat;
            return (
              <div
                key={item.id}
                className="group relative bg-white dark:bg-stone-800/90 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl border border-amber-100 dark:border-stone-700/80 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-stone-950 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-7 h-7 stroke-[2.2]" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/40 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-stone-900 dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-stone-600 dark:text-stone-300 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-700/50 flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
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
