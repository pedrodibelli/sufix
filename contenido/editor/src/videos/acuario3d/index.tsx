// "Dos acuarios 3D" (7/11/2026), con el kit de "dos locales en la misma cuadra" (../kit3d). Pedro tiene un contacto, el
// mayorista de peces de un amigo de su papá, que les vende a cientos de acuarios y puede mandarles el video. Mismo
// guion que el #07 cambiado a acuarios, con la adivinanza y el reloj, y la voz clonada de Pedro, que también dice el
// pedido del final: "Comentá NFC y te paso los precios" (TikTok e Instagram) o "Entrá a coloznfc.com y pedí la tuya"
// (para que el mayorista lo mande por WhatsApp, donde nadie comenta).
// La voz: node crudo-rubro.mjs acuario3d, node crudo-rubro.mjs acuario3d-wa y node crudo-rubro.mjs final acuario3d acuario3d-wa
// Render: npx remotion render src/index-reels.ts acuario3d "../Videos/Por subir/TikTok/Dos acuarios 3D.mp4" --gl=angle
import datosReel from '../../../public/acuario3d/colo/datos.json';
import datosWa from '../../../public/acuario3d-wa/colo/datos.json';
import {armarRubro, type Datos, type Final, type Rubro} from '../kit3d/motor';
import {crearEscena} from '../kit3d/escena';
import {AGUAVIVA, Acuario, PECELAND, PEDESTALES, PLACA_PEDESTAL} from './acuarios';
import {PezIcono} from './iconos';

// todo inventado, con "EJEMPLO" en las fichas
export const ACUARIOS: Rubro = {
  palabras: {
    helad: 'acuarios', la1: 'el', primera: 'primero', helado1: 'peces', artesanal: 'naturales', buenisimo: 'dueno', espectacular: 'asesora',
    v23: '18', segunda: 'segundo', normal: 'comunes', v600: '500', barrio: 'pecera', heladeria: 'acuario', mejor: 'mejores', helado12: 'peces',
    local: 'acuario', mesas: 'peceras',
  },
  uno: {nombre: 'Aguaviva', nota: 4.9, resenas: 18},
  dos: {nombre: 'Peceland', nota: 4.3, resenas: 500},
  categoria: 'Acuario',
  ranking: {
    busqueda: 'acuario', uno: ['Peceland', 4.3, 500], antes: [['Plancton', 4.0, 152], ['Ondina', 4.3, 121]], local: ['Aguaviva', 4.9, 18], despues: ['Neón', 4.2, 88],
    nuevas: [['Aquamundo', 4.2, 84], ['Discus Club', 4.0, 77], ['Pez Feliz', 4.4, 69], ['Mar Adentro', 4.1, 61], ['Acuario Sur', 4.3, 54]],
  },
  busqueda: {
    texto: 'acuario', categoria: 'Acuario', Dibujo: PezIcono, opinion: '“Los peces más sanos que vi.”',
    lista: [
      {nombre: 'Peceland', nota: 4.3, cuantas: 500, bolas: ['#2F6BFF', '#FFD23F'], distancia: '150 m'},
      {nombre: 'Arrecife', nota: 4.4, cuantas: 342, bolas: ['#E8453C', '#FFFFFF'], distancia: '700 m'},
      {nombre: 'Coralina', nota: 4.5, cuantas: 311, bolas: ['#FF9EC4', '#FFFFFF'], distancia: '900 m'},
      {nombre: 'Burbujas', nota: 4.2, cuantas: 264, bolas: ['#FFD23F', '#3FA9F5'], distancia: '1,2 km'},
      {nombre: 'Nautilus', nota: 4.1, cuantas: 219, bolas: ['#B566E8', '#FFD23F'], distancia: '1,4 km'},
      {nombre: 'Laguna Azul', nota: 4.6, cuantas: 187, bolas: ['#3FA9F5', '#FFFFFF'], distancia: '1,7 km'},
      {nombre: 'Plancton', nota: 4.0, cuantas: 152, bolas: ['#7CE07A', '#2F6BFF'], distancia: '1,9 km'},
      {nombre: 'Ondina', nota: 4.3, cuantas: 121, bolas: ['#FF7A1A', '#2F2F2F'], distancia: '2,1 km'},
      {nombre: 'Aguaviva', nota: 4.9, cuantas: 18, bolas: ['#FF7A1A', '#FFFFFF'], distancia: '150 m'},
      {nombre: 'Neón', nota: 4.2, cuantas: 88, bolas: ['#3FD0F5', '#E8453C'], distancia: '2,5 km'},
    ],
  },
  resena: {local: 'Aguaviva', autor: 'Martín', inicial: 'M', color: '#1A73E8', texto: '¡Me asesoraron re bien! Volvemos seguro.'},
  claves: [['acuarios'], ['más'], ['sanos'], ['nadie'], ['18'], ['comunes'], ['500'], ['pecera'], ['Google'], ['primero'], ['confianza'], ['spoiler'],
    ['peces'], ['perdiendo'], ['abajo'], ['acuario'], ['problema'], ['esto'], ['tarjetita'], ['mostrador', 'peceras'], ['celular'], ['reseña'], ['sencillo', 'barato'], ['negocio']],
  opiniones: [['Caro M.', '“Los peces más sanos que vi.”'], ['Tomi R.', '“Te asesora como nadie.”'], ['Luli G.', '“Mis peces duran años.”']],
  normal: {autor: 'Nico P.', texto: '“Normal. Tienen de todo.”', estrellas: 3},
  llega: '🐠 Su primera pecera',
  bueno: '✓ Peces sanos 10/10',
  opinionBuena: '“Los peces más sanos que vi.”',
  primeroEnGoogle: '📍 Peceland, 1º en Google',
  resenas: [
    ['¡Peces sanísimos!', 1, 2], ['Te asesoran de 10', -8.5, 2.6], ['Mi primera pecera 🐠', -2.5, 7], ['Las plantas, un lujo', -7, 9.5],
    ['Súper atentos', 1, 11], ['10 de 10 🐟', -6.5, 12.5], ['Volvemos seguro', -1.5, 16], ['El mejor de la zona', -4.5, 17.5],
  ],
  Escena: crearEscena({Local: Acuario, uno: AGUAVIVA, dos: PECELAND, valija: false}),
  mesas: PEDESTALES,
  placaMesa: PLACA_PEDESTAL,
};

// TikTok (Instagram sale de este con instagram.mjs), la de WhatsApp para el mayorista y la de sin adivinanza
const REEL: Final = {pildora: 'Comentá NFC', bajada: 'y te paso los precios.'};
const reel = armarRubro(ACUARIOS, false, datosReel as unknown as Datos, 'acuario3d/colo/voz.wav', REEL);
export const Acuario3D = reel.Video;
export const DURACION_ACUARIO3D = reel.duracion;
const wa = armarRubro(ACUARIOS, false, datosWa as unknown as Datos, 'acuario3d-wa/colo/voz.wav', {pildora: 'coloznfc.com', bajada: 'y pedí la tuya.'});
export const Acuario3DWa = wa.Video;
export const DURACION_ACUARIO3D_WA = wa.duracion;
export const Acuario3DSin = armarRubro(ACUARIOS, false, datosReel as unknown as Datos, 'acuario3d/colo/voz.wav', REEL, true).Video;
