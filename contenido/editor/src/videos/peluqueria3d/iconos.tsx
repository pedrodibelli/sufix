// El dibujito de cada peluquería en la búsqueda de Google: un secador de pelo sobre el color del local.
import React from 'react';

export const SecadorIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <rect x="22" y="22" width="36" height="22" rx="11" fill={bolas[0]} />
    <rect x="12" y="26" width="12" height="14" rx="3" fill="#2D2C30" />
    <rect x="38" y="40" width="10" height="24" rx="5" fill={bolas[0]} transform="rotate(-10 43 52)" />
    <circle cx="50" cy="33" r="5" fill="#FFFFFF" opacity=".7" />
  </svg>
);
