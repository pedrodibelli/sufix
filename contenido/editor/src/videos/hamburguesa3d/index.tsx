// "Dos hamburgueserías 3D" (7/11/2026, de las ideas de Claude), con el kit de "dos locales en la misma cuadra"
// (../kit3d). El mismo esqueleto que las heladerías (la mejor hamburguesa con pocas reseñas contra la normal con muchas),
// con la adivinanza, el reloj y la voz clonada de Pedro. El que busca es un turista (no es del barrio).
// La voz: node crudo-rubro.mjs hamburguesa3d
// Render: npx remotion render src/index-reels.ts hamburguesa3d "../Videos/Por subir/Ideas de Claude/Dos hamburgueserías 3D.mp4" --gl=angle
import datos from '../../../public/hamburguesa3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {BRAVA, Hamburgueseria, MESAS, PLACA_MESA, TOWN} from './hamburguesas';
import {BurgerIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
const C = '#6B3A1E'; // la carne del dibujito
export const HAMBURGUESERIAS: Rubro = {
  palabras: {
    helad: 'hamburgueserias', la1: 'la', primera: 'primera', helado1: 'hamburguesas', artesanal: 'papa', buenisimo: 'riquisimas', espectacular: 'espectaculares',
    v23: '25', segunda: 'segunda', normal: 'normales', v600: '600', barrio: 'barrio', heladeria: 'hamburgueseria', mejor: 'mejor', helado12: 'hamburguesas',
    local: 'hamburgueseria', mesas: 'mesas',
  },
  uno: {nombre: 'Brava', nota: 4.9, resenas: 25},
  dos: {nombre: 'Burger Town', nota: 4.3, resenas: 600},
  categoria: 'Hamburguesería',
  ranking: {
    busqueda: 'hamburguesería', uno: ['Burger Town', 4.3, 600], antes: [['Doble Carne', 4.0, 162], ['Smash Bros', 4.3, 131]], local: ['Brava', 4.9, 25], despues: ['La Burguesía', 4.2, 92],
    nuevas: [['Pan y Carne', 4.2, 86], ['Bacon Club', 4.0, 79], ['La Plancha', 4.4, 71], ['Cheddar', 4.1, 63], ['La Ahumada', 4.3, 55]],
  },
  busqueda: {
    texto: 'hamburguesería', categoria: 'Hamburguesería', Dibujo: BurgerIcono, opinion: '“La mejor hamburguesa que comí.”',
    lista: [
      {nombre: 'Burger Town', nota: 4.3, cuantas: 600, bolas: [C, '#DCE4F6'], distancia: '150 m'},
      {nombre: 'Burger Bar', nota: 4.4, cuantas: 412, bolas: [C, '#F4A259'], distancia: '600 m'},
      {nombre: 'Big Bite', nota: 4.5, cuantas: 357, bolas: [C, '#3FA9F5'], distancia: '850 m'},
      {nombre: 'La Parrillita', nota: 4.2, cuantas: 301, bolas: [C, '#2F2F2F'], distancia: '1 km'},
      {nombre: 'Juicy', nota: 4.1, cuantas: 248, bolas: [C, '#FF9EC4'], distancia: '1,3 km'},
      {nombre: 'Patty', nota: 4.6, cuantas: 207, bolas: [C, '#8E8A84'], distancia: '1,5 km'},
      {nombre: 'Doble Carne', nota: 4.0, cuantas: 162, bolas: [C, '#FFD23F'], distancia: '1,8 km'},
      {nombre: 'Smash Bros', nota: 4.3, cuantas: 131, bolas: [C, '#8B5A3C'], distancia: '2 km'},
      {nombre: 'Brava', nota: 4.9, cuantas: 25, bolas: [C, '#FBE1C4'], distancia: '150 m'},
      {nombre: 'La Burguesía', nota: 4.2, cuantas: 92, bolas: [C, '#B566E8'], distancia: '2,4 km'},
    ],
  },
  resena: {local: 'Brava', autor: 'Tomi', inicial: 'T', color: '#F4511E', texto: '¡La mejor hamburguesa del barrio! El pan de papa, un lujo.'},
  claves: [['hamburgueserías'], ['más'], ['caseras'], ['espectaculares'], ['25'], ['normales'], ['600'], ['barrio'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['hamburguesas'], ['perdiendo'], ['abajo'], ['hamburguesería'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'mesas'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“La mejor hamburguesa que comí.”'], ['Tomi R.', '“El pan de papa, casero de verdad.”'], ['Luli G.', '“Espectacular. Vengo todas las semanas.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📍 No es del barrio',
  bueno: '✓ Hamburguesa 10/10',
  opinionBuena: '“La mejor hamburguesa que comí.”',
  primeroEnGoogle: '📍 Burger Town, 1º en Google',
  resenas: [
    ['¡La mejor burger!', 1, 2], ['Pan de papa casero', -8.5, 2.6], ['10 de 10 🍔', -2.5, 7], ['Las papas, un lujo 🍟', -7, 9.5],
    ['Súper rica', 1, 11], ['¡Qué atención!', -6.5, 12.5], ['Vuelvo seguro', -1.5, 16], ['Lo mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Hamburgueseria, uno: BRAVA, dos: TOWN}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(HAMBURGUESERIAS, false, datos as unknown as Datos, 'hamburguesa3d/colo/voz.wav', REEL);
export const Hamburguesa3D = reel.Video;
export const DURACION_HAMBURGUESA3D = reel.duracion;
export const Hamburguesa3DSin = armarRubro(HAMBURGUESERIAS, false, datos as unknown as Datos, 'hamburguesa3d/colo/voz.wav', REEL, true).Video;
