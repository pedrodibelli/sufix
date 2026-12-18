// #15B · "Acompáñenme a despachar un pedido" (el primer pedido por TikTok, por Correo Argentino)
// Crudo: el video como lo unió Pedro, sin sonido. Cortes en 4.47 (exhibidor y placa), 10.97 (graba el link),
// 16.5 y 18.53 (bloquea el exhibidor y la placa), 22.57 (la caja), 24.6 (embala), 28.1 (la tarjeta),
// 30.1 (el auto) y 32.17 (el punto de Correo). Falta la voz: cuando esté, van los subtítulos y las doradas.
// La etiqueta del envío (datos de Pedro y del cliente) va desenfocada en el crudo, renglón por renglón:
//   node tapar-etiqueta.mjs 03 "0-1.9@0,560,900,910" "3.1-4.466@0,560,900,910" "30.1-32.166@520,900,300,480"
// El link en la pantalla del celu se deja a la vista (Pedro, 3/10/2026).
import type {Plan} from '../coloz/tipos';

export const v03: Plan = {
  crudo: 'crudos/03.mp4',
  duracion: 34.17,
  doradas: [],
  camara: [
    {desde: 0, hasta: 4.466, zoom: [1, 1.1], foco: [45, 58]}, // el paquete listo
    {desde: 4.466, hasta: 4.77, zoom: [1.35, 1], efecto: 'entrada'}, // el exhibidor y la placa
    {desde: 4.77, hasta: 10.966, zoom: [1, 1.1], foco: [55, 50]},
    {desde: 10.966, hasta: 11.27, zoom: [1.35, 1], efecto: 'entrada'}, // graba el link
    {desde: 11.27, hasta: 16.5, zoom: [1, 1.08], foco: [55, 62]},
    {desde: 16.5, hasta: 17.78, zoom: [1, 1.05], foco: [55, 60]},
    {desde: 17.78, hasta: 18.533, zoom: [1.05, 1.16], foco: [55, 60], efecto: 'golpe'}, // tilde: exhibidor bloqueado
    {desde: 18.533, hasta: 19.25, zoom: [1, 1.04], foco: [52, 80]},
    {desde: 19.25, hasta: 22.566, zoom: [1.04, 1.15], foco: [52, 80], efecto: 'golpe'}, // tilde: placa bloqueada
    {desde: 22.566, hasta: 22.87, zoom: [1.35, 1], efecto: 'entrada'}, // la caja
    {desde: 22.87, hasta: 24.59, zoom: [1, 1.06], foco: [50, 60]},
    {desde: 24.59, hasta: 28.09, zoom: [1, 1.1], foco: [45, 65]}, // embala
    {desde: 28.09, hasta: 30.09, zoom: [1, 1.15], foco: [30, 65], efecto: 'golpe'}, // la tarjeta
    {desde: 30.09, hasta: 30.39, zoom: [1.35, 1], efecto: 'entrada'}, // al Correo
    {desde: 30.39, hasta: 32.166, zoom: [1, 1.07], foco: [55, 62]},
    {desde: 32.166, hasta: 34.17, zoom: [1, 1.1], foco: [50, 58]}, // el punto de Correo
  ],
  sonidos: [
    {en: 4.4, sfx: 'zoom', vol: 0.5}, // woosh: entra con zoom al exhibidor y la placa
    {en: 10.93, sfx: 'chasquido', vol: 0.7},
    {en: 16.45, sfx: 'whoosh', vol: 0.35},
    {en: 17.78, sfx: 'ding', vol: 0.4}, // aparece el tilde
    {en: 18.48, sfx: 'whip', vol: 0.4},
    {en: 19.25, sfx: 'ding', vol: 0.4},
    {en: 22.5, sfx: 'zoom', vol: 0.45},
    {en: 24.55, sfx: 'page-turn', vol: 0.5}, // la caja
    {en: 28.06, sfx: 'chasquido', vol: 0.7}, // la tarjeta
    {en: 30.02, sfx: 'woosh-grave', vol: 0.45},
    {en: 32.1, sfx: 'whip', vol: 0.45},
  ],
  textos: [
    {desde: 32.5, hasta: 34.17, texto: '¿Querés el tuyo? 👉 *Escribime*', estilo: 'cartel'},
  ],
};
