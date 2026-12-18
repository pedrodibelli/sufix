// #46 · Reel para el feed de Instagram: la placa negra con NFC y QR en American Cotton (Javier dio el OK). Reemplaza al
// reel viejo de la placa (#2, sin QR). Con la voz de Pedro (cinco notas de WhatsApp del 20/10/2026), sin subtítulos
// palabra por palabra: los textos de arriba dicen lo mismo que la voz, para el que lo mira sin sonido.
// Voz: `node crudo-46-voz.mjs` · crudo: `node crudo-46.mjs` (las tomas del 15/10/2026 con la voz adentro).
// Tres videos enteros, y los únicos cortes son de uno al otro (Pedro, 20/10/2026: "quiero ver cómo la pongo sin cortes
// bruscos; los únicos cortes son los cambios de video"). Lo que no aporta va en cámara rápida, sin cortar:
// · 0 a 5 (v2 del anuncio, Pedro, 20/10/2026: "empieza mal, tiene un mal gancho"; antes la toma de pegarla en la pared):
//   la foto de las 15 en la mano, de día (hasta 2,1, "Así funcionan las tarjetas NFC") y el paneo por las placas, que
//   termina en la de Google en "Google". "Así funcionan las tarjetas NFC para que tus clientes te dejen la reseña en Google."
// · 5 a 8,7 el toque NFC: el aviso (6), lo toca (6,9), la carga (rápido) y la reseña abierta (7,6). "Tu cliente acerca
//   el celu y listo, se abre directo la reseña."
// · 8,7 a 15,07 el escaneo del QR: toca el link (10,3), la carga (rápido) y la reseña abierta (10,9). "Y si escanea el
//   QR, pasa exactamente lo mismo. Conseguí la tuya en coloznfc.com." (antes del cierre decía "Funciona con cualquier
//   celular": Pedro lo cambió el 20/10/2026)
// Dentro de cada video el foco no salta: si saltara, la imagen se correría sin corte.
import type {Plan} from '../coloz/tipos';

export const v46: Plan = {
  crudo: 'crudos/46.mp4',
  duracion: 15.067,
  volumenVoz: 1,
  doradas: [],
  camara: [
    {desde: 0, hasta: 2.1, zoom: [1.0, 1.1], foco: [55, 64]}, // las 15 en la mano: zoom lento
    {desde: 2.1, hasta: 2.4, zoom: [1, 1.04], foco: [50, 62], efecto: 'latigazo'},
    {desde: 2.4, hasta: 5, zoom: [1.04, 1.1], foco: [50, 62]}, // el paneo, hasta la de Google
    {desde: 5, hasta: 5.3, zoom: [1.2, 1.05], foco: [48, 68], efecto: 'entrada'},
    {desde: 5.3, hasta: 7.6, zoom: [1.05, 1.12], foco: [48, 68]},
    {desde: 7.6, hasta: 8.7, zoom: [1.12, 1.2], foco: [48, 68], efecto: 'golpe'}, // se abre la reseña
    {desde: 8.7, hasta: 9, zoom: [1.2, 1.05], foco: [94, 65], efecto: 'entrada'},
    {desde: 9, hasta: 10.9, zoom: [1.05, 1.1], foco: [94, 65]},
    {desde: 10.9, hasta: 11.67, zoom: [1.1, 1.16], foco: [94, 65], efecto: 'golpe'}, // se abre la reseña
    {desde: 11.67, hasta: 15.067, zoom: [1.16, 1.1], foco: [94, 65]},
  ],
  // Más bajos que sin voz: no la tapan.
  sonidos: [
    {en: 2.1, sfx: 'whip', vol: 0.3},
    {en: 5, sfx: 'chasquido', vol: 0.35},
    {en: 6, sfx: 'mouse-click', vol: 0.45}, // el celu lee el chip
    {en: 7.6, sfx: 'ding', vol: 0.35},
    {en: 8.7, sfx: 'zoom', vol: 0.28},
    {en: 10.3, sfx: 'mouse-click', vol: 0.45}, // toca el link del QR
    {en: 10.9, sfx: 'ding', vol: 0.35},
  ],
  // Todos arriba, sobre la pared: abajo están las manos, la placa y el celu. Sin dos puntos (Pedro, 16/10/2026).
  // El primero entra antes del cuadro 0, así ya se ve al pasar el video. Cada uno cambia cuando la voz lo dice.
  textos: [
    {desde: -0.3, hasta: 5, texto: 'Placa de reseñas de Google *con NFC y QR*', estilo: 'titulo', y: 330},
    {desde: 5, hasta: 6.88, texto: 'Tu cliente *acerca el celular*', estilo: 'titulo', y: 330},
    {desde: 6.88, hasta: 8.7, texto: 'y se abre directo *la reseña*', estilo: 'titulo', y: 330},
    {desde: 8.7, hasta: 11.67, texto: 'Si escanea el *QR*, pasa lo mismo', estilo: 'titulo', y: 330},
    {desde: 11.67, hasta: 15.067, texto: 'Conseguí la tuya en *coloznfc.com*', estilo: 'cierre', y: 330},
  ],
};
