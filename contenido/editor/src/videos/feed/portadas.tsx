// Portadas de los 4 reels del feed (13/11/2026): un cuadro del video y abajo el mismo texto que la portada de los
// carruseles (Bloque, en grande), así las 6 publicaciones se ven como un sistema. 1080 × 1920 (lo que pide Instagram
// para la portada de un reel); la grilla muestra el 3:4 del medio (de 240 a 1680), y ahí el texto cae igual que en los
// carruseles (240 + 1040). Los cuadros de "Dos restaurantes" y "Sin batería" salen del video mismo, sin los titulares
// de arriba (SinTitulares); el del #53 es el render de la placa negra (marca-oscuro-negro, sacado de nuevo con "Powered by COLOZ NFC") y el de "Cuántos se van", el toque de 47-nfc.
// Sacar: npx remotion still src/index-reels.ts feed-portadas "../Videos/Por subir/Instagram/Feed/Portadas/<n>.jpg" --frame=<k> --jpeg-quality=95 --gl=angle
import React from 'react';
import {AbsoluteFill, Freeze, Img, staticFile, useCurrentFrame} from 'remotion';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {DosRestoPerfil} from '../dosresto';
import {SinTitulares} from '../dosresto/capas';
import {PorDentroPerfil} from '../pordentro';
import {Bloque} from './opciones';

cargarFuente();

const NEGRO = '#0E0E0C';
type Portada = {nombre: string; fondo: React.ReactNode; etiqueta: string; titulo: React.ReactNode; bajada: string};
export const PORTADAS: Portada[] = [
  {
    nombre: '1 - Dos tipos de QR',
    fondo: <Img src={staticFile('feed/portadas/53-placa.jpg')} style={{position: 'absolute', left: -260, top: -40, width: 1600, height: 1600}} />,
    etiqueta: 'QR dinámico',
    titulo: 'Hay dos tipos de QR',
    bajada: 'Y uno se cambia sin reimprimir',
  },
  {
    nombre: '2 - Dos restaurantes',
    fondo: (
      <Freeze frame={50}>
        <DosRestoPerfil />
      </Freeze>
    ),
    etiqueta: 'Google Maps',
    titulo: 'Dos restaurantes, uno siempre lleno',
    bajada: 'Misma cuadra, misma comida',
  },
  {
    nombre: '3 - Sin batería',
    fondo: (
      <AbsoluteFill style={{transform: 'translate(-40px, -170px) scale(1.06)'}}>
        <Freeze frame={380}>
          <PorDentroPerfil />
        </Freeze>
      </AbsoluteFill>
    ),
    etiqueta: 'Por dentro',
    titulo: 'No tiene batería. ¿Cómo anda?',
    bajada: 'Lo que hay adentro de una placa NFC',
  },
  {
    nombre: '4 - Cuántos se van',
    fondo: <Img src={staticFile('feed/portadas/47-nfc.jpg')} style={{position: 'absolute', left: -54, top: -640, width: 1188, height: 2112}} />,
    etiqueta: 'Cómo funciona',
    titulo: (
      <>
        La reseña
        <br />
        en un toque
      </>
    ),
    bajada: 'Tu cliente apoya el celu o escanea el QR',
  },
];
// la composición dura más que las portadas: Remotion no deja congelar (Freeze) un cuadro más allá de su largo
export const CUADROS_PORTADAS = 600;

export const FeedPortadas: React.FC = () => {
  const p = PORTADAS[Math.min(useCurrentFrame(), PORTADAS.length - 1)];
  return (
    <SinTitulares.Provider value>
      <AbsoluteFill style={{backgroundColor: NEGRO, fontFamily: FUENTE}}>
        {p.fondo}
        <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(14,14,12,0) 0px, rgba(14,14,12,0) 1040px, ${NEGRO} 1290px)`}} />
        <Bloque etiqueta={p.etiqueta} titulo={p.titulo} bajada={p.bajada} top={1280} grande />
      </AbsoluteFill>
    </SinTitulares.Provider>
  );
};
