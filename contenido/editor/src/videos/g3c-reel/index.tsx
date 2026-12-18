// HECHO POR hacer-reels.mjs: el G3C para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/g3c y se vuelve a correr "node hacer-reels.mjs g3c".
// G3c (4/11/2026): el G3 con el ancla de precio ("mi guía cuesta 1.000 dólares… no, mentira, vale 27"). Voz de Juan
// Carlos en Eleven v4, al 1,1 desde el 6/11/2026 como el G3b: MODELO=eleven_v4 TEMPO=1.1 node crudo-narrado.mjs g3c juancarlos,
// y después node hacer-reels.mjs g3c.
// Render: npx remotion render g3c "../material/guia/G3c - Cuesta 1000 dólares.mp4" --gl=angle
import {crearG3} from '../ganuncios/g3vars';
import type {Datos} from '../rev/comun';
import datos from '../../../public/g3c/juancarlos-reel/datos.json';

const g = crearG3(datos as Datos, 'g3c/juancarlos-reel/voz.wav', 'ancla', true);
export const G3cReel = g.Componente;
export const DURACION_G3C_REEL = g.duracion;
