// El dibujito de cada pizzería en la búsqueda de Google: una porción sobre el color del local.
import React from 'react';

export const PorcionIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <path d="M18 22 Q40 12 62 22 L40 68 Z" fill="#F6C445" />
    <path d="M16 21 Q40 9 64 21 Q64 27 60 28 Q40 18 20 28 Q16 27 16 21 Z" fill="#C98A4B" />
    <circle cx="33" cy="32" r="5" fill={bolas[0]} />
    <circle cx="47" cy="34" r="4.5" fill={bolas[0]} />
    <circle cx="40" cy="48" r="4" fill={bolas[0]} />
  </svg>
);
