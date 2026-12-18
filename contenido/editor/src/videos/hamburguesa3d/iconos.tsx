// El dibujito de cada hamburguesería en la búsqueda de Google: una hamburguesa sobre el color del local.
import React from 'react';

export const BurgerIcono: React.FC<{bolas: [string, string]; tam?: number}> = ({bolas, tam = 62}) => (
  <svg width={tam} height={tam} viewBox="0 0 80 80">
    <rect x="6" y="6" width="68" height="68" rx="16" fill={bolas[1]} />
    <path d="M18 38 Q18 20 40 20 Q62 20 62 38 Z" fill="#E8A548" />
    <rect x="16" y="39" width="48" height="4" rx="2" fill="#5DA03A" />
    <rect x="17" y="43" width="46" height="8" rx="4" fill={bolas[0]} />
    <path d="M18 51 H62 L58 56 H22 Z" fill="#F6C445" />
    <rect x="18" y="56" width="44" height="8" rx="4" fill="#E8A548" />
  </svg>
);
