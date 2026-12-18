// El reel del G3c para Instagram (6/11/2026), como el del G3b: igual al de TikTok (g3c-reel) salvo el segundo corte
// ("y vender tarjetas NFC"), que en lugar del pedido a la caja muestra las dos placas en la mano frente al galpón, con
// un zoom hacia ellas. Así no es el mismo video en las dos plataformas.
// Render: npx remotion render src/index-reels.ts g3c-reel-ig "../material/reels/G3c - Cuesta 1000 dólares (reel Instagram).mp4" --gl=angle
import {crearG3} from '../ganuncios/g3vars';
import type {Datos} from '../rev/comun';
import datos from '../../../public/g3c/juancarlos-reel/datos.json';

const g = crearG3(datos as Datos, 'g3c/juancarlos-reel/voz.wav', 'ancla', true, ['guia/img_4264.jpg', '53% 73%']);
export const G3cReelIg = g.Componente;
export const DURACION_G3C_REEL_IG = g.duracion;
