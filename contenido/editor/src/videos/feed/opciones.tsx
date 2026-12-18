// Carrusel "Opciones" para el feed de Instagram (12/11/2026, Pedro: "el del medio, arriba de todo, es lo que más se
// ve"; con los renders que ya están en la web). 1080 × 1440 (3:4, lo que muestra la grilla del perfil), una placa por
// cuadro: el cuadro k es la placa k. Informativo, sin precios ni pedidos.
// Renders: web/assets/fotos/render (los exhibidores, de empresas/, que son los que tienen QR), copiados a
// public/feed/opciones a 1300 px. Sacados de nuevo el 13/11/2026 con "Powered by COLOZ NFC" (las texturas pasadas por
// ventas/disenos-sistema/powered.py; mismas escenas: esc-emp-pack1-bn-negro, esc-placa-bn, esc-emp-exhibidor-bn,
// esc-emp-disenos, esc-dos-bn-negro y marca-oscuro).
// Sacar: for k in 0 1 2 3 4 5; do npx remotion still src/index-reels.ts feed-opciones "../Videos/Por subir/Instagram/Feed/Opciones/$((k+1)).jpg" --frame=$k --jpeg-quality=95; done
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE, cargarFuente} from '../../coloz/marca';

cargarFuente();

// ancho: a cuánto va el render (1300 por defecto; el de los tres diseños, más chico para que entren enteros)
type Placa = {foto: string; etiqueta: string; titulo: React.ReactNode; bajada: string; portada?: boolean; ancho?: number};
const PLACAS: Placa[] = [
  {foto: 'portada', etiqueta: 'Placas y exhibidores NFC', titulo: '¿Cuál va en tu local?', bajada: 'Modelos, diseños y colores', portada: true},
  {foto: 'placa', etiqueta: '01 · La placa', titulo: '11 × 11 cm, autoadhesiva', bajada: 'Se pega en el mostrador, la mesa o la pared'},
  {foto: 'exhibidor', etiqueta: '02 · El exhibidor', titulo: 'En L, se para solo', bajada: '17 × 11 cm con base de 8 cm, para el mostrador o la caja'},
  {foto: 'disenos', etiqueta: '03 · Diseños', titulo: (
      <>
        Google, Instagram
        <br />o WhatsApp
      </>
    ), bajada: 'Reseñas, seguidores o mensajes, con el mismo toque', ancho: 1120},
  {foto: 'colores', etiqueta: '04 · Colores', titulo: 'Blanco y negro, o negro', bajada: 'En la placa y en el exhibidor'},
  {foto: 'qr', etiqueta: '05 · Cómo se usa', titulo: 'Con un toque o con el QR', bajada: 'Tu cliente apoya el celu o escanea el código. Anda con iPhone y Android, sin app'},
];
export const CUADROS_OPCIONES = PLACAS.length;

const NEGRO = '#0E0E0C';
export const FeedOpciones: React.FC = () => {
  const p = PLACAS[Math.min(useCurrentFrame(), PLACAS.length - 1)];
  const ancho = p.ancho ?? 1300;
  return (
    <AbsoluteFill style={{backgroundColor: NEGRO, fontFamily: FUENTE}}>
      {/* el render, con el piso que se funde en el negro */}
      <Img src={staticFile(`feed/opciones/${p.foto}.jpg`)} style={{position: 'absolute', left: (1080 - ancho) / 2, top: -40, width: ancho, height: ancho}} />
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(14,14,12,0) 0px, rgba(14,14,12,0) 840px, ${NEGRO} 1070px)`}} />
      <Bloque etiqueta={p.etiqueta} titulo={p.titulo} bajada={p.bajada} top={p.portada ? 1040 : 1070} grande={p.portada} />
    </AbsoluteFill>
  );
};

// El texto de abajo, igual en los dos carruseles y en las portadas de los reels (así la grilla se ve como un sistema):
// la etiqueta dorada, el título y la bajada. En la grilla de 3:4 va de 1070 a 1440 (en 9:16, top + 240).
export const Bloque: React.FC<{etiqueta: string; titulo: React.ReactNode; bajada?: string; top: number; grande?: boolean; tamBajada?: number}> = ({etiqueta, titulo, bajada, top, grande, tamBajada = 34}) => (
  <div style={{position: 'absolute', left: 84, right: 84, top, fontFamily: FUENTE}}>
    <div style={{fontSize: 28, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#DDA850'}}>{etiqueta}</div>
    <div style={{marginTop: 22, fontSize: grande ? 92 : 70, fontWeight: 800, lineHeight: 1.04, letterSpacing: '-0.015em', color: '#F2F0EA'}}>{titulo}</div>
    {bajada ? <div style={{marginTop: 22, fontSize: tamBajada, fontWeight: 500, lineHeight: 1.3, color: '#8E8C84'}}>{bajada}</div> : null}
  </div>
);
