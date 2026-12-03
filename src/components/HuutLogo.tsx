import React from 'react';

interface HuutLogoProps {
  variant?: 'compact' | 'full' | 'emblem';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Bespoke minimalist Scandinavian/Alpine SVG logo for Huut Vacation Homes Zlatibor.
 * Geometric gable roofline silhouette paired with wide-tracked HUUT typography.
 */
export const HuutLogo: React.FC<HuutLogoProps> = ({
  variant = 'compact',
  tone = 'light',
  className = '',
}) => {
  const strokeColor = tone === 'light' ? '#F5F2EB' : '#1A1E1C';
  const accentColor = '#B87A4B';
  const textColor = tone === 'light' ? 'text-[#F5F2EB]' : 'text-[#1A1E1C]';
  const subTextColor = tone === 'light' ? 'text-[#F5F2EB]/65' : 'text-[#646B66]';

  const emblemSvg = (sizeClass: string) => (
    <svg
      viewBox="0 0 44 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={sizeClass}
      aria-hidden="true"
    >
      {/* Outer pitched A-frame / Alpine gable roofline */}
      <path
        d="M4 33L22 5L40 33"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Inner architectural gable frame */}
      <path
        d="M11.5 33L22 16.5L32.5 33"
        stroke={accentColor}
        strokeWidth="1.35"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Horizontal ridge / threshold baseline */}
      <line
        x1="2"
        y1="33"
        x2="42"
        y2="33"
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      {/* Minimalist panoramic glass vertical mullion */}
      <line
        x1="22"
        y1="16.5"
        x2="22"
        y2="33"
        stroke={accentColor}
        strokeWidth="1.2"
      />
    </svg>
  );

  if (variant === 'emblem') {
    return <span className={`inline-flex items-center ${className}`}>{emblemSvg('w-8 h-7')}</span>;
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex flex-col items-start gap-2.5 ${className}`}>
        <div className="flex items-center gap-3.5">
          {emblemSvg('w-9 h-8 shrink-0')}
          <span
            className={`text-[1.45rem] font-medium tracking-[0.34em] leading-none uppercase ${textColor}`}
          >
            HUUT
          </span>
        </div>
        <span
          className={`text-[10px] font-medium tracking-[0.28em] uppercase ${subTextColor}`}
        >
          VACATION HOMES · ZLATIBOR
        </span>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {emblemSvg('w-7 h-6 shrink-0')}
      <span
        className={`text-[1.05rem] font-medium tracking-[0.32em] leading-none uppercase ${textColor}`}
      >
        HUUT
      </span>
    </span>
  );
};
