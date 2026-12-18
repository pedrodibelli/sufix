// El dibujito de cada barbería en la búsqueda de Google: una tijera sobre el color del local.
import React from 'react';

export const TijeraIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <g transform="rotate(-45 40 40)">
      <path d="M38 14 L42 14 L44 44 L36 44 Z" fill="#9AA3AB" transform="rotate(10 40 44)" />
      <path d="M38 14 L42 14 L44 44 L36 44 Z" fill="#C9CFD5" transform="rotate(-10 40 44)" />
      <circle cx="40" cy="44" r="2.6" fill="#5F6368" />
      <circle cx="31" cy="58" r="7" fill="none" stroke={bolas[0]} strokeWidth="5" />
      <circle cx="49" cy="58" r="7" fill="none" stroke={bolas[0]} strokeWidth="5" />
      <path d="M35 52 L39 46 M45 52 L41 46" stroke={bolas[0]} strokeWidth="5" strokeLinecap="round" />
    </g>
  </svg>
);
