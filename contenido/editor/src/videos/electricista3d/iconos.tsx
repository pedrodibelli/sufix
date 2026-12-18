// El dibujito de cada electricista en la búsqueda de Google: un rayo sobre el color de la camioneta.
import React from 'react';

export const RayoIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <path d="M45 12 L22 44 H37 L31 68 L58 32 H43 Z" fill="#FFC928" stroke={bolas[0]} strokeWidth="3" strokeLinejoin="round" />
  </svg>
);
