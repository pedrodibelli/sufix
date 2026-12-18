// "Dos parrillas 3D" (7/11/2026, de las ideas de Claude), con el kit de "dos locales en la misma cuadra" (../kit3d). El
// mismo esqueleto que las heladerías (el mejor asado con pocas reseñas contra la carne normal con muchas), con la
// adivinanza, el reloj y la voz clonada de Pedro. El que busca es un turista (no es del barrio y quiere comer un asado).
// La voz: node crudo-rubro.mjs parrilla3d
// Render: npx remotion render src/index-reels.ts parrilla3d "../Videos/Por subir/Ideas de Claude/Dos parrillas 3D.mp4" --gl=angle
import datos from '../../../public/parrilla3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {BRASERA, FOGON, MESAS, PLACA_MESA, Parrilla} from './parrillas';
import {ChoriIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
const C = '#8E3B2A'; // el chorizo del dibujito
export const PARRILLAS: Rubro = {
  palabras: {
    helad: 'parrillas', la1: 'la', primera: 'primera', helado1: 'asado', artesanal: 'carne', buenisimo: 'riquisima', espectacular: 'espectacular',
    v23: '28', segunda: 'segunda', normal: 'normal', v600: '900', barrio: 'barrio', heladeria: 'parrilla', mejor: 'mejor', helado12: 'carne',
    local: 'parrilla', mesas: 'mesas',
  },
  uno: {nombre: 'El Fogón', nota: 4.9, resenas: 28},
  dos: {nombre: 'La Brasera', nota: 4.3, resenas: 900},
  categoria: 'Parrilla',
  ranking: {
    busqueda: 'parrilla', uno: ['La Brasera', 4.3, 900], antes: [['La Estancia', 4.0, 203], ['Los Hornos', 4.3, 171]], local: ['El Fogón', 4.9, 28], despues: ['Mi Asado', 4.2, 120],
    nuevas: [['Lo de Tito', 4.2, 111], ['El Asador', 4.0, 98], ['La Leña', 4.4, 87], ['Doña Carne', 4.1, 76], ['El Corral', 4.3, 64]],
  },
  busqueda: {
    texto: 'parrilla', categoria: 'Parrilla', Dibujo: ChoriIcono, opinion: '“El mejor asado que comí.”',
    lista: [
      {nombre: 'La Brasera', nota: 4.3, cuantas: 900, bolas: [C, '#DCE8E0'], distancia: '150 m'},
      {nombre: 'El Quincho', nota: 4.4, cuantas: 512, bolas: [C, '#F4A259'], distancia: '600 m'},
      {nombre: 'Don Asado', nota: 4.5, cuantas: 447, bolas: [C, '#3FA9F5'], distancia: '850 m'},
      {nombre: 'El Carbón', nota: 4.2, cuantas: 388, bolas: [C, '#2F2F2F'], distancia: '1 km'},
      {nombre: 'Parrilla 1900', nota: 4.1, cuantas: 301, bolas: [C, '#FF9EC4'], distancia: '1,3 km'},
      {nombre: 'El Ombú', nota: 4.6, cuantas: 256, bolas: [C, '#8E8A84'], distancia: '1,5 km'},
      {nombre: 'La Estancia', nota: 4.0, cuantas: 203, bolas: [C, '#FFD23F'], distancia: '1,8 km'},
      {nombre: 'Los Hornos', nota: 4.3, cuantas: 171, bolas: [C, '#8B5A3C'], distancia: '2 km'},
      {nombre: 'El Fogón', nota: 4.9, cuantas: 28, bolas: [C, '#F0D5CC'], distancia: '150 m'},
      {nombre: 'Mi Asado', nota: 4.2, cuantas: 120, bolas: [C, '#B566E8'], distancia: '2,4 km'},
    ],
  },
  resena: {local: 'El Fogón', autor: 'Juan', inicial: 'J', color: '#D93025', texto: '¡El mejor asado del barrio! Volvemos seguro.'},
  claves: [['parrillas'], ['más'], ['leña'], ['espectacular'], ['28'], ['normal'], ['900'], ['barrio'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['carne'], ['perdiendo'], ['abajo'], ['parrilla'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'mesas'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“El mejor asado que comí.”'], ['Tomi R.', '“La carne, una manteca.”'], ['Luli G.', '“Espectacular. Volvemos siempre.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📍 No es del barrio',
  bueno: '✓ Asado 10/10',
  opinionBuena: '“El mejor asado que comí.”',
  primeroEnGoogle: '📍 La Brasera, 1º en Google',
  resenas: [
    ['¡El mejor asado!', 1, 2], ['La carne, una manteca', -8.5, 2.6], ['10 de 10 🥩', -2.5, 7], ['El vacío, un lujo 🤤', -7, 9.5],
    ['Súper rico', 1, 11], ['¡Qué atención!', -6.5, 12.5], ['Volvemos seguro', -1.5, 16], ['Lo mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Parrilla, uno: FOGON, dos: BRASERA}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(PARRILLAS, false, datos as unknown as Datos, 'parrilla3d/colo/voz.wav', REEL);
export const Parrilla3D = reel.Video;
export const DURACION_PARRILLA3D = reel.duracion;
export const Parrilla3DSin = armarRubro(PARRILLAS, false, datos as unknown as Datos, 'parrilla3d/colo/voz.wav', REEL, true).Video;
