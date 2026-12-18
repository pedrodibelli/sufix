// Grabaciones del panel y la guía DE HOY para los anuncios (13/11/2026, Pedro: "cada vez que mostrás una pantalla de mi
// sistema, es viejo… dejá de reutilizar cosas que estén mal"). El panel de verdad (qr/) corre en la compu contra un
// Supabase de mentira con datos de ejemplo (mock.mjs): nada toca la base ni muestra clientes reales. Chrome sin ventana
// lo maneja como un celular (cdp.mjs) y graba cada pantalla con sus toques. Deja public/gl/grab/<nombre>.mp4 (390 × 798
// a 3x) y <nombre>.json (cada toque con su segundo y su lugar), que usa Grabacion de src/videos/gl/escenas.tsx.
// Cómo se corre (tres consolas):
//   1. node captura-panel/mock.mjs
//   2. en qr/: NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 NEXT_PUBLIC_SUPABASE_ANON_KEY=demo
//      NEXT_PUBLIC_SITE_URL=https://q.coloznfc.com GUIA_ABIERTA=1 npx next dev -p 3100
//   3. node captura-panel/grabar.mjs [guia inicio ficha activar mensaje disenos]  (sin nombres, todas)
// Después de grabar "activar", reiniciar mock.mjs (la tarjeta de ejemplo queda activada). Si cambia el menú de diseños,
// bajar disenos.json de nuevo: supabase db query --linked "select public.guia_disenos()" (desde qr/).
// En la guía, lo que explica cómo se fabrica va borroso (CSS de abajo): en los anuncios solo se leen los títulos.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {abrir} from './cdp.mjs';
const S = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'gl', 'grab');
fs.mkdirSync(S, {recursive: true});
const quiero = process.argv.slice(2);

const NEGOCIOS = {
  ok: true,
  results: [
    {id: 'ChIJdemoEsquina', name: 'Café La Esquina', address: 'Av. Álvaro Obregón 120, Roma Nte., Ciudad de México'},
    {id: 'ChIJdemoEsquina2', name: 'Café La Esquina Condesa', address: 'Av. Tamaulipas 45, Condesa, Ciudad de México'},
    {id: 'ChIJdemoEsquina3', name: 'La Esquina Café Bar', address: 'Insurgentes Sur 1602, Benito Juárez, Ciudad de México'},
  ],
};
// en los pasos de la guía, el texto borroso y los títulos a la vista (la guía nunca se lee entera en un anuncio)
const CSS = `.gw .op-txt > span, .gw .cab-op p.sub, .gw .pieza, .gw .reglas, html.cap-paso .gw .v > :not(header), html.cap-paso .gw section.paso .col > :not(.v):not(header) { filter: blur(8px) !important; }`;
const b = await abrir({mocks: {'*/api/negocios*': NEGOCIOS, '*/api/reviews*': {ok: true}}, cssExtra: CSS});
await b.c('Page.addScriptToEvaluateOnNewDocument', {
  source: `setInterval(() => document.documentElement.classList.toggle('cap-paso', /^\\/guia\\/[^/]+\\/[^/]+\\/[^/]+/.test(location.pathname)), 50);`,
});

// el centro de lo que tiene ese texto (o ese selector), en px de la pantalla
async function donde(q, {sel = 'a,button,[role=button],input,textarea,h1,h2,h3,label,span,div', css = null, n = 0} = {}) {
  return b.evaluar(`(() => {
    const todos = ${css ? `[...document.querySelectorAll(${JSON.stringify(css)})]` : `[...document.querySelectorAll(${JSON.stringify(sel)})].filter((e) => (e.innerText || e.placeholder || '').trim().includes(${JSON.stringify(q)}))`};
    // el más chico que lo contiene
    const vis = todos.filter((e) => e.getBoundingClientRect().width > 0).sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);
    const e = ${css ? `todos.filter((e) => e.getBoundingClientRect().width > 0)[${n}]` : 'vis[0]'};
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return {x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top, h: r.height};
  })()`);
}
// lo trae a la pantalla con el dedo (si hace falta) y lo toca
async function tocar(t, q, op = {}) {
  let p = await donde(q, op);
  if (!p) throw new Error('No encontré ' + q);
  const meta = op.a ?? 430;
  if (p.y < 120 || p.y > 700) {
    await b.deslizar(-(p.y - meta), {velocidad: op.velocidad ?? 1400});
    await b.espera(350);
    p = await donde(q, op);
  }
  if (p.y < 60 || p.y > 760) {
    await b.evaluar(`window.scrollBy(0, ${p.y - meta})`);
    await b.espera(300);
    p = await donde(q, op);
  }
  await t(p.x, p.y);
  return p;
}
async function irArriba(q, margen = 70) {
  await b.evaluar(`(() => { const e = [...document.querySelectorAll('h1,h2,h3')].find((e) => e.innerText.includes(${JSON.stringify(q)})); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - ${margen}); })()`);
  await b.espera(500);
}
async function escribir(texto, ms = 75) {
  for (const ch of texto) {
    await b.escribir(ch);
    await b.espera(ms);
  }
}

