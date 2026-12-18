// HECHO POR hacer-reels.mjs: el G3B para reel ("Comentá ..." en lugar del botón). No editar a mano: se cambia
// src/videos/g3b y se vuelve a correr "node hacer-reels.mjs g3b".
// G3b (4/11/2026): el G3 con el gancho del primer mes ("en mi primer mes vendiendo tarjetas NFC hice más de 700
// dólares") y el precio al final. Voz de Juan Carlos en Eleven v4, al 1,1 desde el 6/11/2026 (Pedro: "que la voz sea
// ligeramente más veloz"): MODELO=eleven_v4 TEMPO=1.1 node crudo-narrado.mjs g3b juancarlos, y después node hacer-reels.mjs g3b.
// Render: npx remotion render g3b "../material/guia/G3b - En mi primer mes hice 700.mp4" --gl=angle
import {crearG3} from '../ganuncios/g3vars';
import type {Datos} from '../rev/comun';
import datos from '../../../public/g3b/juancarlos-reel/datos.json';

const g = crearG3(datos as Datos, 'g3b/juancarlos-reel/voz.wav', 'mes', true);
export const G3bReel = g.Componente;
export const DURACION_G3B_REEL = g.duracion;
