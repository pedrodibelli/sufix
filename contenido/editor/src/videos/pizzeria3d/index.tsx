// "Dos pizzerías 3D" (7/11/2026), con el kit de "dos locales en la misma cuadra" (../kit3d). El mismo esqueleto que las
// heladerías (la mejor pizza con pocas reseñas contra la normal con muchas), con la adivinanza y el reloj y la voz
// clonada de Pedro. El otro giro de las pizzerías (la de 5,0 que da desconfianza, el #55) queda para una segunda parte.
// La voz: node crudo-rubro.mjs pizzeria3d
// Render: npx remotion render src/index-reels.ts pizzeria3d "../Videos/Por subir/TikTok/Dos pizzerías 3D.mp4" --gl=angle
import datos from '../../../public/pizzeria3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {FORNALIA, MESAS, PIZZARAMA, PLACA_MESA, Pizzeria} from './pizzerias';
import {PorcionIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
const P = '#C4342D'; // el pepperoni del dibujito
const PIZZERIAS: Rubro = {
  palabras: {
    helad: 'pizzerias', la1: 'la', primera: 'primera', helado1: 'pizza', artesanal: 'casera', buenisimo: 'riquisima', espectacular: 'espectacular',
    v23: '27', segunda: 'segunda', normal: 'normal', v600: '800', barrio: 'barrio', heladeria: 'pizzeria', mejor: 'mejor', helado12: 'pizza',
    local: 'pizzeria', mesas: 'mesas',
  },
  uno: {nombre: 'Fornalia', nota: 4.9, resenas: 27},
  dos: {nombre: 'Pizzarama', nota: 4.3, resenas: 800},
  categoria: 'Pizzería',
  ranking: {
    busqueda: 'pizzería', uno: ['Pizzarama', 4.3, 800], antes: [['La Esquina', 4.0, 171], ['Don Tano', 4.3, 140]], local: ['Fornalia', 4.9, 27], despues: ['Muzzarella', 4.2, 95],
    nuevas: [['Pizza Loca', 4.2, 89], ['Il Forno', 4.0, 82], ['La Napo', 4.4, 74], ['Doble Queso', 4.1, 66], ['El Horno', 4.3, 59]],
  },
  busqueda: {
    texto: 'pizzería', categoria: 'Pizzería', Dibujo: PorcionIcono, opinion: '“La mejor pizza que comí.”',
    lista: [
      {nombre: 'Pizzarama', nota: 4.3, cuantas: 800, bolas: [P, '#2E7D4F'], distancia: '150 m'},
      {nombre: 'La Fugazza', nota: 4.4, cuantas: 436, bolas: [P, '#F4A259'], distancia: '600 m'},
      {nombre: 'Bella Napoli', nota: 4.5, cuantas: 389, bolas: [P, '#3FA9F5'], distancia: '850 m'},
      {nombre: 'Pizza Club', nota: 4.2, cuantas: 302, bolas: [P, '#2F2F2F'], distancia: '1 km'},
      {nombre: 'Mamma Mía', nota: 4.1, cuantas: 254, bolas: [P, '#FF9EC4'], distancia: '1,3 km'},
      {nombre: 'La Piedra', nota: 4.6, cuantas: 213, bolas: [P, '#8E8A84'], distancia: '1,5 km'},
      {nombre: 'La Esquina', nota: 4.0, cuantas: 171, bolas: [P, '#FFD23F'], distancia: '1,8 km'},
      {nombre: 'Don Tano', nota: 4.3, cuantas: 140, bolas: [P, '#8B5A3C'], distancia: '2 km'},
      {nombre: 'Fornalia', nota: 4.9, cuantas: 27, bolas: [P, '#C0392B'], distancia: '150 m'},
      {nombre: 'Muzzarella', nota: 4.2, cuantas: 95, bolas: [P, '#B566E8'], distancia: '2,4 km'},
    ],
  },
  resena: {local: 'Fornalia', autor: 'Juan', inicial: 'J', color: '#D93025', texto: '¡La mejor pizza del barrio! Volvemos seguro.'},
  claves: [['pizzerías'], ['más'], ['casera'], ['espectacular'], ['27'], ['normal'], ['800'], ['barrio'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['pizza'], ['perdiendo'], ['abajo'], ['pizzería'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'mesas'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“La mejor pizza que comí.”'], ['Tomi R.', '“Masa casera de verdad.”'], ['Luli G.', '“Espectacular. Vuelvo siempre.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📍 No es del barrio',
  bueno: '✓ Pizza 10/10',
  opinionBuena: '“La mejor pizza que comí.”',
  primeroEnGoogle: '📍 Pizzarama, 1º en Google',
  resenas: [
    ['¡La mejor pizza!', 1, 2], ['Masa casera de verdad', -8.5, 2.6], ['10 de 10 🍕', -2.5, 7], ['La muzza, un lujo 🤤', -7, 9.5],
    ['Súper rica', 1, 11], ['¡Qué atención!', -6.5, 12.5], ['Volvemos seguro', -1.5, 16], ['Lo mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Pizzeria, uno: FORNALIA, dos: PIZZARAMA}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(PIZZERIAS, false, datos as unknown as Datos, 'pizzeria3d/colo/voz.wav', REEL);
export const Pizzeria3D = reel.Video;
export const DURACION_PIZZERIA3D = reel.duracion;
export const Pizzeria3DSin = armarRubro(PIZZERIAS, false, datos as unknown as Datos, 'pizzeria3d/colo/voz.wav', REEL, true).Video;
