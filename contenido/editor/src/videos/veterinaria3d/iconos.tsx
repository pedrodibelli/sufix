// El dibujito de cada veterinaria en la búsqueda de Google: una huella sobre el color del local.
import React from 'react';

export const HuellaIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <ellipse cx="40" cy="50" rx="13" ry="11" fill={bolas[0]} />
    <ellipse cx="22" cy="38" rx="5.5" ry="7" fill={bolas[0]} />
    <ellipse cx="32" cy="27" rx="5.5" ry="7" fill={bolas[0]} />
    <ellipse cx="48" cy="27" rx="5.5" ry="7" fill={bolas[0]} />
    <ellipse cx="58" cy="38" rx="5.5" ry="7" fill={bolas[0]} />
  </svg>
);
