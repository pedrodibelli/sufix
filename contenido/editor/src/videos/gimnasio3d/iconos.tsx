// El dibujito de cada gimnasio en la búsqueda de Google: una mancuerna sobre el color del local.
import React from 'react';

export const MancuernaIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <g transform="rotate(-35 40 40)">
      <rect x="20" y="37" width="40" height="6" rx="3" fill="#9AA3AB" />
      <rect x="14" y="26" width="8" height="28" rx="3" fill={bolas[0]} />
      <rect x="22" y="30" width="6" height="20" rx="2" fill={bolas[0]} />
      <rect x="58" y="26" width="8" height="28" rx="3" fill={bolas[0]} />
      <rect x="52" y="30" width="6" height="20" rx="2" fill={bolas[0]} />
    </g>
  </svg>
);
