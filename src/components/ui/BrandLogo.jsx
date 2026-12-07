import React, { useId } from 'react';

/**
 * Pure-vector connected steep-italic SMC signature with theme swoosh underline.
 */
export default function BrandLogo({ size = 'sm' }) {
  const uid = useId().replace(/:/g, '');
  const isLarge = size === 'lg';

  return (
    <svg
      viewBox="0 0 152 70"
      fill="none"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={`w-auto flex-shrink-0 select-none text-slate-900 dark:text-white transition-transform duration-300 group-hover:scale-105 ${
        isLarge ? 'h-10 sm:h-11' : 'h-7 sm:h-8'
      }`}
    >
      <defs>
        <linearGradient id={`${uid}-swoosh`} x1="20" y1="63" x2="146" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
          <stop offset="22%" stopColor="#38bdf8" stopOpacity="0.95" />
          <stop offset="64%" stopColor="#6366f1" stopOpacity="1" />
          <stop offset="92%" stopColor="#8b5cf6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M29 22 C43 18, 60 11, 63 7 C65 4, 53 4.5, 42 10.5 C31 16.5, 29 24.5, 41 28 C52 31.5, 51 40, 36 46.5 C23 52, 12 49, 13 43 C14 38.5, 23 41, 32 45 C42 47, 55 32, 69 12 C71 9.5, 67 27, 64 35 C72 24, 83 12, 88 10.5 C91 9.5, 84 30.5, 85 37.5 C86 42, 92 38, 96 27 C102 14, 117 11, 127 16 C117 11, 102 14, 96 27 C91 39, 98 44.5, 111 41 C122 38, 134 30, 141 23"
        stroke="currentColor"
        strokeWidth="3.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 63 C60 54.5, 102 47.5, 146 43 C105 49.5, 62 58.5, 22 63 Z"
        fill={`url(#${uid}-swoosh)`}
      />
    </svg>
  );
}
