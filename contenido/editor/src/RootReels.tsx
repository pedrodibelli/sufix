import React from 'react';
import {Composition} from 'remotion';
import {DURACION_R2_REEL, R2Reel} from './videos/r2-reel';
import {DURACION_R2_ANTONIO_REEL, R2AntonioReel} from './videos/r2-antonio-reel';
import {DURACION_R3_REEL, R3Reel} from './videos/r3-reel';
import {DURACION_R4_REEL, R4Reel} from './videos/r4-reel';
import {DURACION_R5_REEL, R5Reel} from './videos/r5-reel';
import {DURACION_G1_REEL, G1Reel} from './videos/g1-reel';
import {DURACION_G2_REEL, G2Reel} from './videos/g2-reel';
import {DURACION_G3_REEL, G3Reel} from './videos/g3-reel';
import {DURACION_G3B_REEL, G3bReel} from './videos/g3b-reel';
import {DURACION_G3B_REEL_IG, G3bReelIg} from './videos/g3b-reel-ig';
import {DURACION_G3C_REEL, G3cReel} from './videos/g3c-reel';
import {DURACION_G3C_REEL_IG, G3cReelIg} from './videos/g3c-reel-ig';
import {DURACION_G4_REEL, G4Reel} from './videos/g4-reel';
import {DURACION_G5_REEL, G5Reel} from './videos/g5-reel';
import {DURACION_G6_REEL, G6Reel} from './videos/g6-reel';
import {DURACION_G6B_REEL, G6bReel} from './videos/g6b';
import {DURACION_G6C_ANUNCIO, DURACION_G6C_REEL, G6cAnuncio, G6cReel} from './videos/g6c';
import {DURACION_G6D_REEL, G6dReel} from './videos/g6d';
import {DURACION_GH1_ANUNCIO, DURACION_GH1_REEL, GH1Anuncio, GH1Reel} from './videos/gh1';
import {DURACION_GH2_ANUNCIO, DURACION_GH2_REEL, GH2Anuncio, GH2Reel} from './videos/gh2';
import {DURACION_GH3_ANUNCIO, DURACION_GH3_REEL, GH3Anuncio, GH3Reel} from './videos/gh3';
import {DURACION_GH4_ANUNCIO, DURACION_GH4_REEL, GH4Anuncio, GH4Reel} from './videos/gh4';
import {DURACION_GH5_ANUNCIO, DURACION_GH5_REEL, GH5Anuncio, GH5Reel} from './videos/gh5';
import {DURACION_GL1, GL1} from './videos/gl1';
import {DURACION_GA1, GA1} from './videos/ga1';
import {DURACION_FAB3, Fab3} from './videos/fab3';
import {DURACION_RM1_ANUNCIO, RM1Anuncio} from './videos/rm1';
import {DURACION_GL2, GL2} from './videos/gl2';
import {DURACION_G7_REEL, G7Reel} from './videos/g7-reel';
import {DURACION_HELAD3D, DURACION_HELAD3D_COLO, Helad3D, Helad3DColo, Helad3DColoSin, Helad3DIg} from './videos/helad3d';
import {Acuario3D, Acuario3DSin, Acuario3DWa, DURACION_ACUARIO3D, DURACION_ACUARIO3D_WA} from './videos/acuario3d';
import {DURACION_FARMACIA3D, Farmacia3D, Farmacia3DSin} from './videos/farmacia3d';
import {DURACION_PIZZERIA3D, Pizzeria3D, Pizzeria3DSin} from './videos/pizzeria3d';
import {Barberia3D, Barberia3DSin, DURACION_BARBERIA3D} from './videos/barberia3d';
import {DURACION_VETERINARIA3D, Veterinaria3D, Veterinaria3DSin} from './videos/veterinaria3d';
import {DURACION_PORDENTRO, DURACION_PORDENTRO_PERFIL, PorDentro, PorDentroPerfil} from './videos/pordentro';
import {CUADROS_OPCIONES, FeedOpciones} from './videos/feed/opciones';
import {CUADROS_DESTACADAS, FeedDestacadas} from './videos/feed/destacadas';
import {CUADROS_PORTADAS, FeedPortadas} from './videos/feed/portadas';
import {CUADROS_RESULTADOS, FeedResultados} from './videos/feed/resultados';
import {DURACION_ELECTRICISTA3D, Electricista3D} from './videos/electricista3d';
import {Bodegon, DURACION_BODEGON} from './videos/bodegon';
import {DURACION_PARRILLA3D, Parrilla3D, Parrilla3DSin} from './videos/parrilla3d';
import {DURACION_GIMNASIO3D, Gimnasio3D, Gimnasio3DSin} from './videos/gimnasio3d';
import {Cafeteria3D, Cafeteria3DSin, DURACION_CAFETERIA3D} from './videos/cafeteria3d';
import {Cinco, DURACION_CINCO} from './videos/cinco';
import {CINCO_RUBROS} from './videos/cinco/rubros';
import {DURACION_HAMBURGUESA3D, Hamburguesa3D, Hamburguesa3DSin} from './videos/hamburguesa3d';
import {DURACION_HISTORIA, Historia} from './videos/historia';
import {DURACION_TRES, Tres} from './videos/tres';
import {DURACION_PELUQUERIA3D, Peluqueria3D, Peluqueria3DSin} from './videos/peluqueria3d';
import {DURACION_SERVICIO3D, Servicio3D} from './videos/servicio3d';
import {DURACION_DOSRESTO, DURACION_DOSRESTO_GUIA, DURACION_DOSRESTO_GUIA_COLO, DURACION_DOSRESTO_REVENTA, DURACION_DOSRESTO_VENTA, DURACION_DOSRESTO_PERFIL, DosResto, DosRestoPerfil, DosRestoGuia, DosRestoGuiaColo, DosRestoReventa, DosRestoVenta} from './videos/dosresto';

