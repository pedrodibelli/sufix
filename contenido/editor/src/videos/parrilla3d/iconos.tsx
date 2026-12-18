// El dibujito de cada parrilla en la búsqueda de Google: un choripán sobre el color del local.
import React from 'react';

export const ChoriIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <g transform="rotate(-30 40 40)">
      <rect x="12" y="38" width="56" height="16" rx="8" fill="#D9A35B" />
      <rect x="9" y="30" width="62" height="12" rx="6" fill="#8E3B2A" />
      <rect x="12" y="24" width="56" height="12" rx="6" fill="#E3B46E" />
      <circle cx="26" cy="36" r="2.2" fill="#3E8B3A" />
      <circle cx="40" cy="35" r="2.2" fill="#3E8B3A" />
      <circle cx="54" cy="36" r="2.2" fill="#3E8B3A" />
    </g>
  </svg>
);
