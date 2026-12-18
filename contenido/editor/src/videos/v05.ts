// "Un día conmigo saliendo a vender tarjetas NFC" (idea y armado de Pedro, 6/10/2026)
// Fotos y tomas de toda la semana, juntadas como un solo día, con su voz encima. Nada inventado: los cinco
// locales, las dos ventas en la calle y el pedido por internet son reales.
// Crudo: `node crudo-05.mjs` (ahí está qué se desenfoca y por qué, y cómo se mejoró la voz). Dura 44,2 s y la
// última toma queda quieta 1,4 s más, para el cierre.
// Cortes, en cuadros de 30 fps: 77 auto · 113 papelera · 178 bodegón · 268 la hija · 358 mostrador · 413 servilletero
// · 475 la plata · 547 ferretería · 651 accesorios · 747 textil · 812 el pack en el escritorio · 887 en la mano
// · 959 sesión de fotos · 1041 llega el pedido · 1108 el escritorio · 1165 el paquete · 1208 el auto · 1266 el Correo
// · 1326 el cierre.
// Lo nuevo de este video:
//  - `gancho`: el título del arranque cae renglón por renglón con la voz (pedido de Pedro: "un texto que acompaña
//    lo que digo"). **Dura solo la primera foto** (Pedro, 6/10/2026): se va con el corte y ahí arrancan los
//    subtítulos, abajo, con "por la zona" (`subsDesde`).
//  - `marcador`: una casilla por local, como una tanda de penales. Cruz roja, tilde verde o raya gris; cada
//    resultado cae grande en el medio y vuela a su casilla. La sexta, separada, es el pedido por internet.
//  - Un rechazo deja la toma en gris hasta el corte (`grises`); una venta, un pulso verde y la caja registradora.
//  - Casi todo son fotos: cada una lleva un zoom lento para que siempre haya movimiento. Los cortes alternan
//    entrada, latigazo (con el whip) y golpe (con el chasquido): ningún sonido se repite en dos cortes seguidos.
//  - Subtítulos arriba (y 610) cuando el producto ocupa la parte de abajo: el servilletero y desde el pack en adelante.
//  - De arriba para abajo (Pedro, 7/10/2026: lo subió y lo borró porque el marcador, a 215, quedaba debajo de las
//    pestañas de TikTok): marcador a 430, subtítulos de arriba a 610 y, en esas tomas, el resultado grande a 810.
//  - En la tienda de accesorios la cámara no baja de 1,08 con el foco a la derecha: así la señora que pasa por
//    la izquierda queda fuera de cuadro (además tiene la cara desenfocada en el crudo).
//  - Tiempos de los subtítulos (Pedro, 7/10/2026: "del segundo 28 hasta la preparamos, desfasados"): Whisper había
//    puesto las palabras hasta 1,2 s antes de lo que suenan, y como la voz mejorada casi no tiene silencios,
//    `alinear.mjs` no lo podía corregir. Se midieron de nuevo con DTW (ver editor/CLAUDE.md) desde "textil" hasta el
//    final y en "un bodegón, con un señor", y se movieron los efectos atados a esas palabras: la venta de la textil
//    (27,76), "configurado" (31,14), el flash de "fotos" (33,85) y la compra por internet (35,95).
import type {Plan} from '../coloz/tipos';

const c = (cuadro: number) => cuadro / 30;