const FPS = 30;
const LISTA: [string, React.FC, number][] = [
  ['r2-reel', R2Reel, DURACION_R2_REEL],
  ['r2-antonio-reel', R2AntonioReel, DURACION_R2_ANTONIO_REEL],
  ['r3-reel', R3Reel, DURACION_R3_REEL],
  ['r4-reel', R4Reel, DURACION_R4_REEL],
  ['r5-reel', R5Reel, DURACION_R5_REEL],
  ['g1-reel', G1Reel, DURACION_G1_REEL],
  ['g2-reel', G2Reel, DURACION_G2_REEL],
  ['g3-reel', G3Reel, DURACION_G3_REEL],
  ['g3b-reel', G3bReel, DURACION_G3B_REEL],
  ['g3b-reel-ig', G3bReelIg, DURACION_G3B_REEL_IG],
  ['g3c-reel', G3cReel, DURACION_G3C_REEL],
  ['g3c-reel-ig', G3cReelIg, DURACION_G3C_REEL_IG],
  ['g4-reel', G4Reel, DURACION_G4_REEL],
  ['g5-reel', G5Reel, DURACION_G5_REEL],
  ['g6-reel', G6Reel, DURACION_G6_REEL],
  ['g6b-reel', G6bReel, DURACION_G6B_REEL],
  ['g6c-reel', G6cReel, DURACION_G6C_REEL],
  ['g6c-anuncio', G6cAnuncio, DURACION_G6C_ANUNCIO],
  ['g6d-reel', G6dReel, DURACION_G6D_REEL],
  ['gh1-reel', GH1Reel, DURACION_GH1_REEL],
  ['gh1-anuncio', GH1Anuncio, DURACION_GH1_ANUNCIO],
  ['gh2-reel', GH2Reel, DURACION_GH2_REEL],
  ['gh2-anuncio', GH2Anuncio, DURACION_GH2_ANUNCIO],
  ['gh3-reel', GH3Reel, DURACION_GH3_REEL],
  ['gh3-anuncio', GH3Anuncio, DURACION_GH3_ANUNCIO],
  ['gh4-reel', GH4Reel, DURACION_GH4_REEL],
  ['gh4-anuncio', GH4Anuncio, DURACION_GH4_ANUNCIO],
  ['gh5-reel', GH5Reel, DURACION_GH5_REEL],
  ['gh5-anuncio', GH5Anuncio, DURACION_GH5_ANUNCIO],
  ['gl1-anuncio', GL1, DURACION_GL1],
  ['ga1-reel', GA1, DURACION_GA1],
  ['fab3-reel', Fab3, DURACION_FAB3],
  ['rm1-anuncio', RM1Anuncio, DURACION_RM1_ANUNCIO],
  ['gl2-anuncio', GL2, DURACION_GL2],
  ['g7-reel', G7Reel, DURACION_G7_REEL],
  ['dosresto', DosResto, DURACION_DOSRESTO],
  ['dosresto-perfil', DosRestoPerfil, DURACION_DOSRESTO_PERFIL],
  ['dosresto-venta', DosRestoVenta, DURACION_DOSRESTO_VENTA],
  ['dosresto-reventa', DosRestoReventa, DURACION_DOSRESTO_REVENTA],
  ['dosresto-guia', DosRestoGuia, DURACION_DOSRESTO_GUIA],
  ['dosresto-guia-colo', DosRestoGuiaColo, DURACION_DOSRESTO_GUIA_COLO],
  ['helad3d', Helad3D, DURACION_HELAD3D],
  ['helad3d-ig', Helad3DIg, DURACION_HELAD3D],
  ['helad3d-colo', Helad3DColo, DURACION_HELAD3D_COLO],
  ['helad3d-colo-sin', Helad3DColoSin, DURACION_HELAD3D_COLO],
  ['acuario3d', Acuario3D, DURACION_ACUARIO3D],
  ['acuario3d-wa', Acuario3DWa, DURACION_ACUARIO3D_WA],
  ['acuario3d-sin', Acuario3DSin, DURACION_ACUARIO3D],
  ['farmacia3d', Farmacia3D, DURACION_FARMACIA3D],
  ['farmacia3d-sin', Farmacia3DSin, DURACION_FARMACIA3D],
  ['pizzeria3d', Pizzeria3D, DURACION_PIZZERIA3D],
  ['pizzeria3d-sin', Pizzeria3DSin, DURACION_PIZZERIA3D],
  ['barberia3d', Barberia3D, DURACION_BARBERIA3D],
  ['barberia3d-sin', Barberia3DSin, DURACION_BARBERIA3D],
  ['veterinaria3d', Veterinaria3D, DURACION_VETERINARIA3D],
  ['veterinaria3d-sin', Veterinaria3DSin, DURACION_VETERINARIA3D],
  ['pordentro', PorDentro, DURACION_PORDENTRO],
  ['pordentro-perfil', PorDentroPerfil, DURACION_PORDENTRO_PERFIL],
  ['electricista3d', Electricista3D, DURACION_ELECTRICISTA3D],
  ['bodegon', Bodegon, DURACION_BODEGON],
  ['parrilla3d', Parrilla3D, DURACION_PARRILLA3D],
  ['parrilla3d-sin', Parrilla3DSin, DURACION_PARRILLA3D],
  ['gimnasio3d', Gimnasio3D, DURACION_GIMNASIO3D],
  ['gimnasio3d-sin', Gimnasio3DSin, DURACION_GIMNASIO3D],
  ['cafeteria3d', Cafeteria3D, DURACION_CAFETERIA3D],
  ['cafeteria3d-sin', Cafeteria3DSin, DURACION_CAFETERIA3D],
  ['cinco', Cinco, DURACION_CINCO],
  ['hamburguesa3d', Hamburguesa3D, DURACION_HAMBURGUESA3D],
  ['hamburguesa3d-sin', Hamburguesa3DSin, DURACION_HAMBURGUESA3D],
  ['historia', Historia, DURACION_HISTORIA],
  ['tres', Tres, DURACION_TRES],
  ['peluqueria3d', Peluqueria3D, DURACION_PELUQUERIA3D],
  ['peluqueria3d-sin', Peluqueria3DSin, DURACION_PELUQUERIA3D],
  ['servicio3d', Servicio3D, DURACION_SERVICIO3D],
  ...CINCO_RUBROS,
];

