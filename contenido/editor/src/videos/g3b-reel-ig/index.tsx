// El reel del G3b para Instagram (6/11/2026). Pedro sube el mismo video a TikTok y a Instagram y en una de las dos no
// pega ("capaz las plataformas detectan algo entre sí"): este es igual al de TikTok (g3b-reel) salvo el segundo corte,
// que en lugar del pedido a la caja muestra las dos placas en la mano frente al galpón, nítidas, con un zoom hacia ellas
// (la toma de la campera se descartó: las placas estaban dadas vueltas y no se leían).
// Render: npx remotion render src/index-reels.ts g3b-reel-ig "../material/reels/G3b - En mi primer mes hice 700 (reel Instagram).mp4" --gl=angle
import {crearG3} from '../ganuncios/g3vars';
import type {Datos} from '../rev/comun';
import datos from '../../../public/g3b/juancarlos-reel/datos.json';

const g = crearG3(datos as Datos, 'g3b/juancarlos-reel/voz.wav', 'mes', true, ['guia/img_4264.jpg', '53% 73%']);
export const G3bReelIg = g.Componente;
export const DURACION_G3B_REEL_IG = g.duracion;
