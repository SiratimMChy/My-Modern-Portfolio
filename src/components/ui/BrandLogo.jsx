'use client'

import React, { useId } from 'react';

/**
 * Compact modern SMC crest: gradient C arc wrapping fused S and M.
 */
export default function BrandLogo({ size = 'sm' }) {
  const uid = useId().replace(/:/g, '');
  const isLarge = size === 'lg';

  return (
    <svg
      viewBox="0 0 44 42"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={`w-auto flex-shrink-0 select-none text-slate-900 dark:text-white transition-transform duration-300 group-hover:scale-105 ${
        isLarge ? 'h-11 sm:h-12' : 'h-8 sm:h-9'
      }`}
    >
      <defs>
        <linearGradient id={`${uid}-crest`} x1="4" y1="36" x2="38" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path
        d="M36 12 C32 6.5, 22.5 4.5, 14.5 7.5 C6.5 10.5, 4.5 21, 8 29 C11.5 36.5, 22.5 38, 31.5 33.5"
        stroke={`url(#${uid}-crest)`}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M21.5 14.5 C19.5 12.5, 15 13, 14.5 16 C14 19, 21.5 19.5, 20.5 23.5 C19.5 26.5, 14.5 26.5, 12.5 24.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 26 L26.5 14 L30.5 22 L35.5 14 L33.5 26"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