export const v05: Plan = {
  crudo: 'crudos/05.mp4',
  duracion: 45.6,
  subsDesde: c(77) - 0.02, // el primer corte ("por" empieza un poco antes: aparece con la foto nueva)
  subsAlturas: [
    {desde: c(413), hasta: c(475), y: 610},
    {desde: c(812), hasta: 46, y: 610},
  ],
  doradas: ['rechazaron', 'bodegón', 'copado', 'encantó', 'servilleteros', 'pack', 'tampoco', 'dueño', 'textil', 'vendimos', 'configurado', 'fotos', 'compra', 'correo', 'antes'],
  gancho: {
    hasta: c(77),
    renglones: [
      {en: 0, texto: 'Un día conmigo', tam: 98},
      {en: 0.84, texto: 'saliendo a vender', tam: 84},
      {en: 1.74, texto: 'tarjetas NFC', tam: 126, dorado: true},
    ],
  },
  marcador: {
    desde: c(113),
    rotulos: [
      {desde: c(113), texto: 'Local 1'},
      {desde: c(178), texto: 'Local 2'},
      {desde: c(547), texto: 'Local 3'},
      {desde: c(651), texto: 'Local 4'},
      {desde: c(747), texto: 'Local 5'},
      {desde: c(959), texto: 'En casa'},
      {desde: c(1041), texto: 'Online'},
      {desde: c(1266), texto: '*3 ventas*'},
    ],
    casillas: [
      {activa: c(113), en: 4.58, resultado: 'no'}, // "me rechazaron de una"
      {activa: c(178), en: 17.04, resultado: 'si'}, // "se llevó un pack inicial"
      {activa: c(547), en: 20.39, resultado: 'no'}, // "tampoco tuvimos éxito"
      {activa: c(651), en: 23.05, resultado: 'nada'}, // "no estaba el dueño"
      {activa: c(747), en: 27.76, resultado: 'si', y: 810}, // "le vendimos un pack inicial"
      {activa: c(1041), en: 35.95, resultado: 'si', extra: true, y: 810}, // "me llegó una compra por internet"
    ],
  },
  grises: [
    {desde: 4.62, hasta: c(178)},
    {desde: 20.43, hasta: c(651)},
  ],
  destellos: [
    {en: 4.58, color: 'rojo'},
    {en: 17.04, color: 'verde'},
    {en: 20.39, color: 'rojo'},
    {en: 27.76, color: 'verde'},
    {en: 33.85, color: 'blanco'}, // "sesión de fotos": el flash
    {en: 35.95, color: 'verde'},
  ],
  camara: [
    {desde: 0, hasta: c(77), zoom: [1, 1.09], foco: [38, 56]}, // la tarjeta en la mano, la web atrás
    {desde: c(77), hasta: c(86), zoom: [1.32, 1.02], foco: [58, 48], efecto: 'entrada'}, // el auto
    {desde: c(86), hasta: c(113), zoom: [1.02, 1.07], foco: [58, 48]},
    {desde: c(113), hasta: c(122), zoom: [1.22, 1], foco: [48, 42], efecto: 'latigazo'}, // la papelera
    {desde: c(122), hasta: 4.58, zoom: [1, 1.03], foco: [48, 42]},
    {desde: 4.58, hasta: c(178), zoom: [1.03, 1.15], foco: [48, 42], efecto: 'golpe'}, // "me rechazaron"
    {desde: c(178), hasta: c(190), zoom: [1.14, 1], foco: [50, 45], efecto: 'golpe'}, // el bodegón
    {desde: c(190), hasta: c(268), zoom: [1, 1.09], foco: [50, 45]},
    {desde: c(268), hasta: c(277), zoom: [1.3, 1], foco: [48, 52], efecto: 'entrada'}, // la hija lo prueba
    {desde: c(277), hasta: 10.98, zoom: [1, 1.07], foco: [48, 52]},
    {desde: 10.98, hasta: c(358), zoom: [1.07, 1.17], foco: [48, 52], efecto: 'golpe'}, // "les encantó"
    {desde: c(358), hasta: c(367), zoom: [1.22, 1], foco: [54, 62], efecto: 'latigazo', lado: 'izq'}, // el mostrador
    {desde: c(367), hasta: c(413), zoom: [1, 1.1], foco: [54, 62]},
    {desde: c(413), hasta: c(422), zoom: [1.5, 1.12], foco: [55, 60], efecto: 'entrada'}, // el servilletero
    {desde: c(422), hasta: c(475), zoom: [1.12, 1.2], foco: [55, 60]},
    {desde: c(475), hasta: c(484), zoom: [1.3, 1], foco: [46, 58], efecto: 'entrada'}, // la plata
    {desde: c(484), hasta: 17.04, zoom: [1, 1.04], foco: [46, 58]},
    {desde: 17.04, hasta: c(547), zoom: [1.04, 1.14], foco: [46, 58], efecto: 'golpe'}, // "se llevó un pack"
    {desde: c(547), hasta: c(556), zoom: [1.22, 1], foco: [50, 42], efecto: 'latigazo'}, // la ferretería
    {desde: c(556), hasta: 20.39, zoom: [1, 1.06], foco: [50, 42]},
    {desde: 20.39, hasta: c(651), zoom: [1.06, 1.17], foco: [50, 42], efecto: 'golpe'}, // "tampoco"
    {desde: c(651), hasta: c(663), zoom: [1.22, 1.08], foco: [64, 52], efecto: 'golpe'}, // la tienda de accesorios
    {desde: c(663), hasta: 23.05, zoom: [1.08, 1.12], foco: [64, 52]},
    {desde: 23.05, hasta: 24.22, zoom: [1.12, 1.2], foco: [64, 52], efecto: 'golpe'}, // "no estaba el dueño"
    {desde: 24.22, hasta: c(747), zoom: [1.2, 1.08], foco: [64, 52], efecto: 'golpe'}, // "nos fuimos": zoom out
    {desde: c(747), hasta: c(756), zoom: [1.4, 1], foco: [45, 45], efecto: 'entrada'}, // el galpón de la textil
    {desde: c(756), hasta: c(812), zoom: [1, 1.08], foco: [45, 45]},
    {desde: c(812), hasta: c(821), zoom: [1.3, 1], foco: [50, 55], efecto: 'entrada'}, // el pack en el escritorio
    {desde: c(821), hasta: 27.76, zoom: [1, 1.02], foco: [50, 55]},
    {desde: 27.76, hasta: c(887), zoom: [1.02, 1.08], foco: [50, 55], efecto: 'golpe'}, // "le vendimos"
    {desde: c(887), hasta: c(896), zoom: [1.22, 1], foco: [50, 58], efecto: 'latigazo', lado: 'izq'}, // el pack en la mano
    {desde: c(896), hasta: 31.14, zoom: [1, 1.05], foco: [50, 58]},
    {desde: 31.14, hasta: c(959), zoom: [1.05, 1.14], foco: [50, 58], efecto: 'golpe'}, // "configurado"
    {desde: c(959), hasta: c(968), zoom: [1.3, 1], foco: [50, 58], efecto: 'entrada'}, // sesión de fotos
    {desde: c(968), hasta: 33.85, zoom: [1, 1.05], foco: [50, 58]},
    {desde: 33.85, hasta: c(1041), zoom: [1.05, 1.13], foco: [50, 58], efecto: 'golpe'}, // el flash
    {desde: c(1041), hasta: c(1053), zoom: [1.16, 1], foco: [48, 58], efecto: 'golpe'}, // llega el pedido
    {desde: c(1053), hasta: 35.95, zoom: [1, 1.02], foco: [48, 58]},
    {desde: 35.95, hasta: c(1108), zoom: [1.02, 1.12], foco: [48, 58], efecto: 'golpe'}, // "una compra"
    {desde: c(1108), hasta: c(1117), zoom: [1.3, 1], foco: [50, 60], efecto: 'entrada'}, // el escritorio
    {desde: c(1117), hasta: c(1165), zoom: [1, 1.08], foco: [50, 60]},
    {desde: c(1165), hasta: c(1174), zoom: [1.22, 1], foco: [50, 62], efecto: 'latigazo'}, // el paquete
    {desde: c(1174), hasta: c(1208), zoom: [1, 1.07], foco: [50, 62]},
    {desde: c(1208), hasta: c(1217), zoom: [1.5, 1.06], foco: [56, 60], efecto: 'entrada'}, // el auto
    {desde: c(1217), hasta: c(1266), zoom: [1.06, 1.12], foco: [56, 60]},
    {desde: c(1266), hasta: c(1278), zoom: [1.15, 1], foco: [52, 46], efecto: 'golpe'}, // el Correo
    {desde: c(1278), hasta: 45.6, zoom: [1, 1.1], foco: [52, 46]}, // sigue en el cierre: la toma quieta no se congela
  ],
  sonidos: [
    {en: 0, sfx: 'whoosh', vol: 0.3}, // cae el título
    {en: 1.74, sfx: 'tun', vol: 0.4}, // "tarjetas NFC"
    {en: c(75), sfx: 'whoosh', vol: 0.35},
    {en: c(111), sfx: 'whip', vol: 0.45},
    {en: 4.58, sfx: 'bruh', vol: 0.5}, // "me rechazaron de una"
    {en: c(176), sfx: 'chasquido', vol: 0.65},
    {en: c(266), sfx: 'whoosh', vol: 0.35},
    {en: c(356), sfx: 'whip', vol: 0.45},
    {en: c(411), sfx: 'zoom', vol: 0.35},
    {en: c(473), sfx: 'whoosh', vol: 0.35},
    {en: 17.04, sfx: 'cha-ching', vol: 0.4}, // primera venta
    {en: c(545), sfx: 'whip', vol: 0.45},
    {en: 20.39, sfx: 'tun', vol: 0.55}, // "tampoco tuvimos éxito"
    {en: c(649), sfx: 'chasquido', vol: 0.65},
    {en: 23.05, sfx: 'oof', vol: 0.45}, // "no estaba el dueño"
    {en: c(745), sfx: 'woosh-grave', vol: 0.4}, // el galpón
    {en: c(810), sfx: 'whoosh', vol: 0.35},
    {en: 27.76, sfx: 'cha-ching', vol: 0.4}, // segunda venta
    {en: c(885), sfx: 'whip', vol: 0.45},
    {en: c(957), sfx: 'whoosh', vol: 0.35},
    {en: 33.85, sfx: 'shutter-modern', vol: 0.55}, // "sesión de fotos"
    {en: c(1041), sfx: 'ding', vol: 0.45}, // llega el pedido (es el sonido del corte)
    {en: 35.95, sfx: 'cha-ching', vol: 0.4}, // la venta por internet
    {en: c(1106), sfx: 'whoosh', vol: 0.35},
    {en: c(1163), sfx: 'whip', vol: 0.45},
    {en: c(1206), sfx: 'zoom', vol: 0.35},
    {en: c(1264), sfx: 'chasquido', vol: 0.65},
    {en: c(1326), sfx: 'whoosh', vol: 0.3}, // el cierre
  ],
  textos: [
    // Termina después del final del video: así no se esfuma antes del último cuadro.
    {desde: c(1326), hasta: 46.2, texto: '*Seguime*, que esto recién arranca', estilo: 'titulo', y: 1180},
  ],
};
