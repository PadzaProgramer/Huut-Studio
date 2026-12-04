import React from 'react';

interface HuutLogoProps {
  variant?: 'compact' | 'full' | 'emblem';
  tone?: 'light' | 'dark';
  className?: string;
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/image_f81d9479.png';

/**
 * Official HUUT Zlatibor circular emblem (forest green #2B533F & antique gold #C6A65F).
 * Slight 1.105x scale inside a circular mask trims the outer white canvas margin with zero halo.
 */
export const HuutLogo: React.FC<HuutLogoProps> = ({
  variant = 'compact',
  tone = 'light',
  className = '',
}) => {
  const textColor = tone === 'light' ? 'text-[#F7F4EC]' : 'text-[#182B21]';
  const subTextColor = tone === 'light' ? 'text-[#C6A65F]' : 'text-[#2B533F]';

  const emblemBadge = (sizeClass: string) => (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden bg-[#2B533F] ring-1 ring-[#C6A65F]/45 shadow-sm shrink-0 ${sizeClass}`}
    >
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="HUUT Zlatibor"
        width={96}
        height={96}
        loading={variant === 'full' ? 'lazy' : 'eager'}
        decoding="async"
        className="w-full h-full object-cover object-center scale-[1.105] select-none pointer-events-none"
      />
    </span>
  );

  if (variant === 'emblem') {
    return <span className={`inline-flex items-center ${className}`}>{emblemBadge('w-9 h-9')}</span>;
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex items-center gap-4 ${className}`}>
        {emblemBadge('w-20 h-20 sm:w-24 sm:h-24')}
        <div className="flex flex-col items-start gap-1.5">
          <span
            className={`text-[1.5rem] font-medium tracking-[0.34em] leading-none uppercase ${textColor}`}
          >
            HUUT
          </span>
          <span
            className={`text-[10px] font-medium tracking-[0.28em] uppercase ${subTextColor}`}
          >
            VACATION HOMES · ZLATIBOR
          </span>
        </div>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      {emblemBadge('w-10 h-10 sm:w-11 sm:h-11')}
      <span className="flex flex-col items-start leading-none">
        <span
          className={`text-[1.02rem] font-medium tracking-[0.32em] uppercase ${textColor}`}
        >
          HUUT
        </span>
        <span className={`mt-1 text-[9px] font-medium tracking-[0.26em] uppercase ${subTextColor}`}>
          ZLATIBOR
        </span>
      </span>
    </span>
  );
};
