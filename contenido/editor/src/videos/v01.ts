// #1 · "Vi esto en TikTok y hoy lo fabrico yo" (Cómo armé mi negocio · Parte 1)
// Crudo: el video como lo editó Pedro, sin subtítulos. Cortes en 5.37 (caja), 9.07 (placas) y 13.2 (demo).
import type {Plan} from '../coloz/tipos';

export const v01: Plan = {
  crudo: 'crudos/01.mp4',
  duracion: 25.46,
  subsAlturas: [{desde: 0, hasta: 5.37, y: 250}], // arriba del TikTok que señala: abajo tapaban el dedo
  doradas: ['negocios', 'NFC', 'TikTok', 'Argentina', '50', 'increíbles', 'perfectas', 'Mañana', 'vender', 'poder', 'comentarios'],
  camara: [
    {desde: 0, hasta: 2.94, zoom: [1, 1.06], foco: [45, 45]},
    {desde: 2.94, hasta: 5.37, zoom: [1.06, 1.16], foco: [40, 40], efecto: 'golpe'}, // "Hoy: tarjetas NFC"
    {desde: 5.37, hasta: 5.67, zoom: [1.35, 1], efecto: 'entrada'}, // la caja
    {desde: 5.67, hasta: 8.2, zoom: [1, 1.1], foco: [60, 65]},
    {desde: 8.2, hasta: 9.07, zoom: [1.1, 1.2], foco: [60, 65], efecto: 'golpe'}, // "Argentina"
    {desde: 9.07, hasta: 9.37, zoom: [1.35, 1], efecto: 'entrada'}, // las placas
    {desde: 9.37, hasta: 11.0, zoom: [1, 1.06], foco: [50, 55]},
    {desde: 11.0, hasta: 13.2, zoom: [1.06, 1.18], foco: [50, 55], efecto: 'golpe'}, // "50 unidades"
    {desde: 13.2, hasta: 13.5, zoom: [1.35, 1], efecto: 'entrada'}, // la demo
    {desde: 13.5, hasta: 17.8, zoom: [1, 1.1], foco: [85, 60]},
    {desde: 17.8, hasta: 21.85, zoom: [1.1, 1.35], foco: [90, 58], efecto: 'golpe'}, // se abre la reseña
    {desde: 21.85, hasta: 25.46, zoom: [1.35, 1], foco: [90, 58], efecto: 'golpe'}, // "¿Qué dicen?": zoom out
  ],
  sonidos: [
    {en: 5.3, sfx: 'zoom', vol: 0.5}, // woosh: entra con zoom a la caja
    {en: 9.0, sfx: 'whip', vol: 0.45}, // latigazo: el corte a las placas (elegido por Pedro entre 3)
    {en: 11.0, sfx: 'vine-boom', vol: 0.3},
    {en: 13.17, sfx: 'chasquido', vol: 0.7}, // cambio de plano
    {en: 15.85, sfx: 'mouse-click', vol: 0.6},
    {en: 17.8, sfx: 'ding', vol: 0.4},
    {en: 21.8, sfx: 'zoom', vol: 0.45}, // woosh del zoom out
  ],
  textos: [
    {desde: 23.6, hasta: 25.46, texto: 'Mañana salgo a vender 👉 *Seguime*', estilo: 'cartel'},
  ],
};
