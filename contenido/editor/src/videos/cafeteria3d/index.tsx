// "Dos cafeterías 3D" (7/11/2026, de las ideas de Claude), con el kit de "dos locales en la misma cuadra" (../kit3d).
// El mismo esqueleto que las heladerías (el mejor café con pocas reseñas contra el normal con muchas), con la adivinanza,
// el reloj y la voz clonada de Pedro. El que busca es un turista (no es del barrio).
// La voz: node crudo-rubro.mjs cafeteria3d
// Render: npx remotion render src/index-reels.ts cafeteria3d "../Videos/Por subir/Ideas de Claude/Dos cafeterías 3D.mp4" --gl=angle
import datos from '../../../public/cafeteria3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {CENTRAL, Cafeteria, GRANO, MESAS, PLACA_MESA} from './cafeterias';
import {TazaIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
const M = '#6B4226'; // el café del dibujito
export const CAFETERIAS: Rubro = {
  palabras: {
    helad: 'cafeterias', la1: 'la', primera: 'primera', helado1: 'cafe', artesanal: 'medialunas', buenisimo: 'riquisimo', espectacular: 'espectacular',
    v23: '26', segunda: 'segunda', normal: 'normal', v600: '800', barrio: 'barrio', heladeria: 'cafeteria', mejor: 'mejor', helado12: 'cafe',
    local: 'cafeteria', mesas: 'mesas',
  },
  uno: {nombre: 'Grano', nota: 4.9, resenas: 26},
  dos: {nombre: 'Café Central', nota: 4.3, resenas: 800},
  categoria: 'Cafetería',
  ranking: {
    busqueda: 'cafetería', uno: ['Café Central', 4.3, 800], antes: [['La Esquina Café', 4.0, 176], ['Tostado', 4.3, 142]], local: ['Grano', 4.9, 26], despues: ['Café 1900', 4.2, 97],
    nuevas: [['Moka', 4.2, 90], ['El Cortado', 4.0, 83], ['Latte Bar', 4.4, 75], ['Café del Sol', 4.1, 66], ['Barista', 4.3, 57]],
  },
  busqueda: {
    texto: 'cafetería', categoria: 'Cafetería', Dibujo: TazaIcono, opinion: '“El mejor café que tomé.”',
    lista: [
      {nombre: 'Café Central', nota: 4.3, cuantas: 800, bolas: [M, '#D6ECEA'], distancia: '150 m'},
      {nombre: 'Café Mirador', nota: 4.4, cuantas: 455, bolas: [M, '#F4A259'], distancia: '600 m'},
      {nombre: 'Coffee House', nota: 4.5, cuantas: 398, bolas: [M, '#3FA9F5'], distancia: '850 m'},
      {nombre: 'La Taza', nota: 4.2, cuantas: 331, bolas: [M, '#2F2F2F'], distancia: '1 km'},
      {nombre: 'Brunch Club', nota: 4.1, cuantas: 274, bolas: [M, '#FF9EC4'], distancia: '1,3 km'},
      {nombre: 'Tostadores', nota: 4.6, cuantas: 230, bolas: [M, '#8E8A84'], distancia: '1,5 km'},
      {nombre: 'La Esquina Café', nota: 4.0, cuantas: 176, bolas: [M, '#FFD23F'], distancia: '1,8 km'},
      {nombre: 'Tostado', nota: 4.3, cuantas: 142, bolas: [M, '#8B5A3C'], distancia: '2 km'},
      {nombre: 'Grano', nota: 4.9, cuantas: 26, bolas: [M, '#EADBCF'], distancia: '150 m'},
      {nombre: 'Café 1900', nota: 4.2, cuantas: 97, bolas: [M, '#B566E8'], distancia: '2,4 km'},
    ],
  },
  resena: {local: 'Grano', autor: 'Sofi', inicial: 'S', color: '#43A047', texto: '¡El mejor café del barrio! Y las medialunas, un lujo.'},
  claves: [['cafeterías'], ['más'], ['especialidad'], ['espectacular'], ['26'], ['normal'], ['800'], ['barrio'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['café'], ['perdiendo'], ['abajo'], ['cafetería'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'mesas'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“El mejor café que tomé.”'], ['Tomi R.', '“Las medialunas, caseras de verdad.”'], ['Luli G.', '“Espectacular. Vengo todos los días.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📍 No es del barrio',
  bueno: '✓ Café 10/10',
  opinionBuena: '“El mejor café que tomé.”',
  primeroEnGoogle: '📍 Café Central, 1º en Google',
  resenas: [
    ['¡El mejor café!', 1, 2], ['Medialunas caseras', -8.5, 2.6], ['10 de 10 ☕', -2.5, 7], ['El latte, un lujo', -7, 9.5],
    ['Súper rico', 1, 11], ['¡Qué atención!', -6.5, 12.5], ['Vuelvo seguro', -1.5, 16], ['Lo mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Cafeteria, uno: GRANO, dos: CENTRAL}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(CAFETERIAS, false, datos as unknown as Datos, 'cafeteria3d/colo/voz.wav', REEL);
export const Cafeteria3D = reel.Video;
export const DURACION_CAFETERIA3D = reel.duracion;
export const Cafeteria3DSin = armarRubro(CAFETERIAS, false, datos as unknown as Datos, 'cafeteria3d/colo/voz.wav', REEL, true).Video;
