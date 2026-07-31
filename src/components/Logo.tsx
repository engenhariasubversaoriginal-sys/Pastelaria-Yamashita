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
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`flex items-center gap-2.5 font-bold tracking-tight select-none ${className}`}>
      {/* Artisan Pastel Golden Icon */}
      <div className={`${iconSizes[size]} relative flex items-center justify-center rounded-xl bg-amber-500 bg-gradient-to-tr from-amber-600 via-yellow-500 to-amber-400 text-stone-900 shadow-md shadow-amber-500/25 ring-2 ring-amber-300/40 transform hover:rotate-3 transition-transform duration-300`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-3/4 h-3/4 text-stone-950 stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
          {/* Half-moon / Pastel crimped shape */}
          <path d="M4 17C4 11.4772 8.47715 7 14 7H20V13C20 18.5228 15.5228 23 10 23" transform="rotate(-45 12 12)" />
          {/* Crimped edges dots */}
          <circle cx="7" cy="17" r="1" fill="currentColor" />
          <circle cx="10" cy="19" r="1" fill="currentColor" />
          <circle cx="14" cy="19" r="1" fill="currentColor" />
          <circle cx="17" cy="17" r="1" fill="currentColor" />
          {/* Steam lines */}
          <path d="M9 4C9 3 10 2 10 1" className="opacity-80 stroke-[1.8]" />
          <path d="M13 5C13 4 14 3 14 2" className="opacity-80 stroke-[1.8]" />
          <path d="M17 4C17 3 18 2 18 1" className="opacity-80 stroke-[1.8]" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className={`font-serif tracking-tight leading-none ${sizeClasses[size]} ${variant === 'dark' ? 'text-stone-900' : 'text-stone-900'}`}>
          <span className="text-amber-600 font-extrabold">PASTELARIA</span>{' '}
          <span className="text-stone-900 dark:text-amber-400 font-black">YAMACHITA</span>
        </div>
        <div className="text-[10px] md:text-[11px] font-sans uppercase tracking-widest text-amber-700 dark:text-amber-300 font-semibold mt-0.5 flex items-center gap-1">
          <span>Lençóis Paulista - SP</span>
          <span className="w-1 h-1 rounded-full bg-amber-500 inline-block"></span>
          <span>Desde Tradição</span>
        </div>
      </div>
    </div>
  );
};