// Los anuncios en versión reel (4/11/2026): en lugar de "Tocá el botón" terminan en "Comentá REVENDO" o "Comentá GUÍA"
// (hacer-reels.mjs y hacer-r2-reel.mjs). Pedro los sube como reels de prueba y ManyChat contesta cada comentario.
export const RootReels: React.FC = () => (
  <>
    {LISTA.map(([id, C, d]) => (
      <Composition key={id} id={id} component={C} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(d * FPS)} />
    ))}
    {/* el carrusel "Opciones" del feed de Instagram: un cuadro por placa, 3:4 */}
    <Composition id="feed-opciones" component={FeedOpciones} width={1080} height={1440} fps={FPS} durationInFrames={CUADROS_OPCIONES} />
    <Composition id="feed-resultados" component={FeedResultados} width={1080} height={1440} fps={FPS} durationInFrames={CUADROS_RESULTADOS} />
    {/* las portadas de los 4 reels del feed, 9:16 */}
    <Composition id="feed-portadas" component={FeedPortadas} width={1080} height={1920} fps={FPS} durationInFrames={CUADROS_PORTADAS} />
    {/* las portadas de las destacadas y la historia nueva de Preguntas */}
    <Composition id="feed-destacadas" component={FeedDestacadas} width={1080} height={1920} fps={FPS} durationInFrames={CUADROS_DESTACADAS} />
  </>
);
