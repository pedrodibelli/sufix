import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLOR} from './marca';

// Una pantalla de celu (dibujada a 1080 × 1920: el panel, el chat, NFC Tools…) achicada dentro de lo que TikTok no
// tapa (zonas.ts): debajo de las pestañas, a la izquierda de los botones y arriba de los subtítulos, que van debajo
// de la pantalla (SUBS_PANTALLA) y nunca pisan lo que se toca. Pedro, 18/10/2026: a pantalla completa, en TikTok los
// botones tapaban los números y los botones del panel, las pestañas la cabecera, y el chat se veía todo muy grande.
export const PANTALLA = {escala: 2 / 3, x: 180, y: 285, radio: 54}; // de x 180 a 900 y de y 285 a 1565
export const SUBS_PANTALLA = 1645;

export const PantallaSegura: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: COLOR.negro}}>
    <div
      style={{
        position: 'absolute',
        left: PANTALLA.x,
        top: PANTALLA.y,
        width: 1080 * PANTALLA.escala,
        height: 1920 * PANTALLA.escala,
        borderRadius: PANTALLA.radio,
        overflow: 'hidden',
        isolation: 'isolate',
        boxShadow: '0 0 0 3px rgba(255,255,255,0.10), 0 30px 90px rgba(0,0,0,0.7)',
      }}
    >
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${PANTALLA.escala})`, transformOrigin: '0 0'}}>
        {children}
      </div>
    </div>
  </AbsoluteFill>
);
