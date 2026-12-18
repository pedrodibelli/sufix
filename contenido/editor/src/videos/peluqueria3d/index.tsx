// "Dos peluquerías 3D" (7/11/2026, de las ideas de Claude), con el kit de "dos locales en la misma cuadra" (../kit3d)
// y el local de la barbería con lo propio (peluquerias.tsx). Con la adivinanza, el reloj y la voz clonada de Pedro.
// La voz: node crudo-rubro.mjs peluqueria3d
// Render: npx remotion render src/index-reels.ts peluqueria3d "../Videos/Por subir/Ideas de Claude/Dos peluquerías 3D.mp4" --gl=angle
import datos from '../../../public/peluqueria3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {BELLA, GLAM, MESAS, PLACA_MESA, Peluqueria} from './peluquerias';
import {SecadorIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
export const PELUQUERIAS: Rubro = {
  palabras: {
    helad: 'peluquerias', la1: 'la', primera: 'primera', helado1: 'cortes', artesanal: 'color', buenisimo: 'impecable', espectacular: 'espectacular',
    v23: '17', segunda: 'segunda', normal: 'normales', v600: '700', barrio: 'barrio', heladeria: 'peluqueria', mejor: 'mejor', helado12: 'cortes',
    local: 'peluqueria', mesas: 'espejo',
  },
  uno: {nombre: 'Studio Bella', nota: 4.9, resenas: 17},
  dos: {nombre: 'Glam', nota: 4.3, resenas: 700},
  categoria: 'Peluquería',
  ranking: {
    busqueda: 'peluquería', uno: ['Glam', 4.3, 700], antes: [['Estilo Total', 4.0, 148], ['Rulos', 4.3, 121]], local: ['Studio Bella', 4.9, 17], despues: ['Color Bar', 4.2, 90],
    nuevas: [['Mechitas', 4.2, 84], ['Tijeras de Oro', 4.0, 77], ['Melena', 4.4, 69], ['Brushing', 4.1, 61], ['La Peluquería', 4.3, 53]],
  },
  busqueda: {
    texto: 'peluquería', categoria: 'Peluquería', Dibujo: SecadorIcono, opinion: '“El mejor color que me hicieron.”',
    lista: [
      {nombre: 'Glam', nota: 4.3, cuantas: 700, bolas: ['#6B4FA0', '#ECE4F7'], distancia: '150 m'},
      {nombre: 'Hair Studio', nota: 4.4, cuantas: 433, bolas: ['#1C1C1E', '#E6E6E8'], distancia: '500 m'},
      {nombre: 'Salón Rosa', nota: 4.5, cuantas: 362, bolas: ['#D9789A', '#FBE4EC'], distancia: '800 m'},
      {nombre: 'Corte & Color', nota: 4.2, cuantas: 305, bolas: ['#3FA9F5', '#DDF0FD'], distancia: '1 km'},
      {nombre: 'Peinados Lu', nota: 4.1, cuantas: 251, bolas: ['#E8B04A', '#FBF0D9'], distancia: '1,2 km'},
      {nombre: 'Balayage', nota: 4.6, cuantas: 199, bolas: ['#6B3E26', '#F1E4D8'], distancia: '1,4 km'},
      {nombre: 'Estilo Total', nota: 4.0, cuantas: 148, bolas: ['#B566E8', '#EFE2FA'], distancia: '1,7 km'},
      {nombre: 'Rulos', nota: 4.3, cuantas: 121, bolas: ['#14A3A3', '#D6F3F3'], distancia: '2 km'},
      {nombre: 'Studio Bella', nota: 4.9, cuantas: 17, bolas: ['#D9789A', '#FBE4EC'], distancia: '150 m'},
      {nombre: 'Color Bar', nota: 4.2, cuantas: 90, bolas: ['#E8453C', '#FBE1DF'], distancia: '2,3 km'},
    ],
  },
  resena: {local: 'Studio Bella', autor: 'Meli', inicial: 'M', color: '#D81B60', texto: '¡Me encantó el color! Las chicas, unas genias.'},
  claves: [['peluquerías'], ['más'], ['color'], ['espectacular'], ['17'], ['normales'], ['700'], ['barrio'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['cortes'], ['perdiendo'], ['abajo'], ['peluquería'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'espejo'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“El mejor color que me hicieron.”'], ['Tomi R.', '“El corte, perfecto.”'], ['Luli G.', '“Unas genias. Vuelvo siempre.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📍 No es del barrio',
  bueno: '✓ Corte 10/10',
  opinionBuena: '“El mejor color que me hicieron.”',
  primeroEnGoogle: '📍 Glam, 1º en Google',
  resenas: [
    ['¡El mejor color!', 1, 2], ['Corte perfecto', -8.5, 2.6], ['10 de 10 💇‍♀️', -2.5, 7], ['Unas genias', -7, 9.5],
    ['Súper atentas', 1, 11], ['¡Qué buena onda!', -6.5, 12.5], ['Vuelvo seguro', -1.5, 16], ['La mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Peluqueria, uno: BELLA, dos: GLAM}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
  // "o en cada espejo": los tres puestos del fondo, de frente
  tomaMesas: {t: [-0.7, 1.1, -6.9], d: 9.5, yaw: 12, pitch: 30},
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(PELUQUERIAS, false, datos as unknown as Datos, 'peluqueria3d/colo/voz.wav', REEL);
export const Peluqueria3D = reel.Video;
export const DURACION_PELUQUERIA3D = reel.duracion;
export const Peluqueria3DSin = armarRubro(PELUQUERIAS, false, datos as unknown as Datos, 'peluqueria3d/colo/voz.wav', REEL, true).Video;
