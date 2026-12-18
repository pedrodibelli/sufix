// La tienda de verdad (coloznfc.com) grabada de hoy en un celular, para "El trato" (18/11/2026). Es la web pública:
// no hace falta el mock ni next dev. Uso: node captura-panel/tienda.mjs foto | grabar | tira (el celu) | compu (la primera pantalla en la compu) | celu (con la barra de Comprar, Día 5)
// Deja public/reto4/web.mp4 (+ .json con los tiempos) o out/tienda-completa.png para mirar la página entera.
import fs from 'node:fs';
import {abrir} from './cdp.mjs';
const que = process.argv[2] || 'foto';
const b = await abrir(que === 'tira' ? {alto: 3000, escala: 2} : que === 'compu' ? {ancho: 1440, alto: 900, escala: 1.5, movil: false} : {});
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
await b.c('Page.navigate', {url: 'https://coloznfc.com/'});
await espera(6000);
// sin el cartel de cookies ni el botón flotante de WhatsApp, si los hay
await b.evaluar(`document.querySelectorAll('[class*=cookie],[id*=cookie],.wa-float,.sticky-buy,.sticky-wa').forEach(e=>e.style.setProperty('display','none','important'))`).catch(() => {});
if (que === 'tira') {
  // la página de arriba hasta la galería de clientes, en un celular muy alto (así carga todo y la barra de arriba sale una vez)
  fs.mkdirSync('public/reto4', {recursive: true});
  await espera(6000);
  await b.foto('public/reto4/web-tira.png');
  const y = await b.evaluar(`(() => { const e = document.querySelector('#videos-title'); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : -1; })()`);
  console.log('galeria en', y);
} else if (que === 'compu') {
  // la tienda en la compu, la primera pantalla (para la computadora del Día 4)
  fs.mkdirSync('public/reto4', {recursive: true});
  await espera(4000);
  await b.foto('public/reto4/web-compu.png');
} else if (que === 'celu') {
  // la tienda en el celu con la barra de "Comprar" fija abajo (para el Día 5): baja hasta que aparece
  fs.mkdirSync('public/reto5', {recursive: true});
  await b.evaluar(`document.querySelectorAll('.wa-float').forEach(e=>e.style.setProperty('display','none','important'));document.querySelectorAll('.sticky-buy').forEach(e=>e.style.removeProperty('display'))`);
  await b.evaluar('window.scrollTo(0, 1500)');
  await espera(2500);
  await b.evaluar(`document.querySelectorAll('.sticky-buy').forEach(e=>{e.style.removeProperty('display');e.classList.add('show')})`);
  await espera(800);
  await b.foto('public/reto5/web-celu.png');
} else if (que === 'foto') {
  fs.mkdirSync('out', {recursive: true});
  await b.foto('out/tienda-completa.png', {completa: true});
} else {
  fs.mkdirSync('public/reto4', {recursive: true});
  const ir = (sel) => b.evaluar(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); return e ? e.getBoundingClientRect().top + scrollY - 90 : 0; })()`);
  const r = await b.grabar('public/reto4/web', async ({marca}) => {
    await espera(2200);
    marca('galeria');
    const y1 = await ir('#videos-title');
    await b.deslizar(y1 - (await b.evaluar('scrollY')), {velocidad: 1300});
    await espera(2400);
  });
  console.log(r);
}
await b.cerrar();
