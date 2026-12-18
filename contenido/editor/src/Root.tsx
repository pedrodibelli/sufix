import React from 'react';
import {Composition} from 'remotion';
import {VideoColoz} from './coloz/VideoColoz';
import type {Plan} from './coloz/tipos';
import type {Palabra} from './coloz/Subtitulos';
import {v01} from './videos/v01';
import {v02} from './videos/v02';
import {v03} from './videos/v03';
import {v04} from './videos/v04';
import {v05} from './videos/v05';
import {v06} from './videos/v06';
import {DURACION_07, V07} from './videos/v07';
import {v08} from './videos/v08';
import {v46} from './videos/v46';
import {DURACION_09, V09} from './videos/v09';
import {DURACION_10, V10} from './videos/v10';
import {DURACION_11, V11} from './videos/v11';
import {DURACION_12, V12} from './videos/v12';
import {DURACION_13, V13} from './videos/v13';
import {DURACION_14, V14} from './videos/v14';
import {DURACION_15, V15} from './videos/v15';
import {DURACION_16, V16} from './videos/v16';
import {DURACION_42, V42} from './videos/v42';
import {DURACION_43, V43} from './videos/v43';
import {DURACION_45, V45} from './videos/v45';
import {DURACION_47, V47} from './videos/v47';
import {DURACION_47_PERFIL, V47Perfil} from './videos/v47/perfil';
import {DURACION_48, V48} from './videos/v48';
import {DURACION_49, V49} from './videos/v49';
import {DURACION_50, V50} from './videos/v50';
import {DURACION_51, V51} from './videos/v51';
import {DURACION_52, V52} from './videos/v52';
import {DURACION_53, V53} from './videos/v53';
import {DURACION_54, V54} from './videos/v54';
import {DURACION_55, V55} from './videos/v55';
import {DURACION_56, V56} from './videos/v56';
import {DURACION_57, V57} from './videos/v57';
import {DURACION_58, V58} from './videos/v58';
import {DURACION_59, V59} from './videos/v59';
import {DURACION_60, V60} from './videos/v60';
import {DURACION_61, V61} from './videos/v61';
import {DURACION_62, V62} from './videos/v62';
import {DURACION_63, V63} from './videos/v63';
import {DURACION_64, V64} from './videos/v64';
import {DURACION_65, V65} from './videos/v65';
import {DURACION_66, V66} from './videos/v66';
import {DURACION_67, V67} from './videos/v67';
import {DURACION_68, V68} from './videos/v68';
import {DURACION_69, V69} from './videos/v69';
import {DURACION_R2, R2} from './videos/r2';
import {DURACION_R2_MARIO, R2Mario} from './videos/r2-mario';
import {DURACION_R2_ANTONIO, R2Antonio} from './videos/r2-antonio';
import {DURACION_R2_ANTONIO_REEL, R2AntonioReel} from './videos/r2-antonio-reel';
import {DURACION_R2_COLO, R2Colo} from './videos/r2-colo';
import {DURACION_R1, R1} from './videos/r1';
import {DURACION_R4, R4} from './videos/r4';
import {DURACION_R3, R3} from './videos/r3';
import {DURACION_R5, R5} from './videos/r5';
import {DURACION_G1, G1} from './videos/g1';
import {DURACION_G2, DURACION_G2_COLO, G2, G2Colo} from './videos/g2';
import {DURACION_G3, DURACION_G3_COLO, G3, G3Colo} from './videos/g3';
import {DURACION_G4, DURACION_G4_COLO, G4, G4Colo} from './videos/g4';
import {DURACION_G3B, DURACION_G3B_COLO, G3b, G3bColo} from './videos/g3b';
import {DURACION_G3C, DURACION_G3C_COLO, G3c, G3cColo} from './videos/g3c';
import {DURACION_G5, G5} from './videos/g5';
import {DURACION_G6, G6} from './videos/g6';
import {DURACION_G7, DURACION_G7_200, G7, G7Doscientos} from './videos/g7';
import {DURACION_G8, G8} from './videos/g8';
import {Guia, PANTALLAS_GUIA} from './videos/guia';
import {Carrusel, PLACAS_CARRUSEL} from './videos/carrusel';
import {AnunciosFoto, ANUNCIOS_FOTO, BusquedaAlta} from './videos/anuncios-foto';
import {AnunciosVerticales, ANUNCIOS_VERTICALES, ComentarioFeed, SinConVertical} from './videos/anuncios-foto/verticales';
import subs01 from '../public/subs/01.json';
import subs04 from '../public/subs/04.json';
import subs05 from '../public/subs/05.json';
import subs08 from '../public/subs/08.json';

