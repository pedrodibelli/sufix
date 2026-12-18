// El dibujito de cada acuario en la búsqueda de Google (en las heladerías era un cucurucho): un pez con los dos colores
// del local, sobre agua.
import React from 'react';

export const PezIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="36" fill="#BFE6FA" />
    <path d="M10 52 Q 25 46 40 52 T 70 52 L70 76 L10 76 Z" fill="#8FD0F2" opacity="0.7" />
    <g transform="translate(40 38)">
      <path d="M-22 0 L-34 -11 L-31 0 L-34 11 Z" fill={bolas[0]} />
      <ellipse cx="0" cy="0" rx="23" ry="14" fill={bolas[0]} />
      <path d="M-6 -13 Q -2 0 -6 13" stroke={bolas[1]} strokeWidth="5" fill="none" />
      <path d="M8 -12 Q 12 0 8 12" stroke={bolas[1]} strokeWidth="4" fill="none" />
      <circle cx="14" cy="-3" r="3.6" fill="#FFFFFF" />
      <circle cx="15" cy="-3" r="1.8" fill="#141414" />
    </g>
    <circle cx="62" cy="22" r="3" fill="#FFFFFF" opacity="0.85" />
    <circle cx="67" cy="14" r="2" fill="#FFFFFF" opacity="0.85" />
  </svg>
);
