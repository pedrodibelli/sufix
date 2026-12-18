// El dibujito de cada farmacia en la búsqueda de Google: la cruz verde sobre el color del local.
import React from 'react';

export const CruzIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <path d="M31 16 H49 V31 H64 V49 H49 V64 H31 V49 H16 V31 H31 Z" fill="#FFFFFF" />
    <path d="M33 19 H47 V33 H61 V47 H47 V61 H33 V47 H19 V33 H33 Z" fill={bolas[0]} />
  </svg>
);