const FPS = 30;

// Un renglón por video: [nombre, plan, subtítulos].
const VIDEOS: [string, Plan, Palabra[]][] = [
  ['v01', v01, subs01],
  ['v02', v02, []], // sin voz: sin subtítulos
  ['v03', v03, []], // todavía sin la voz
  ['v04', v04, subs04],
  ['v05', v05, subs05],
  ['v06', v06, []], // todavía sin la voz en off
  ['v08', v08, subs08], // el #07 va aparte, más abajo
  ['v46', v46, []], // reel de Instagram sin voz: sin subtítulos
];

// Para elegir (8/10/2026): el gancho del #05 con dos tipografías, en tres combinaciones. Borrar cuando Pedro elija.
const ganchoCon = (par: NonNullable<Plan['gancho']>['par'], tams: number[]): [string, Plan, Palabra[]] => [
  `gancho-${par}`,
  {
    ...v05,
    gancho: {
      ...v05.gancho!,
      par,
      renglones: v05.gancho!.renglones.map((r, k) => ({...r, chico: k === 0, tam: tams[k]})),
    },
  },
  subs05,
];
VIDEOS.push(ganchoCon('bloque', [104, 168, 246]));

export const Root: React.FC = () => (
  <>
    {VIDEOS.map(([id, plan, palabras]) => (
      <Composition
        key={id}
        id={id}
        component={VideoColoz}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={Math.round(plan.duracion * FPS)}
        defaultProps={{plan, palabras}}
      />
    ))}
    {/* El #07 es animación más tomas sueltas: tiene su propio componente (src/videos/v07), que lee solo sus subtítulos. */}
    <Composition id="v07" component={V07} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_07 * FPS)} />
    {/* Desde el #09, los animados para la voz de Valentino (13/10/2026): cada uno en su carpeta, con las piezas de src/coloz/escena. */}
    <Composition id="v09" component={V09} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_09 * FPS)} />
    <Composition id="v10" component={V10} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_10 * FPS)} />
    <Composition id="v11" component={V11} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_11 * FPS)} />
    <Composition id="v12" component={V12} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_12 * FPS)} />
    <Composition id="v13" component={V13} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_13 * FPS)} />
    <Composition id="v14" component={V14} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_14 * FPS)} />
    <Composition id="v15" component={V15} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_15 * FPS)} />
    <Composition id="v16" component={V16} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_16 * FPS)} />
    <Composition id="v42" component={V42} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_42 * FPS)} />
    <Composition id="v43" component={V43} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_43 * FPS)} />
    <Composition id="v45" component={V45} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_45 * FPS)} />
    <Composition id="v47" component={V47} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_47 * FPS)} />
    <Composition id="v47-perfil" component={V47Perfil} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_47_PERFIL * FPS)} />
    <Composition id="v48" component={V48} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_48 * FPS)} />
    <Composition id="v49" component={V49} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_49 * FPS)} />
    <Composition id="v50" component={V50} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_50 * FPS)} />
    <Composition id="v51" component={V51} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_51 * FPS)} />
    <Composition id="v52" component={V52} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_52 * FPS)} />
    <Composition id="v53" component={V53} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_53 * FPS)} />
    <Composition id="v54" component={V54} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_54 * FPS)} />
    <Composition id="v55" component={V55} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_55 * FPS)} />
    <Composition id="v56" component={V56} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_56 * FPS)} />
    <Composition id="v57" component={V57} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_57 * FPS)} />
    <Composition id="v58" component={V58} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_58 * FPS)} />
    <Composition id="v59" component={V59} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_59 * FPS)} />
    <Composition id="v60" component={V60} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_60 * FPS)} />
    <Composition id="v61" component={V61} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_61 * FPS)} />
    <Composition id="v62" component={V62} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_62 * FPS)} />
    <Composition id="v63" component={V63} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_63 * FPS)} />
    <Composition id="v64" component={V64} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_64 * FPS)} />
    <Composition id="v65" component={V65} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_65 * FPS)} />
    <Composition id="v66" component={V66} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_66 * FPS)} />
    <Composition id="v67" component={V67} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_67 * FPS)} />
    <Composition id="v68" component={V68} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_68 * FPS)} />
    <Composition id="v69" component={V69} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_69 * FPS)} />
    {/* Anuncios para revendedores (3/11/2026): R2 "Tu ciudad", la ciudad 3D. */}
    <Composition id="r2" component={R2} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R2 * FPS)} />
    {/* el mismo R2 con voces de ElevenLabs (3/11/2026), hechos con hacer-r2-voz.py */}
    <Composition id="r2-mario" component={R2Mario} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R2_MARIO * FPS)} />
    <Composition id="r2-antonio" component={R2Antonio} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R2_ANTONIO * FPS)} />
    {/* el de Antonio para el reel de Instagram (4/11/2026): termina en "Comentá REVENDO" (hacer-r2-reel.mjs) */}
    <Composition id="r2-antonio-reel" component={R2AntonioReel} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R2_ANTONIO_REEL * FPS)} />
    {/* con la voz clonada de Pedro, leída como narración entera (crudo-r2-narrado.mjs) */}
    {/* R1 "Así te llega" (3/11/2026), con la voz de Antonio leída de corrido */}
    <Composition id="r1" component={R1} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R1 * FPS)} />
    {/* R3 "Antes de revender, mirá esto" (3/11/2026), todo animado, con la voz de Antonio */}
    <Composition id="r3" component={R3} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R3 * FPS)} />
    {/* R5 "La cuenta" (4/11/2026): la plata que se gana revendiendo, voz de Juan Carlos en Eleven v4 */}
    <Composition id="r5" component={R5} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R5 * FPS)} />
    {/* R4 "Lo vi en TikTok" (3/11/2026), la historia de Pedro con la voz de Antonio */}
    <Composition id="r4" component={R4} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R4 * FPS)} />
    {/* Anuncios de la guía para otros países (4/11/2026), con la voz de Juan Carlos (Eleven v4) leída de corrido */}
    <Composition id="g1" component={G1} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G1 * FPS)} />
    <Composition id="g2" component={G2} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G2 * FPS)} />
    <Composition id="g3" component={G3} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G3 * FPS)} />
    <Composition id="g4" component={G4} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G4 * FPS)} />
    <Composition id="g3b" component={G3b} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G3B * FPS)} />
    <Composition id="g3c" component={G3c} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G3C * FPS)} />
    <Composition id="g2-colo" component={G2Colo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G2_COLO * FPS)} />
    <Composition id="g3-colo" component={G3Colo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G3_COLO * FPS)} />
    <Composition id="g3b-colo" component={G3bColo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G3B_COLO * FPS)} />
    <Composition id="g3c-colo" component={G3cColo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G3C_COLO * FPS)} />
    <Composition id="g5" component={G5} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G5 * FPS)} />
    <Composition id="g6" component={G6} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G6 * FPS)} />
    <Composition id="g7" component={G7} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G7 * FPS)} />
    <Composition id="g7-200" component={G7Doscientos} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G7_200 * FPS)} />
    <Composition id="g8" component={G8} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G8 * FPS)} />
    <Composition id="g4-colo" component={G4Colo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_G4_COLO * FPS)} />
    <Composition id="r2-colo" component={R2Colo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURACION_R2_COLO * FPS)} />
    <Composition id="guia" component={Guia} width={1080} height={1920} fps={FPS} durationInFrames={PANTALLAS_GUIA.length} />
    <Composition id="carrusel" component={Carrusel} width={1080} height={1080} fps={FPS} durationInFrames={PLACAS_CARRUSEL.length} />
    <Composition id="anuncios-foto" component={AnunciosFoto} width={1080} height={1350} fps={FPS} durationInFrames={ANUNCIOS_FOTO.length} />
    <Composition id="anuncios-verticales" component={AnunciosVerticales} width={1080} height={1920} fps={FPS} durationInFrames={ANUNCIOS_VERTICALES.length} />
    <Composition id="comentario-feed" component={ComentarioFeed} width={1080} height={1350} fps={FPS} durationInFrames={1} />
    <Composition id="sin-con-vertical" component={SinConVertical} width={1080} height={1920} fps={FPS} durationInFrames={1} />
    <Composition id="google-vertical" component={BusquedaAlta} width={1080} height={1920} fps={FPS} durationInFrames={1} />
  </>
);
