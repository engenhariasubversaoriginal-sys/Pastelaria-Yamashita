import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'full';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', variant = 'full', size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-2xl md:text-3xl',
  };

  const iconSizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  };

  return (
    <div className={`flex items-center gap-3 font-bold tracking-tight select-none ${className}`}>
      {/* Sophisticated Dark Logo Badge */}
      <div className={`${iconSizes[size]} relative flex items-center justify-center rounded-full bg-amber-500 font-extrabold text-black shadow-lg shadow-amber-500/20 shrink-0 transform hover:scale-105 transition-transform`}>
        Y
      </div>

      <div className="flex flex-col">
        <div className={`font-serif tracking-tight leading-none italic uppercase ${sizeClasses[size]}`}>
          <span className="text-white font-bold">Yamachita</span>
        </div>
        <div className="text-[10px] font-sans uppercase tracking-[0.25em] text-amber-500 font-bold mt-1 flex items-center gap-1.5">
          <span>Pastelaria</span>
          <span className="w-1 h-1 rounded-full bg-amber-500 inline-block"></span>
          <span>Lençóis SP</span>
        </div>
      </div>
    </div>
  );
};
