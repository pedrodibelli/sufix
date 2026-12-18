// G3c (4/11/2026): el G3 con el ancla de precio ("mi guía cuesta 1.000 dólares… no, mentira, vale 27"). Voz de Juan
// Carlos en Eleven v4, al 1,1 desde el 6/11/2026 como el G3b: MODELO=eleven_v4 TEMPO=1.1 node crudo-narrado.mjs g3c juancarlos,
// y después node hacer-reels.mjs g3c.
// Render: npx remotion render g3c "../material/guia/G3c - Cuesta 1000 dólares.mp4" --gl=angle
import {crearG3} from '../ganuncios/g3vars';
import type {Datos} from '../rev/comun';
import datos from '../../../public/g3c/juancarlos/datos.json';
import datosColo from '../../../public/g3c/colo/datos.json';

const g = crearG3(datos as Datos, 'g3c/juancarlos/voz.wav', 'ancla');
export const G3c = g.Componente;
export const DURACION_G3C = g.duracion;
// la voz clonada de Pedro (7/11/2026): MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs g3c colo
const colo = crearG3(datosColo as Datos, 'g3c/colo/voz.wav', 'ancla');
export const G3cColo = colo.Componente;
export const DURACION_G3C_COLO = colo.duracion;
