// "Dos gimnasios 3D" (7/11/2026, de las ideas de Claude), con el kit de "dos locales en la misma cuadra" (../kit3d). El
// mismo esqueleto que las heladerías (el de los mejores profes con pocas reseñas contra uno normal con muchas), con la
// adivinanza, el reloj y la voz clonada de Pedro. El que busca se acaba de mudar (va con su valija).
// La voz: node crudo-rubro.mjs gimnasio3d
// Render: npx remotion render src/index-reels.ts gimnasio3d "../Videos/Por subir/Ideas de Claude/Dos gimnasios 3D.mp4" --gl=angle
import datos from '../../../public/gimnasio3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {Gimnasio, MESAS, PLACA_MESA, POWER, TEMPLO} from './gimnasios';
import {MancuernaIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
export const GIMNASIOS: Rubro = {
  palabras: {
    helad: 'gimnasios', la1: 'el', primera: 'primero', helado1: 'profes', artesanal: 'maquinas', buenisimo: 'impecable', espectacular: 'espectacular',
    v23: '22', segunda: 'segundo', normal: 'normal', v600: '700', barrio: 'mudar', heladeria: 'gimnasio', mejor: 'mejor', helado12: 'profes',
    local: 'gimnasio', mesas: 'maquina',
  },
  uno: {nombre: 'Templo Fit', nota: 4.9, resenas: 22},
  dos: {nombre: 'Power Gym', nota: 4.3, resenas: 700},
  categoria: 'Gimnasio',
  ranking: {
    busqueda: 'gimnasio', uno: ['Power Gym', 4.3, 700], antes: [['Atlas Gym', 4.0, 188], ['Iron Box', 4.3, 154]], local: ['Templo Fit', 4.9, 22], despues: ['Gym 24 h', 4.2, 101],
    nuevas: [['Fit Club', 4.2, 94], ['Cross Norte', 4.0, 85], ['Muscle Gym', 4.4, 77], ['Body Zone', 4.1, 69], ['Spartan', 4.3, 58]],
  },
  busqueda: {
    texto: 'gimnasio', categoria: 'Gimnasio', Dibujo: MancuernaIcono, opinion: '“Los profes te corrigen todo.”',
    lista: [
      {nombre: 'Power Gym', nota: 4.3, cuantas: 700, bolas: ['#C62828', '#F8DEDA'], distancia: '150 m'},
      {nombre: 'Sport Center', nota: 4.4, cuantas: 446, bolas: ['#2F6BFF', '#DCE7FF'], distancia: '600 m'},
      {nombre: 'Fitness One', nota: 4.5, cuantas: 381, bolas: ['#2E7D4F', '#DDF2E4'], distancia: '850 m'},
      {nombre: 'Gym Pro', nota: 4.2, cuantas: 320, bolas: ['#1C1C1E', '#E6E6E8'], distancia: '1 km'},
      {nombre: 'Funcional 360', nota: 4.1, cuantas: 266, bolas: ['#E8B04A', '#FBF0D9'], distancia: '1,3 km'},
      {nombre: 'Box Barrio', nota: 4.6, cuantas: 221, bolas: ['#B566E8', '#EFE2FA'], distancia: '1,5 km'},
      {nombre: 'Atlas Gym', nota: 4.0, cuantas: 188, bolas: ['#3FA9F5', '#DDF0FD'], distancia: '1,8 km'},
      {nombre: 'Iron Box', nota: 4.3, cuantas: 154, bolas: ['#8B5A3C', '#F1E4D8'], distancia: '2 km'},
      {nombre: 'Templo Fit', nota: 4.9, cuantas: 22, bolas: ['#1C1C1E', '#FFF3C4'], distancia: '150 m'},
      {nombre: 'Gym 24 h', nota: 4.2, cuantas: 101, bolas: ['#14A3A3', '#D6F3F3'], distancia: '2,4 km'},
    ],
  },
  resena: {local: 'Templo Fit', autor: 'Juli', inicial: 'J', color: '#F4511E', texto: '¡Los mejores profes! Te corrigen todo. Lo recomiendo.'},
  claves: [['gimnasios'], ['socios'], ['profes'], ['espectacular'], ['22'], ['normal'], ['700'], ['mudar'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['profes'], ['perdiendo'], ['abajo'], ['gimnasio'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'máquina'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“Los profes te corrigen todo.”'], ['Tomi R.', '“Máquinas nuevas, impecable.”'], ['Luli G.', '“El mejor gimnasio. Lo amo.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📦 Se acaba de mudar',
  bueno: '✓ Profes 10/10',
  opinionBuena: '“Los profes te corrigen todo.”',
  primeroEnGoogle: '📍 Power Gym, 1º en Google',
  resenas: [
    ['¡Los mejores profes!', 1, 2], ['Máquinas nuevas', -8.5, 2.6], ['10 de 10 💪', -2.5, 7], ['Te corrigen todo', -7, 9.5],
    ['Súper limpio', 1, 11], ['¡Qué buena onda!', -6.5, 12.5], ['Me cambió la vida', -1.5, 16], ['El mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Gimnasio, uno: TEMPLO, dos: POWER}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
  cola: [4, 5],
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(GIMNASIOS, false, datos as unknown as Datos, 'gimnasio3d/colo/voz.wav', REEL);
export const Gimnasio3D = reel.Video;
export const DURACION_GIMNASIO3D = reel.duracion;
export const Gimnasio3DSin = armarRubro(GIMNASIOS, false, datos as unknown as Datos, 'gimnasio3d/colo/voz.wav', REEL, true).Video;
