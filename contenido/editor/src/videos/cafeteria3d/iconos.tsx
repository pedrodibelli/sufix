// El dibujito de cada cafetería en la búsqueda de Google: una taza humeando sobre el color del local.
import React from 'react';

export const TazaIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <path d="M22 36 H54 V48 Q54 60 38 60 Q22 60 22 48 Z" fill="#FFFFFF" stroke={bolas[0]} strokeWidth="3" />
    <path d="M54 40 Q64 40 62 48 Q60 54 53 53" fill="none" stroke={bolas[0]} strokeWidth="3.5" />
    <rect x="18" y="62" width="40" height="4" rx="2" fill={bolas[0]} />
    <path d="M31 30 Q28 25 31 20 M39 30 Q36 25 39 20 M47 30 Q44 25 47 20" fill="none" stroke={bolas[0]} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
