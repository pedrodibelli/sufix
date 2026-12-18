// #2 · Reel para el feed de Instagram: la placa adhesiva funcionando, con cronómetro. Sin voz.
// Crudo: una sola toma (IMG_9580) + 2 s del último cuadro para el cierre. El celu lee la placa en 2.93
// (aparece el aviso de NFC) y se toca "Publicar" en 8.57: el cronómetro marca ese tiempo real, 5,64 s.
import type {Plan} from '../coloz/tipos';

export const v02: Plan = {
  crudo: 'crudos/02.mp4',
  duracion: 14.5,
  volumenVoz: 0, // solo ruido de ambiente
  doradas: [],
  // Foco arriba: el zoom baja las placas y deja libre el lugar del cronómetro.
  camara: [
    {desde: 0, hasta: 8.57, zoom: [1, 1.08], foco: [35, 0]},
    {desde: 8.57, hasta: 11.3, zoom: [1.08, 1.12], foco: [35, 0], efecto: 'golpe'}, // se frena el cronómetro
    {desde: 11.3, hasta: 14.5, zoom: [1.12, 1.06], foco: [35, 0]}, // se va el celu: quedan las dos placas
  ],
  sonidos: [
    {en: 2.93, sfx: 'mouse-click', vol: 0.6}, // el celu lee la placa
    {en: 8.57, sfx: 'ding', vol: 0.45}, // reseña enviada
    {en: 11.25, sfx: 'zoom', vol: 0.35}, // woosh del zoom out
  ],
  textos: [
    {desde: 0, hasta: 2.4, texto: '¿Cuánto tarda un cliente en dejarte una *reseña en Google*?', estilo: 'titulo'},
    {desde: 11.5, hasta: 14.5, texto: 'Tus clientes te dejan la reseña *antes de irse*', estilo: 'cierre', y: 1180},
  ],
  cronometro: {
    aparece: 2.4,
    desde: 2.93,
    hasta: 8.57,
    titulo: 'De la placa a la reseña',
    pasos: [
      {desde: 2.93, texto: 'Acerca el celular'},
      {desde: 4.35, texto: 'Se abre la reseña'},
      {desde: 6.9, texto: 'Elige las estrellas'},
    ],
    fin: 'Reseña enviada',
  },
};
