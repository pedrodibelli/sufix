// Graba sufix.com.ar EN VIVO como un celular, para los videos de Sufix (19/11/2026). Nada de lo que se toca llega a la
// base: todo pedido que manda datos (POST: el registro del contacto, la apertura del pop-up, las métricas) y todo link
// a WhatsApp se cortan en el navegador, así la grabación no suma contactos falsos ni le escribe a nadie. Los botones de
// la web ya toleran que esos pedidos fallen (.catch). Las fotos, los nombres y las descripciones de los técnicos van
// borrosos (sin su permiso no se muestran, regla 3 de contenido/CLAUDE.md).
// Uso: node captura-panel/sufix.mjs foto <ruta> <archivo.png>   ·   node captura-panel/sufix.mjs <grabación> (ver GRABS)
// Deja public/<video>/grab/<nombre>.mp4 + .json (los toques), como grabar.mjs.
process.env.CAP_BASE ??= 'https://sufix.com.ar';
const {abrir} = await import('./cdp.mjs');
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const BORROSO = [
  '.card > a > div:first-child > :first-child', // la foto o las iniciales
  '.card .text-\\[15px\\]', // el nombre
  '.card .line-clamp-2', // la descripción (a veces trae nombre o teléfono)
].join(',');
const CSS = `${BORROSO} { filter: blur(7px) !important; } .cap-borroso { filter: blur(7px) !important; }`;

const b = await abrir({cssExtra: CSS});
await b.c('Fetch.enable', {patterns: [{urlPattern: '*', requestStage: 'Request'}]});
const cortados = [];
b.oir(async (m) => {
  if (m.method !== 'Fetch.requestPaused') return;
  const {request, requestId} = m.params;
  const cortar = request.method !== 'GET' || /wa\.me|whatsapp\.com/.test(request.url);
  if (cortar) cortados.push(`${request.method} ${request.url.slice(0, 80)}`);
  await b.enviar(cortar ? 'Fetch.failRequest' : 'Fetch.continueRequest', cortar ? {requestId, errorReason: 'BlockedByClient'} : {requestId}).catch(() => {});
});
// ningún link a WhatsApp navega (el toque igual se ve y el pop-up igual se abre)
await b.c('Page.addScriptToEvaluateOnNewDocument', {
  source: `document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href*="wa.me"]'); if (a) e.preventDefault(); }, true);`,
});

// el centro del elemento visible más chico que tiene ese texto (o ese selector), en px de la pantalla
async function donde(q, {css = null, sel = 'a,button,[role=button],[role=option],li,input,label,span,div'} = {}) {
  return b.evaluar(`(() => {
    const todos = ${css ? `[...document.querySelectorAll(${JSON.stringify(css)})]` : `[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e) => (e.innerText || e.placeholder || '').trim() === ${JSON.stringify(q)} || (e.innerText || '').trim().startsWith(${JSON.stringify(q)}))`};
    const vis = todos.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; }).sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);
    const e = vis[0];
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return {x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2)};
  })()`);
}
async function tocar(t, q, op) {
  const p = await donde(q, op);
  if (!p) throw new Error('No encontré ' + q);
  await t(p.x, p.y);
  return p;
}
const visibles = () => b.evaluar(`[...document.querySelectorAll('button,a,[role=button],[role=option],li,input,h1,h2')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight && r.bottom > 0; }).map((e) => { const r = e.getBoundingClientRect(); return [e.tagName, (e.innerText || e.placeholder || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 30), Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; })`);

const GRABS = {
  // vos-yo (19/11/2026): la home, Plomería, Palermo, las estrellas de Google de la primera tarjeta y su botón de WhatsApp
  async busco() {
    const S = path.join(RAIZ, 'public', 'vos-yo', 'grab');
    fs.mkdirSync(S, {recursive: true});
    await b.ir('/', {extra: 2500});
    return b.grabar(`${S}/busco`, async ({tocar: t, marca}) => {
      await b.espera(900);
      await tocar(t, 'Oficio', {sel: 'button'});
      await b.espera(700);
      await tocar(t, 'Plomería', {sel: 'button'});
      marca('plomeria');
      await b.espera(800);
      await tocar(t, 'Zona', {sel: 'button'});
      await b.espera(700);
      await tocar(t, 'Palermo', {sel: 'button'});
      marca('palermo');
      await b.espera(900);
      await b.deslizar(-330, {velocidad: 1100});
      marca('tarjeta');
      await b.espera(1600);
      await tocar(t, 'Contactar por WhatsApp', {sel: 'a,button'});
      marca('contactar');
      await b.espera(1500);
    });
  },
};

const [modo, ...resto] = process.argv.slice(2);
try {
  if (GRABS[modo]) console.log(modo, JSON.stringify(await GRABS[modo]()));
  if (modo === 'explorar') {
    // pasos separados por coma: "toque:Oficio,foto,toque:Plomería,bajar:300,foto"
    const dir = resto[1];
    await b.ir(resto[0] ?? '/', {extra: 2500});
    let n = 0;
    for (const paso of resto[2].split(',')) {
      const [que, arg] = paso.split(':');
      if (que === 'toque') await tocar(b.tocar.bind(b), arg);
      if (que === 'bajar') await b.deslizar(-Number(arg));
      if (que === 'escribir') await b.escribir(arg);
      if (que === 'foto') { await b.foto(`${dir}/paso${++n}.png`); console.log(`paso${n}`, JSON.stringify(await visibles())); }
      await b.espera(900);
    }
  }
  if (modo === 'foto') {
    const [ruta, archivo] = resto;
    await b.ir(ruta, {extra: 2500});
    await b.foto(archivo);
    console.log(JSON.stringify(await b.evaluar(`[...document.querySelectorAll('button,a,[role=button],input,h1,h2')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight && r.bottom > 0; }).map((e) => { const r = e.getBoundingClientRect(); return [e.tagName, (e.innerText || e.placeholder || e.getAttribute('aria-label') || '').trim().slice(0, 40), Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; })`)));
  }
} finally {
  if (cortados.length) console.log('cortados:', cortados.join(' | '));
  await b.cerrar();
}
