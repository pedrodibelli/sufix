import {continueRender, delayRender, staticFile} from 'remotion';

export const COLOR = {
  negro: '#0E0E0C',
  dorado: '#DDA850',
  doradoClaro: '#F9EFDF',
  texto: '#F2F0EA',
  verde: '#4ADE80',
  rojo: '#F0564A',
  gris: '#8E8C84',
};

export const FUENTE = 'Inter Tight';

// Las segundas letras de los títulos con dos tipografías (`par` del gancho). Todas gratuitas (Google Fonts, licencia OFL).
export const LETRAS = {
  cursiva: 'Instrument Serif',
  bloque: 'Anton',
  serif: 'Abril Fatface',
  fina: 'Archivo',
  alta: 'League Gothic',
  mano: 'Shadows Into Light',
  // la de los textos de arriba del video "Dos restaurantes" (4/11/2026), como la del video de referencia
  geo: 'Poppins',
};

const ARCHIVOS: [string, string, FontFaceDescriptors][] = [
  [FUENTE, 'inter-tight-var.woff2', {weight: '100 900'}],
  [LETRAS.cursiva, 'instrument-serif-italic.woff2', {style: 'italic'}],
  [LETRAS.bloque, 'anton.woff2', {}],
  [LETRAS.serif, 'abril-fatface.woff2', {}],
  [LETRAS.fina, 'archivo-500.woff2', {weight: '500'}],
  [LETRAS.alta, 'league-gothic.woff2', {}],
  [LETRAS.mano, 'shadows-into-light.woff2', {}],
  ...[500, 600, 700, 800].map((w): [string, string, FontFaceDescriptors] => [LETRAS.geo, `poppins-${w}.woff2`, {weight: String(w)}]),
];

let cargada = false;
export const cargarFuente = () => {
  if (cargada) return;
  cargada = true;
  for (const [nombre, archivo, datos] of ARCHIVOS) {
    const espera = delayRender(`Fuente ${nombre}`);
    const fuente = new FontFace(nombre, `url(${staticFile(`fonts/${archivo}`)}) format('woff2')`, datos);
    fuente
      .load()
      .then(() => {
        document.fonts.add(fuente);
        continueRender(espera);
      })
      .catch((err) => {
        console.error(err);
        continueRender(espera);
      });
  }
};

// Para comparar palabras sin tildes, mayúsculas ni signos.
export const normalizar = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ]/g, '');
