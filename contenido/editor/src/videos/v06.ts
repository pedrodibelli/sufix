// "El pedido mayorista de 15 placas" (idea y orden de las tomas de Pedro, 10/10/2026)
// Crudo: `node crudo-06.mjs`. Esta vez las tomas las unió Claude; ahí está qué se recorta y qué se desenfoca (la
// barra del navegador, el señor de la cafetería, una patente y el nombre de la transferencia). Dura 28,1 s.
// Cortes, en cuadros de 30 fps: 264 la pila en la mano · 336 la apoya sobre el plástico · 423 las envuelve ·
// 471 el paquete y la web · 573 el bolso en el auto · 647 la cafetería · 686 el auto de noche.
// **Todavía sin la voz en off:** el guion lo arma Pedro y la graba después, mirando este video.
// **Las tomas van mudas** (`volumenVoz: 0`; Pedro, 10/10/2026: "la idea era solo unir todo y sacarle el sonido a
// todos los videos"). La primera versión dejaba lo que él dice en la primera toma, con subtítulos: no lo quería.
// Después pidió recortar las tomas 3, 4 y 5 ("uno o dos segundos de más cada una"): duraba 32,9 s.
//  - Cada corte con su sonido, sin repetir uno en dos cortes seguidos. La cafetería es una foto: obturador y flash.
//  - Cuando la toma sube a la web (cuadro 521) la cámara entra a 1,16 con el foco abajo: el paquete queda en
//    cuadro y la barra del navegador, que además está desenfocada en el crudo, queda afuera. No bajar ese zoom.
//  - La transferencia cae un segundo después de la foto del auto (`imagenes`), con la caja registradora y el pulso
//    verde. Va arriba de y 885 para que no la pisen los botones de TikTok.
//  - Ojo (se le avisó a Pedro, decide él): el monto a la vista y "15 placas" dicho en el mismo video dejan ver el
//    precio mayorista.
import type {Plan} from '../coloz/tipos';

const c = (cuadro: number) => cuadro / 30;

export const v06: Plan = {
  crudo: 'crudos/06.mp4',
  duracion: c(842),
  volumenVoz: 0,
  doradas: [],
  camara: [
    {desde: 0, hasta: 1.37, zoom: [1, 1.04], foco: [40, 58]}, // el stock en el escritorio
    {desde: 1.37, hasta: 3.65, zoom: [1.04, 1.13], foco: [40, 58], efecto: 'golpe'}, // la blanca en la mano
    {desde: 3.65, hasta: 5.08, zoom: [1.13, 1], foco: [40, 58], efecto: 'golpe'}, // zoom out, todo el stock
    {desde: 5.08, hasta: 6.2, zoom: [1, 1.04], foco: [40, 58]},
    {desde: 6.2, hasta: c(264), zoom: [1.04, 1.14], foco: [40, 58], efecto: 'golpe'}, // la negra en la mano
    {desde: c(264), hasta: c(273), zoom: [1.3, 1], foco: [58, 50], efecto: 'entrada'}, // la pila en la mano
    {desde: c(273), hasta: c(336), zoom: [1, 1.08], foco: [58, 50]},
    {desde: c(336), hasta: c(345), zoom: [1.22, 1], foco: [55, 48], efecto: 'latigazo'}, // la apoya sobre el plástico
    {desde: c(345), hasta: c(423), zoom: [1, 1.08], foco: [55, 48]},
    {desde: c(423), hasta: c(435), zoom: [1.15, 1], foco: [52, 45], efecto: 'golpe'}, // las envuelve
    {desde: c(435), hasta: c(471), zoom: [1, 1.05], foco: [52, 45]},
    {desde: c(471), hasta: c(480), zoom: [1.3, 1], foco: [50, 100], efecto: 'entrada'}, // el paquete envuelto
    {desde: c(480), hasta: c(521), zoom: [1, 1.04], foco: [50, 100]},
    {desde: c(521), hasta: c(573), zoom: [1.04, 1.16], foco: [50, 100], efecto: 'golpe'}, // sube a la web
    {desde: c(573), hasta: c(582), zoom: [1.22, 1], foco: [50, 50], efecto: 'latigazo', lado: 'izq'}, // el bolso en el auto
    {desde: c(582), hasta: c(647), zoom: [1, 1.07], foco: [50, 50]},
    {desde: c(647), hasta: c(659), zoom: [1.2, 1.02], foco: [50, 64], efecto: 'golpe'}, // la cafetería
    {desde: c(659), hasta: c(686), zoom: [1.02, 1.06], foco: [50, 64]},
    {desde: c(686), hasta: c(695), zoom: [1.35, 1.04], foco: [50, 55], efecto: 'entrada'}, // el auto, de noche
    {desde: c(695), hasta: c(716), zoom: [1.04, 1.07], foco: [50, 55]},
    {desde: c(716), hasta: c(731), zoom: [1.07, 1.14], foco: [50, 55], efecto: 'golpe'}, // cae la transferencia
    {desde: c(731), hasta: 28.2, zoom: [1.14, 1.2], foco: [50, 55]}, // la foto no se queda quieta
  ],
  sonidos: [
    {en: 0, sfx: 'whoosh', vol: 0.3}, // el paneo del arranque
    {en: c(262), sfx: 'whoosh', vol: 0.35},
    {en: c(334), sfx: 'whip', vol: 0.45},
    {en: c(421), sfx: 'chasquido', vol: 0.65},
    {en: c(469), sfx: 'zoom', vol: 0.35},
    {en: c(521), sfx: 'tun', vol: 0.4}, // sube a la web
    {en: c(571), sfx: 'whip', vol: 0.45},
    {en: c(647), sfx: 'shutter-modern', vol: 0.5}, // la foto de la cafetería
    {en: c(684), sfx: 'woosh-grave', vol: 0.4},
    {en: c(716), sfx: 'cha-ching', vol: 0.5}, // la transferencia
  ],
  destellos: [
    {en: c(647), color: 'blanco'},
    {en: c(716), color: 'verde'},
  ],
  textos: [],
  imagenes: [
    // Termina después del final del video: así no se esfuma antes del último cuadro.
    {desde: c(716), hasta: 28.7, archivo: 'crudos/06-transferencia.png', y: 620},
  ],
};
