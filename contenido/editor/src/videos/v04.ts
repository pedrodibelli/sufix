// #31B · "Me explotó el celular y me hice una web" (lanzamiento de coloznfc.com)
// Crudo: el video como lo unió Pedro, con su voz (49,3 s). Lo arma `node tapar-marcadores-04.mjs`:
//  - desenfoca la fila de marcadores del navegador en las tomas del monitor (se veían los íconos de los servicios);
//  - corta la frase "te llega en menos de una semana, estés donde estés" (33,87 a 38,33 del original): la web dice
//    3 a 5 días hábiles en el AMBA y más al interior, así que era una promesa que no se puede cumplir siempre;
//  - sale en 1440 × 2560 para que el zoom sobre el monitor no se vea blando.
// Cortes (ya sin esa frase): 5.37 (los mensajes), 11.47 (el teclado), 16.47 (la web), 28.03 (el paquete),
// 32.5 (el exhibidor en la mano) y 33.87 (la web otra vez). El monitor ocupa de 35 % a 71 % del alto y la
// cámara entra a 1,3 en esas tomas. Subtítulos (Pedro, 5/10/2026): más chicos y justo arriba del monitor
// (y 430); más arriba se pisan con las pestañas de TikTok. Solo en la primera toma van a 260, arriba del video
// que señala. El cartel "Envío gratis en los packs" lo hizo sacar; el del link va abajo, sobre la página.
import type {Plan} from '../coloz/tipos';

export const v04: Plan = {
  crudo: 'crudos/04.mp4',
  duracion: 44.87,
  subsY: 430,
  subsEscala: 0.8,
  subsAlturas: [{desde: 0, hasta: 5.367, y: 260}],
  doradas: ['Precio', 'explotó', 'envíos', 'provincias', 'boludo', 'dormir', 'web', 'resultado', 'pack', 'colores', 'link', 'programado', 'bloqueado', 'Mercado', 'Pago', 'gratis', 'piedad', 'bardo', 'perfecto'],
  camara: [
    {desde: 0, hasta: 2.76, zoom: [1, 1.05], foco: [40, 42]}, // señala el video de fabricación
    {desde: 2.76, hasta: 5.367, zoom: [1.05, 1.16], foco: [35, 40], efecto: 'golpe'}, // "explotó"
    {desde: 5.367, hasta: 5.667, zoom: [1.35, 1], efecto: 'entrada'}, // los mensajes
    {desde: 5.667, hasta: 10.48, zoom: [1, 1.1], foco: [50, 45]},
    {desde: 10.48, hasta: 11.467, zoom: [1.1, 1.2], foco: [50, 45], efecto: 'golpe'}, // "boludo"
    {desde: 11.467, hasta: 11.767, zoom: [1.35, 1], efecto: 'entrada'}, // el teclado
    {desde: 11.767, hasta: 14.24, zoom: [1, 1.06], foco: [50, 60]},
    {desde: 14.24, hasta: 16.467, zoom: [1.06, 1.16], foco: [50, 55], efecto: 'golpe'}, // "dejé de dormir"
    {desde: 16.467, hasta: 16.767, zoom: [1.6, 1.25], foco: [50, 53], efecto: 'entrada'}, // la web
    {desde: 16.767, hasta: 19.39, zoom: [1.25, 1.3], foco: [50, 53]},
    {desde: 19.39, hasta: 20.75, zoom: [1.3, 1.45], foco: [50, 53], efecto: 'golpe'}, // "este es el resultado"
    {desde: 20.75, hasta: 24.1, zoom: [1.45, 1.3], foco: [50, 53], efecto: 'golpe'}, // zoom out: packs y colores
    {desde: 24.1, hasta: 28.033, zoom: [1.3, 1.38], foco: [50, 53]},
    {desde: 28.033, hasta: 28.333, zoom: [1.35, 1], efecto: 'entrada'}, // el paquete
    {desde: 28.333, hasta: 31.38, zoom: [1, 1.08], foco: [50, 60]},
    {desde: 31.38, hasta: 32.5, zoom: [1.08, 1.16], foco: [50, 60], efecto: 'golpe'}, // "Mercado Pago"
    {desde: 32.5, hasta: 33.867, zoom: [1, 1.1], foco: [45, 55]}, // el exhibidor en la mano
    {desde: 33.867, hasta: 34.167, zoom: [1.6, 1.28], foco: [50, 53], efecto: 'entrada'}, // la web otra vez
    {desde: 34.167, hasta: 37.47, zoom: [1.28, 1.34], foco: [50, 53]},
    {desde: 37.47, hasta: 39.58, zoom: [1.34, 1.42], foco: [50, 53], efecto: 'golpe'}, // "piedad"
    {desde: 39.58, hasta: 41.36, zoom: [1.42, 1.3], foco: [50, 53], efecto: 'golpe'}, // "funciona perfecto": zoom out
    {desde: 41.36, hasta: 44.87, zoom: [1.3, 1.36], foco: [50, 53]},
  ],
  sonidos: [
    {en: 2.76, sfx: 'vine-boom', vol: 0.3}, // "me explotó el celular"
    {en: 5.3, sfx: 'whoosh', vol: 0.35},
    {en: 11.4, sfx: 'whip', vol: 0.45},
    {en: 16.4, sfx: 'zoom', vol: 0.35}, // woosh: entra con zoom a la web
    {en: 16.4, sfx: 'fahhh', vol: 0.4}, // justo en el corte a la web, después de "me programé una web" (Pedro)
    {en: 27.97, sfx: 'chasquido', vol: 0.7},
    {en: 31.38, sfx: 'cha-ching', vol: 0.35}, // "Mercado Pago"
    {en: 32.43, sfx: 'woosh-grave', vol: 0.45},
    {en: 33.8, sfx: 'whip', vol: 0.45},
    {en: 41.36, sfx: 'ding', vol: 0.4}, // aparece el link
  ],
  textos: [
    {desde: 41.36, hasta: 44.87, texto: '*coloznfc.com*', estilo: 'titulo', y: 1270},
  ],
};
