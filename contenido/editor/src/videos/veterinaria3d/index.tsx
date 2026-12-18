// "Dos veterinarias 3D" (7/11/2026, de las ideas de Claude), con el kit de "dos locales en la misma cuadra" (../kit3d).
// El mismo esqueleto que las heladerías, con un giro: el que busca en Google no es un turista sino un vecino al que se
// le enferma el perro (camina con él, con la correa) y la cola del segundo espera con sus perros. Con la adivinanza, el
// reloj y la voz clonada de Pedro.
// La voz: node crudo-rubro.mjs veterinaria3d
// Render: npx remotion render src/index-reels.ts veterinaria3d "../Videos/Por subir/Ideas de Claude/Dos veterinarias 3D.mp4" --gl=angle
import datos from '../../../public/veterinaria3d/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {COLITA, MESAS, PLACA_MESA, VETPLUS, Veterinaria} from './veterinarias';
import {HuellaIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
export const VETERINARIAS: Rubro = {
  palabras: {
    helad: 'veterinarias', la1: 'la', primera: 'primera', helado1: 'mascota', artesanal: 'suya', buenisimo: 'atentos', espectacular: 'espectaculares',
    v23: '24', segunda: 'segunda', normal: 'normal', v600: '400', barrio: 'perro', heladeria: 'veterinaria', mejor: 'mejor', helado12: 'atencion',
    local: 'veterinaria', mesas: 'espera', llega: 'alguien',
  },
  uno: {nombre: 'Colita Feliz', nota: 4.9, resenas: 24},
  dos: {nombre: 'VetPlus', nota: 4.3, resenas: 400},
  categoria: 'Veterinaria',
  ranking: {
    busqueda: 'veterinaria', uno: ['VetPlus', 4.3, 400], antes: [['Mundo Animal', 4.0, 121], ['San Roque Vet', 4.3, 104]], local: ['Colita Feliz', 4.9, 24], despues: ['Clínica Patitas', 4.2, 83],
    nuevas: [['Vet Norte', 4.2, 77], ['Animalia', 4.0, 70], ['Mascotas+', 4.4, 62], ['Dr. Can', 4.1, 55], ['Peludos', 4.3, 49]],
  },
  busqueda: {
    texto: 'veterinaria', categoria: 'Veterinaria', Dibujo: HuellaIcono, opinion: '“Lo trataron como si fuera suyo.”',
    lista: [
      {nombre: 'VetPlus', nota: 4.3, cuantas: 400, bolas: ['#3B5BA9', '#DCE4F6'], distancia: '150 m'},
      {nombre: 'Clínica del Sol', nota: 4.4, cuantas: 287, bolas: ['#E8B04A', '#FBF0D9'], distancia: '500 m'},
      {nombre: 'Vet 24 h', nota: 4.5, cuantas: 251, bolas: ['#E8453C', '#FBE1DF'], distancia: '800 m'},
      {nombre: 'Huellas', nota: 4.2, cuantas: 210, bolas: ['#8B5A3C', '#F1E4D8'], distancia: '1 km'},
      {nombre: 'Zoo Vet', nota: 4.1, cuantas: 176, bolas: ['#3FA9F5', '#DDF0FD'], distancia: '1,2 km'},
      {nombre: 'Bigotes', nota: 4.6, cuantas: 148, bolas: ['#B566E8', '#EFE2FA'], distancia: '1,4 km'},
      {nombre: 'Mundo Animal', nota: 4.0, cuantas: 121, bolas: ['#2E7D4F', '#DDF2E4'], distancia: '1,7 km'},
      {nombre: 'San Roque Vet', nota: 4.3, cuantas: 104, bolas: ['#14A3A3', '#D6F3F3'], distancia: '2 km'},
      {nombre: 'Colita Feliz', nota: 4.9, cuantas: 24, bolas: ['#2E8B7A', '#D8F0EB'], distancia: '150 m'},
      {nombre: 'Clínica Patitas', nota: 4.2, cuantas: 83, bolas: ['#E07B39', '#FBE6D6'], distancia: '2,3 km'},
    ],
  },
  resena: {local: 'Colita Feliz', autor: 'Sofi', inicial: 'S', color: '#43A047', texto: '¡Atendieron a Toby con muchísimo amor! Gracias.'},
  claves: [['veterinarias'], ['más'], ['mascota'], ['espectaculares'], ['24'], ['normal'], ['400'], ['perro'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['atención'], ['perdiendo'], ['abajo'], ['veterinaria'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'espera'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“Lo trataron como si fuera suyo.”'], ['Tomi R.', '“Súper atentos con mi gata.”'], ['Luli G.', '“Los mejores veterinarios.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Cumplen.”', estrellas: 3},
  llega: '🐶 Se le enfermó el perro',
  bueno: '✓ Atención 10/10',
  opinionBuena: '“Lo trataron como si fuera suyo.”',
  primeroEnGoogle: '📍 VetPlus, 1º en Google',
  resenas: [
    ['¡Los mejores!', 1, 2], ['Súper amorosos 🐶', -8.5, 2.6], ['10 de 10 🐾', -2.5, 7], ['Salvaron a mi gato', -7, 9.5],
    ['Muy profesionales', 1, 11], ['¡Qué atención!', -6.5, 12.5], ['Volvemos siempre', -1.5, 16], ['Lo mejor del barrio', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Veterinaria, uno: COLITA, dos: VETPLUS, perro: true}),
  mesas: MESAS,
  placaMesa: PLACA_MESA,
  cola: [6, 8],
};

const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(VETERINARIAS, false, datos as unknown as Datos, 'veterinaria3d/colo/voz.wav', REEL);
export const Veterinaria3D = reel.Video;
export const DURACION_VETERINARIA3D = reel.duracion;
export const Veterinaria3DSin = armarRubro(VETERINARIAS, false, datos as unknown as Datos, 'veterinaria3d/colo/voz.wav', REEL, true).Video;
