import React from 'react';
import { COMPANY } from '../data/company';

interface BrandMarkProps {
  variant?: 'full' | 'compact' | 'monogram';
  size?: 'sm' | 'md' | 'header';
  theme?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Exact geometric H. emblem matching the H Mart Traders Limited logo:
 * Two solid rounded vertical uprights bridged by a diagonal Signal Vermilion (#E84A1A)
 * crossbar rising left-to-right, paired with a bottom-right rounded vermilion square period.
 */
export function HMartMonogram({
  theme = 'light',
  size = 34,
  className = '',
}: {
  theme?: 'light' | 'dark';
  size?: number;
  className?: string;
}) {
  const ink = theme === 'dark' ? '#FFFFFF' : '#141518';
  const accent = '#E84A1A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Diagonal vermilion bridge drawn behind the two solid uprights */}
      <polygon points="15,37 37,18 37,29 15,48" fill={accent} />
      {/* Left solid vertical upright */}
      <rect x="6" y="7" width="12" height="50" rx="3.2" fill={ink} />
      {/* Right solid vertical upright */}
      <rect x="35" y="7" width="12" height="50" rx="3.2" fill={ink} />
      {/* Bottom-right square vermilion period */}
      <rect x="51" y="47.5" width="9.5" height="9.5" rx="2" fill={accent} />
    </svg>
  );
}

export function BrandMark({
  variant = 'full',
  size = 'md',
  theme = 'light',
  showTagline = true,
  className = '',
}: BrandMarkProps) {
  const primaryText =
    theme === 'dark'
      ? 'text-white transition-colors duration-300'
      : 'text-[#141518] transition-colors duration-300';
  const secondaryText =
    theme === 'dark'
      ? 'text-neutral-300 transition-colors duration-300'
      : 'text-[#2B2E36] transition-colors duration-300';

  if (variant === 'monogram') {
    return <HMartMonogram theme={theme} size={36} className={className} />;
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
        <HMartMonogram theme={theme} size={28} />
        <span className={`font-display text-[17px] font-bold tracking-tight ${primaryText}`}>
          {COMPANY.name}
        </span>
      </span>
    );
  }

  if (size === 'header') {
    return (
      <div className={`inline-flex flex-col select-none w-fit ${className}`}>
        <div className="flex items-center gap-2 sm:gap-2.5">
          <HMartMonogram
            theme={theme}
            size={40}
            className="w-9 h-9 sm:w-10 sm:h-10 shrink-0"
          />
          <div className="flex flex-col justify-between leading-none">
            <span
              className={`font-display font-extrabold tracking-[-0.02em] leading-[0.9] uppercase text-[19px] sm:text-[22px] ${primaryText}`}
            >
              H MART
            </span>
            <span
              className={`font-display font-semibold uppercase text-[7.5px] sm:text-[8.5px] tracking-[0.21em] sm:tracking-[0.23em] mt-1 ${secondaryText}`}
            >
              TRADERS LIMITED
            </span>
          </div>
        </div>
      </div>
    );
  }

  const isSmall = size === 'sm';

  return (
    <div className={`inline-flex flex-col select-none w-fit ${className}`}>
      <div className={`flex items-center ${isSmall ? 'gap-2.5' : 'gap-3'}`}>
        <HMartMonogram theme={theme} size={isSmall ? 42 : 46} className="shrink-0" />
        <div className="flex flex-col justify-between leading-none">
          <span
            className={`font-display font-extrabold tracking-[-0.02em] leading-[0.9] uppercase ${
              isSmall ? 'text-[23px]' : 'text-[28px]'
            } ${primaryText}`}
          >
            H MART
          </span>
          <span
            className={`font-display font-semibold uppercase ${
              isSmall
                ? 'text-[8.5px] tracking-[0.23em] mt-1'
                : 'text-[10px] tracking-[0.26em] mt-1.5'
            } ${secondaryText}`}
          >
            TRADERS LIMITED
          </span>
        </div>
      </div>
      {showTagline && (
        <span
          className={`font-display font-semibold uppercase text-[#E84A1A] whitespace-nowrap ${
            isSmall
              ? 'text-[7px] tracking-[0.195em] mt-1'
              : 'text-[9.5px] tracking-[0.225em] mt-2'
          }`}
        >
          {COMPANY.businessLine}
        </span>
      )}
    </div>
  );
}
