import React from 'react';
import {AbsoluteFill, useRemotionEnvironment} from 'remotion';
import {COLOR, FUENTE} from './marca';
import {TAPA} from './zonas';

// Franjas rojas sobre lo que TikTok tapa con sus botones. **Solo se ven en el estudio**: en el render no salen
// nunca. Nacieron el 7/10/2026: Pedro subió el #05 con el marcador debajo de las pestañas y lo tuvo que borrar.
// Las medidas están en `zonas.ts`.
const ZONAS: {nombre: string; x: number; y: number; ancho: number; alto: number}[] = [
  {nombre: 'Pestañas (Para ti, Amigos…)', x: 0, y: 0, ancho: 1080, alto: TAPA.arriba},
  {nombre: 'Se recorta', x: 0, y: TAPA.arriba, ancho: TAPA.costado, alto: TAPA.abajo - TAPA.arriba},
  {nombre: 'Se recorta', x: 1080 - TAPA.costado, y: TAPA.arriba, ancho: TAPA.costado, alto: TAPA.botonesY[0] - TAPA.arriba},
  {nombre: 'Botones', x: TAPA.botonesX, y: TAPA.botonesY[0], ancho: 1080 - TAPA.botonesX, alto: TAPA.botonesY[1] - TAPA.botonesY[0]},
  {nombre: 'Usuario y descripción', x: 0, y: TAPA.abajo, ancho: TAPA.botonesX, alto: 1920 - TAPA.abajo},
];

export const GuiaTikTok: React.FC = () => {
  const {isStudio, isRendering} = useRemotionEnvironment();
  if (!isStudio || isRendering) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {ZONAS.map((z, k) => {
        const finita = z.ancho < 120; // el cartel va parado
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: z.x,
              top: z.y,
              width: z.ancho,
              height: z.alto,
              boxSizing: 'border-box',
              background: 'repeating-linear-gradient(135deg, rgba(240,86,74,0.2) 0 14px, rgba(240,86,74,0.07) 14px 28px)',
              border: `3px dashed ${COLOR.rojo}`,
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: finita ? 6 : 12,
                top: 10,
                padding: finita ? '12px 4px' : '4px 12px',
                borderRadius: 8,
                background: COLOR.rojo,
                color: '#FFFFFF',
                fontFamily: FUENTE,
                fontWeight: 700,
                fontSize: 24,
                whiteSpace: 'nowrap',
                writingMode: finita ? 'vertical-rl' : undefined,
              }}
            >
              {z.nombre}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
