// "Dos farmacias 3D" (7/11/2026), con el kit de "dos locales en la misma cuadra" (../kit3d). Mismo guion que las
// heladerías cambiado a farmacias (Coloz ya tiene dos farmacias de clientes, Almeida y Artiga), con la adivinanza y el
// reloj y la voz clonada de Pedro, que dice el pedido del final.
// La voz: node crudo-rubro.mjs farmacia3d
// Render: npx remotion render src/index-reels.ts farmacia3d "../Videos/Por subir/TikTok/Dos farmacias 3D.mp4" --gl=angle
import datos from '../../../public/farmacia3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {FARMALIA, Farmacia, GONDOLAS, PLACA_GONDOLA, VITALIS} from './farmacias';
import {CruzIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
const VERDE = '#22C55E';
export const FARMACIAS: Rubro = {
  palabras: {
    helad: 'farmacias', la1: 'la', primera: 'primera', helado1: 'atencion', artesanal: 'diez', buenisimo: 'farmaceutico', espectacular: 'explica',
    v23: '21', segunda: 'segunda', normal: 'normal', v600: '700', barrio: 'urgente', heladeria: 'farmacia', mejor: 'mejor', helado12: 'atencion',
    local: 'farmacia', mesas: 'gondolas',
  },
  uno: {nombre: 'Vitalis', nota: 4.9, resenas: 21},
  dos: {nombre: 'Farmalia', nota: 4.3, resenas: 700},
  categoria: 'Farmacia',
  ranking: {
    busqueda: 'farmacia', uno: ['Farmalia', 4.3, 700], antes: [['Farmacia Sur', 4.0, 163], ['Botica Real', 4.3, 131]], local: ['Vitalis', 4.9, 21], despues: ['Farmalife', 4.2, 92],
    nuevas: [['Salud Total', 4.2, 86], ['Farmacia Norte', 4.0, 79], ['Bienestar', 4.4, 71], ['Vida Sana', 4.1, 63], ['Farmacia Luz', 4.3, 57]],
  },
  busqueda: {
    texto: 'farmacia', categoria: 'Farmacia', Dibujo: CruzIcono, opinion: '“Te atienden de diez.”',
    lista: [
      {nombre: 'Farmalia', nota: 4.3, cuantas: 700, bolas: [VERDE, '#2F6FD6'], distancia: '150 m'},
      {nombre: 'Salvia', nota: 4.4, cuantas: 388, bolas: [VERDE, '#E8453C'], distancia: '600 m'},
      {nombre: 'Farmacia Mayo', nota: 4.5, cuantas: 342, bolas: [VERDE, '#F4A259'], distancia: '850 m'},
      {nombre: 'Botánica', nota: 4.2, cuantas: 281, bolas: [VERDE, '#7CB342'], distancia: '1 km'},
      {nombre: 'Farmaplena', nota: 4.1, cuantas: 237, bolas: [VERDE, '#B566E8'], distancia: '1,3 km'},
      {nombre: 'Del Parque', nota: 4.6, cuantas: 196, bolas: [VERDE, '#3FA9F5'], distancia: '1,5 km'},
      {nombre: 'Farmacia Sur', nota: 4.0, cuantas: 163, bolas: [VERDE, '#FFD23F'], distancia: '1,8 km'},
      {nombre: 'Botica Real', nota: 4.3, cuantas: 131, bolas: [VERDE, '#8E6C4A'], distancia: '2 km'},
      {nombre: 'Vitalis', nota: 4.9, cuantas: 21, bolas: [VERDE, '#2FA36B'], distancia: '150 m'},
      {nombre: 'Farmalife', nota: 4.2, cuantas: 92, bolas: [VERDE, '#FF9EC4'], distancia: '2,4 km'},
    ],
  },
  resena: {local: 'Vitalis', autor: 'Sofía', inicial: 'S', color: '#E8710A', texto: '¡Me atendieron de diez! Súper recomendable.'},
  claves: [['farmacias'], ['más'], ['diez'], ['todo'], ['21'], ['normal'], ['700'], ['urgente'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['atención'], ['perdiendo'], ['abajo'], ['farmacia'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'góndolas'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“Te atienden de diez.”'], ['Tomi R.', '“El farmacéutico te explica todo.”'], ['Luli G.', '“Precios justos y buena onda.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Te atienden rápido.”', estrellas: 3},
  llega: '🤒 Necesita un remedio ya',
  bueno: '✓ Atención 10/10',
  opinionBuena: '“Te atienden de diez.”',
  primeroEnGoogle: '📍 Farmalia, 1º en Google',
  resenas: [
    ['¡Atención de 10!', 1, 2], ['Me explicaron todo', -8.5, 2.6], ['Precios justos 💊', -2.5, 7], ['Súper amables', -7, 9.5],
    ['Siempre tienen todo', 1, 11], ['10 de 10 👏', -6.5, 12.5], ['Volvemos seguro', -1.5, 16], ['La mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Farmacia, uno: VITALIS, dos: FARMALIA, valija: false}),
  mesas: GONDOLAS,
  placaMesa: PLACA_GONDOLA,
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(FARMACIAS, false, datos as unknown as Datos, 'farmacia3d/colo/voz.wav', REEL);
export const Farmacia3D = reel.Video;
export const DURACION_FARMACIA3D = reel.duracion;
export const Farmacia3DSin = armarRubro(FARMACIAS, false, datos as unknown as Datos, 'farmacia3d/colo/voz.wav', REEL, true).Video;
