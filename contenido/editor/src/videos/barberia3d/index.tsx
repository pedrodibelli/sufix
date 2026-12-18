// "Dos barberías 3D" (7/11/2026, de las ideas de Claude: Pedro, "seguí con distintos rubros y servicios"), con el kit
// de "dos locales en la misma cuadra" (../kit3d). El mismo esqueleto que las heladerías (la que mejor corta con pocas
// reseñas contra la normal con muchas), con la adivinanza y el reloj y la voz clonada de Pedro.
// La voz: node crudo-rubro.mjs barberia3d
// Render: npx remotion render src/index-reels.ts barberia3d "../Videos/Por subir/Ideas de Claude/Dos barberías 3D.mp4" --gl=angle
import datos from '../../../public/barberia3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {BARBER_CLUB, Barberia, MESAS, NAVAJA, PLACA_MESA} from './barberias';
import {TijeraIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
export const BARBERIAS: Rubro = {
  palabras: {
    helad: 'barberias', la1: 'la', primera: 'primera', helado1: 'cortes', artesanal: 'navaja', buenisimo: 'impecable', espectacular: 'espectacular',
    v23: '19', segunda: 'segunda', normal: 'normales', v600: '500', barrio: 'barrio', heladeria: 'barberia', mejor: 'mejor', helado12: 'cortes',
    local: 'barberia', mesas: 'espejo',
  },
  uno: {nombre: 'Navaja', nota: 4.9, resenas: 19},
  dos: {nombre: 'Barber Club', nota: 4.3, resenas: 500},
  categoria: 'Barbería',
  ranking: {
    busqueda: 'barbería', uno: ['Barber Club', 4.3, 500], antes: [['Estilo Urbano', 4.0, 131], ['Don Peine', 4.3, 112]], local: ['Navaja', 4.9, 19], despues: ['Fade House', 4.2, 88],
    nuevas: [['Corte Fino', 4.2, 80], ['El Barbero', 4.0, 73], ['Tijeras', 4.4, 66], ['Barba Negra', 4.1, 58], ['Old School', 4.3, 51]],
  },
  busqueda: {
    texto: 'barbería', categoria: 'Barbería', Dibujo: TijeraIcono, opinion: '“El mejor corte de mi vida.”',
    lista: [
      {nombre: 'Barber Club', nota: 4.3, cuantas: 500, bolas: ['#8C1C13', '#F8DEDA'], distancia: '150 m'},
      {nombre: 'The Barber', nota: 4.4, cuantas: 318, bolas: ['#1C1C1E', '#E6E6E8'], distancia: '500 m'},
      {nombre: 'Corte & Barba', nota: 4.5, cuantas: 276, bolas: ['#2E7D4F', '#DDF2E4'], distancia: '800 m'},
      {nombre: 'Urban Cuts', nota: 4.2, cuantas: 233, bolas: ['#3FA9F5', '#DDF0FD'], distancia: '1 km'},
      {nombre: 'La Barbería', nota: 4.1, cuantas: 190, bolas: ['#E8B04A', '#FBF0D9'], distancia: '1,2 km'},
      {nombre: 'Gentlemen', nota: 4.6, cuantas: 161, bolas: ['#6B3E26', '#F1E4D8'], distancia: '1,4 km'},
      {nombre: 'Estilo Urbano', nota: 4.0, cuantas: 131, bolas: ['#B566E8', '#EFE2FA'], distancia: '1,7 km'},
      {nombre: 'Don Peine', nota: 4.3, cuantas: 112, bolas: ['#14A3A3', '#D6F3F3'], distancia: '2 km'},
      {nombre: 'Navaja', nota: 4.9, cuantas: 19, bolas: ['#1F2A44', '#DCE2EE'], distancia: '150 m'},
      {nombre: 'Fade House', nota: 4.2, cuantas: 88, bolas: ['#E8453C', '#FBE1DF'], distancia: '2,3 km'},
    ],
  },
  resena: {local: 'Navaja', autor: 'Martín', inicial: 'M', color: '#1E88E5', texto: '¡El mejor corte que me hicieron! Vuelvo seguro.'},
  claves: [['barberías'], ['más'], ['navaja'], ['espectacular'], ['19'], ['normales'], ['500'], ['barrio'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['cortes'], ['perdiendo'], ['abajo'], ['barbería'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'espejo'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“El mejor corte de mi vida.”'], ['Tomi R.', '“La barba, perfecta.”'], ['Luli G.', '“Un artista. Vuelvo siempre.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Zafa.”', estrellas: 3},
  llega: '📍 No es del barrio',
  bueno: '✓ Corte 10/10',
  opinionBuena: '“El mejor corte de mi vida.”',
  primeroEnGoogle: '📍 Barber Club, 1º en Google',
  resenas: [
    ['¡El mejor fade!', 1, 2], ['Barba impecable', -8.5, 2.6], ['10 de 10 💈', -2.5, 7], ['Un artista ✂️', -7, 9.5],
    ['Súper atento', 1, 11], ['¡Qué buena onda!', -6.5, 12.5], ['Vuelvo seguro', -1.5, 16], ['El mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Barberia, uno: NAVAJA, dos: BARBER_CLUB}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
  // "o en cada espejo": los tres puestos del fondo, de frente
  tomaMesas: {t: [-0.7, 1.1, -6.9], d: 9.5, yaw: 12, pitch: 30},
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(BARBERIAS, false, datos as unknown as Datos, 'barberia3d/colo/voz.wav', REEL);
export const Barberia3D = reel.Video;
export const DURACION_BARBERIA3D = reel.duracion;
export const Barberia3DSin = armarRubro(BARBERIAS, false, datos as unknown as Datos, 'barberia3d/colo/voz.wav', REEL, true).Video;