const GRABS = {
  // la guía de hoy: el inicio, las tres opciones, una, con sistema, la lista de pasos y dos pasos
  async guia() {
    await b.ir('/guia', {extra: 1500});
    await b.evaluar('scrollTo(0,0)');
    return b.grabar(`${S}/guia`, async ({tocar: t, marca}) => {
      await b.espera(900);
      await b.deslizar(-620, {velocidad: 1500});
      await b.espera(700);
      await tocar(t, '', {css: 'a[href="/guia/pvc"]'});
      await b.espera(1500);
      await b.deslizar(-500, {velocidad: 1500});
      await b.espera(600);
      await tocar(t, '', {css: 'a[href="/guia/pvc/con-sistema"]'});
      await b.espera(1500);
      await b.deslizar(-560, {velocidad: 1500});
      await b.espera(900);
      await tocar(t, '', {css: 'a[href^="/guia/pvc/con-sistema/"]'});
      await b.espera(1400);
      marca('paso1');
      await b.deslizar(-500, {velocidad: 1500});
      await b.espera(800);
    });
  },
  // el inicio del panel: los números que suben, el mapa y los clientes con sus reseñas
  async inicio() {
    await b.ir('/panel/carteles', {extra: 1500});
    return b.grabar(`${S}/inicio`, async ({marca}) => {
      await b.ir('/panel', {extra: 1700});
      marca('baja');
      await b.deslizar(-560, {velocidad: 1300});
      await b.espera(900);
      await b.deslizar(-600, {velocidad: 1300});
      await b.espera(900);
      await b.deslizar(-560, {velocidad: 1300});
      await b.espera(1000);
    });
  },
  // la ficha de una tarjeta: escaneos, toques, reseñas y el gráfico de cada día
  async ficha() {
    await b.ir('/panel/carteles', {extra: 1500});
    return b.grabar(`${S}/ficha`, async ({tocar: t, marca}) => {
      await b.espera(500);
      await tocar(t, 'Café La Esquina', {sel: 'a'});
      await b.espera(2300);
      marca('baja');
      await b.deslizar(-520, {velocidad: 1200});
      await b.espera(900);
      await tocar(t, '90 días', {sel: 'button'});
      await b.espera(1200);
    });
  },
  // activar una tarjeta: buscar el negocio, elegirlo y guardar
  async activar() {
    await b.ir('/panel/carteles/m8x2a5d', {extra: 1500});
    await irArriba('Activarlo', 64);
    return b.grabar(`${S}/activar`, async ({tocar: t, marca}) => {
      await b.espera(500);
      await tocar(t, 'Escribí el nombre del negocio', {css: 'input[placeholder="Escribí el nombre del negocio"]'});
      await b.espera(250);
      marca('escribe');
      await escribir('Café La Esq', 80);
      await b.espera(1100);
      await tocar(t, 'Av. Álvaro Obregón');
      await b.espera(700);
      await tocar(t, 'Activar', {sel: 'button', a: 560});
      marca('guardado');
      await b.espera(900);
      await b.deslizar(await b.evaluar('scrollY'), {velocidad: 2200});
      await b.espera(2200);
    });
  },
  // el mensaje para el dueño: se arma solo con sus números
  async mensaje() {
    await b.ir('/panel/carteles/k7m2x9a', {extra: 2500});
    await irArriba('Avisarle al cliente', 90);
    return b.grabar(`${S}/mensaje`, async ({tocar: t, marca}) => {
      await b.espera(600);
      await tocar(t, 'Armar el mensaje', {sel: 'button'});
      marca('armado');
      await b.espera(2200);
      await tocar(t, 'Copiar mensaje', {sel: 'button'});
      await b.espera(1500);
    });
  },
  // los 64 diseños: los 4 idiomas y los 6 colores
  async disenos() {
    await b.ir('/panel/shop', {extra: 2500});
    await irArriba('Elegí tus', 40);
    for (const q of ['English', 'Bilingüe', 'España', 'Español']) { for (let k = 0; k < 6; k++) { await b.evaluar(`document.querySelectorAll('[role=radiogroup] button')[${k}]?.click()`); await b.espera(120); } await b.evaluar(`[...document.querySelectorAll('button')].find((e) => e.innerText.includes('${q}'))?.click()`); await b.espera(900); }
    await b.evaluar(`document.querySelectorAll('[role=radiogroup] button')[0]?.click()`);
    await b.espera(1200);
    return b.grabar(`${S}/disenos`, async ({tocar: t, marca}) => {
      await b.espera(500);
      for (const q of ['English', 'Bilingüe', 'España', 'Español']) {
        await tocar(t, q, {sel: 'button'});
        await b.espera(650);
      }
      marca('colores');
      for (let k = 1; k < 6; k++) {
        await tocar(t, '', {css: '[role=radiogroup] button', n: k});
        await b.espera(520);
      }
      await tocar(t, '', {css: '[role=radiogroup] button', n: 0});
      await b.espera(700);
    });
  },
};

for (const [n, f] of Object.entries(GRABS)) {
  if (quiero.length && !quiero.includes(n)) continue;
  const r = await f();
  console.log(n, r);
}
await b.cerrar();
