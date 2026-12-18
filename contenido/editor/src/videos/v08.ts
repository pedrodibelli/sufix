// #8 · El casero de Pedro con la voz de Valentino: "Consigue más reseñas en Google con un solo toque" (12/10/2026).
// Los cortes y la voz son suyos; acá van la cámara, los sonidos, los subtítulos y el cierre.
// Crudo: `node crudo-08.mjs` (corta los dos cuadros negros del final, deja la última foto 1,3 s más y desenfoca los
// nombres que se leen en las dos pantallas de celular).
// Lo que pidió: subtítulos donde no tapen lo que muestra, "ni muy arriba ni muy abajo" (van en la franja libre más
// cercana al centro de cada escena: `subsAlturas`), y en la foto quieta del final un zoom a la tarjeta de la
// izquierda, que pase a la de la derecha y vuelva (las tres últimas tomas de `camara`).
import type {Plan} from '../coloz/tipos';

export const v08: Plan = {
  crudo: 'crudos/08.mp4',
  duracion: 32.5,
  doradas: ['toque', 'complicaciones', 'NFC', 'directamente', 'fácil', 'oportunidades', 'confianza', 'negocios', 'escribime'],
  subsY: 1560,
  subsAlturas: [
    {desde: 0, hasta: 2.5, y: 510}, // arriba de las placas: abajo está el celu
    // 2.5 a 17.5: abajo (1560, el de siempre en este video). Las tomas del escritorio están llenas hasta arriba.
    {desde: 17.5, hasta: 23.2, y: 620}, // la mesa de madera: arriba de los exhibidores, sobre los almohadones
    {desde: 23.2, hasta: 27.03, y: 560}, // la pared, arriba del exhibidor (que entra desde arriba, en la mano)
    {desde: 27.03, hasta: 28.73, y: 500}, // arriba de las placas
    {desde: 28.73, hasta: 33, y: 560}, // la pared, arriba de las dos tarjetas
  ],
  camara: [
    // Tres fotos del producto, una atrás de la otra.
    {desde: 0, hasta: 0.2, zoom: [1.1, 1.06]},
    {desde: 0.2, hasta: 0.43, zoom: [1.14, 1.05], efecto: 'golpe'},
    {desde: 0.43, hasta: 0.8, zoom: [1.16, 1.05], efecto: 'golpe'},
    // Las placas en la pared y el celu.
    {desde: 0.8, hasta: 1.1, zoom: [1.2, 1.04], efecto: 'entrada'},
    {desde: 1.1, hasta: 2.5, zoom: [1.04, 1.1], foco: [60, 50]},
    // Los exhibidores y el celu, que queda a la derecha: el zoom lo trae hacia el medio (ahí van los botones de TikTok).
    {desde: 2.5, hasta: 2.9, zoom: [1, 1.1], foco: [100, 62], efecto: 'latigazo'},
    {desde: 2.9, hasta: 5.55, zoom: [1.1, 1.28], foco: [100, 62]},
    {desde: 5.55, hasta: 9.2, zoom: [1.28, 1.56], foco: [100, 62], efecto: 'golpe'}, // se abre la reseña
    {desde: 9.2, hasta: 9.73, zoom: [1.56, 1.64], foco: [100, 62], efecto: 'golpe'}, // "Thanks for your post"
    // El escritorio con todo el stock.
    {desde: 9.73, hasta: 10.03, zoom: [1.18, 1.04], efecto: 'entrada'},
    {desde: 10.03, hasta: 11.53, zoom: [1.04, 1.1]},
    {desde: 11.53, hasta: 13.37, zoom: [1, 1.1], foco: [40, 60], efecto: 'golpe'}, // el logo del reverso
    {desde: 13.37, hasta: 14.8, zoom: [1.04, 1.12], efecto: 'latigazo', lado: 'izq'},
    {desde: 14.8, hasta: 15.1, zoom: [1.2, 1.05], efecto: 'entrada'},
    {desde: 15.1, hasta: 17.5, zoom: [1.05, 1.13], foco: [40, 50]},
    // La mesa de madera.
    {desde: 17.5, hasta: 19.9, zoom: [1.14, 1.02], efecto: 'entrada'},
    {desde: 19.9, hasta: 23.2, zoom: [1, 1.16], foco: [55, 74]}, // una foto quieta: zoom lento a los productos
    // El escritorio blanco.
    {desde: 23.2, hasta: 23.5, zoom: [1, 1.05], efecto: 'latigazo'},
    {desde: 23.5, hasta: 27.03, zoom: [1.05, 1.13], foco: [50, 62]},
    {desde: 27.03, hasta: 27.33, zoom: [1.16, 1.03], efecto: 'entrada'},
    {desde: 27.33, hasta: 28.73, zoom: [1.03, 1.08], foco: [55, 60]},
    // La foto del final (pedido de Pedro): zoom a la tarjeta de la izquierda, pasa a la de la derecha y vuelve.
    {desde: 28.73, hasta: 29.8, zoom: [1, 1.55], foco: [36, 58]},
    {desde: 29.8, hasta: 31.05, zoom: [1.55, 1.55], foco: [36, 58], focoHasta: [78, 58]},
    {desde: 31.05, hasta: 32.6, zoom: [1.55, 1], foco: [78, 58]},
  ],
  sonidos: [
    {en: 0.2, sfx: 'shutter-modern', vol: 0.35},
    {en: 0.43, sfx: 'chasquido', vol: 0.4},
    {en: 0.8, sfx: 'whoosh', vol: 0.45},
    {en: 2.5, sfx: 'whip', vol: 0.4},
    {en: 4.4, sfx: 'mouse-click', vol: 0.55}, // el celu lee el exhibidor
    {en: 5.55, sfx: 'zoom', vol: 0.32}, // se abre la reseña
    {en: 9.2, sfx: 'ding', vol: 0.45}, // reseña enviada
    {en: 9.73, sfx: 'whoosh', vol: 0.45},
    {en: 11.53, sfx: 'chasquido', vol: 0.4},
    {en: 13.37, sfx: 'whip', vol: 0.4},
    {en: 14.8, sfx: 'woosh-grave', vol: 0.35},
    {en: 17.2, sfx: 'mouse-click', vol: 0.5}, // toca las estrellas
    {en: 17.5, sfx: 'whoosh', vol: 0.45},
    {en: 19.9, sfx: 'obturador', vol: 0.38}, // la foto
    {en: 19.9, sfx: 'transicion', vol: 0.3},
    {en: 23.2, sfx: 'whip', vol: 0.4},
    {en: 27.03, sfx: 'chasquido', vol: 0.4},
    {en: 28.73, sfx: 'zoom', vol: 0.35}, // arranca el zoom del final
  ],
  // "Ideal para restaurantes, tiendas, hoteles, salones, clínicas, consultorios y todo tipo de negocios."
  iconos: [
    {en: 18.76, hasta: 19.78, emoji: '🍽️', y: 440},
    {en: 19.83, hasta: 20.5, emoji: '🛍️', y: 440},
    {en: 20.55, hasta: 21.3, emoji: '🏨', y: 440},
    {en: 21.34, hasta: 21.74, emoji: '💇', y: 440},
    {en: 21.76, hasta: 22.34, emoji: '🏥', y: 440},
    {en: 22.36, hasta: 23.2, emoji: '🩺', y: 440},
    {en: 23.54, hasta: 24.7, emoji: '🏪', y: 390},
  ],
  destellos: [{en: 19.9, color: 'blanco'}],
  textos: [{desde: 31.1, hasta: 32.5, texto: 'Pedila en *coloznfc.com*', estilo: 'cierre', y: 330}],
};
