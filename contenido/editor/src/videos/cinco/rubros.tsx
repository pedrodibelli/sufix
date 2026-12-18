// "¿A cuál entrarías?" en cada rubro del kit (8/11/2026, Pedro: "adaptar ese formato… para tener más cantidad"), con el
// molde (./molde.tsx). La voz de cada uno: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs cinco-<id> colo
// (el guion en src/videos/cinco-<id>/guion.json). Composiciones "cinco-<id>" en src/index-reels.ts.
import type React from 'react';
import acuario from '../../../public/cinco-acuario/colo/datos.json';
import barberia from '../../../public/cinco-barberia/colo/datos.json';
import cafeteria from '../../../public/cinco-cafeteria/colo/datos.json';
import farmacia from '../../../public/cinco-farmacia/colo/datos.json';
import gimnasio from '../../../public/cinco-gimnasio/colo/datos.json';
import hamburguesa from '../../../public/cinco-hamburguesa/colo/datos.json';
import parrilla from '../../../public/cinco-parrilla/colo/datos.json';
import peluqueria from '../../../public/cinco-peluqueria/colo/datos.json';
import veterinaria from '../../../public/cinco-veterinaria/colo/datos.json';
import {ACUARIOS} from '../acuario3d';
import {BARBERIAS} from '../barberia3d';
import {CAFETERIAS} from '../cafeteria3d';
import {FARMACIAS} from '../farmacia3d';
import {GIMNASIOS} from '../gimnasio3d';
import {HAMBURGUESERIAS} from '../hamburguesa3d';
import {PARRILLAS} from '../parrilla3d';
import {PELUQUERIAS} from '../peluqueria3d';
import {VETERINARIAS} from '../veterinaria3d';
import type {Rubro} from '../kit3d/motor';
import {crearCinco} from './molde';

// id, datos de la voz, el rubro y la reseña de la mamá
const RUBROS: [string, unknown, Rubro, string][] = [
  ['barberia', barberia, BARBERIAS, '“¡El mejor corte del mundo, hijo!”'],
  ['cafeteria', cafeteria, CAFETERIAS, '“¡El mejor café del mundo, hijo!”'],
  ['gimnasio', gimnasio, GIMNASIOS, '“¡El mejor gimnasio del mundo, hijo!”'],
  ['hamburguesa', hamburguesa, HAMBURGUESERIAS, '“¡La mejor burger del mundo, hijo!”'],
  ['parrilla', parrilla, PARRILLAS, '“¡El mejor asado del mundo, hijo!”'],
  ['peluqueria', peluqueria, PELUQUERIAS, '“¡El mejor color del mundo, hija!”'],
  ['veterinaria', veterinaria, VETERINARIAS, '“¡La mejor veterinaria del mundo, hijo!”'],
  ['farmacia', farmacia, FARMACIAS, '“¡La mejor farmacia del mundo, hijo!”'],
  ['acuario', acuario, ACUARIOS, '“¡El mejor acuario del mundo, hijo!”'],
];

export const CINCO_RUBROS: [string, React.FC, number][] = RUBROS.map(([id, datos, rubro, mama]) => {
  const c = crearCinco(datos, `cinco-${id}/colo/voz.wav`, rubro, {mama});
  return [`cinco-${id}`, c.Video, c.duracion];
});
