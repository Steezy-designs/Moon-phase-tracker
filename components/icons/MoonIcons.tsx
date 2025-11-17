
import React from 'react';

const SVGWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_15px_rgba(220,220,255,0.7)]">
    <defs>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
        <stop offset="70%" style={{ stopColor: 'white', stopOpacity: 0.2 }} />
        <stop offset="100%" style={{ stopColor: 'white', stopOpacity: 0 }} />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="50" fill="url(#glow)" />
    {children}
  </svg>
);

export const NewMoon: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#1f2937" />
  </SVGWrapper>
);

export const WaxingCrescent: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#1f2937" />
    <path d="M 50 2 A 48 48 0 0 1 50 98 A 30 48 0 0 0 50 2 Z" fill="#f3f4f6" />
  </SVGWrapper>
);

export const FirstQuarter: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#1f2937" />
    <path d="M 50 2 A 48 48 0 0 1 50 98 L 50 2 Z" fill="#f3f4f6" />
  </SVGWrapper>
);

export const WaxingGibbous: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#f3f4f6" />
    <path d="M 50 2 A 48 48 0 0 0 50 98 A 30 48 0 0 1 50 2 Z" fill="#1f2937" />
  </SVGWrapper>
);

export const FullMoon: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#f3f4f6" />
  </SVGWrapper>
);

export const WaningGibbous: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#f3f4f6" />
    <path d="M 50 2 A 48 48 0 0 1 50 98 A 30 48 0 0 0 50 2 Z" fill="#1f2937" />
  </SVGWrapper>
);

export const ThirdQuarter: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#1f2937" />
    <path d="M 50 2 A 48 48 0 0 0 50 98 L 50 2 Z" fill="#f3f4f6" />
  </SVGWrapper>
);

export const WaningCrescent: React.FC = () => (
  <SVGWrapper>
    <circle cx="50" cy="50" r="48" fill="#1f2937" />
    <path d="M 50 2 A 48 48 0 0 0 50 98 A 30 48 0 0 1 50 2 Z" fill="#f3f4f6" />
  </SVGWrapper>
);
