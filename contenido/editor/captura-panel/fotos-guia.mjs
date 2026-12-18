// Las pantallas del panel que muestran la guía (/guia), la guía del revendedor y la landing /fabricar (13/11/2026,
// Pedro: las de antes eran del 4/11, viejas y mal hechas). Mismo panel de verdad con datos de ejemplo que grabar.mjs,
// pero en fotos fijas de 720 × 1280 como las de antes (así no cambia ningún diseño de la guía): arriba la barra de
// estado del celular y en el panel la pastilla "DATOS DE EJEMPLO".
// Uso (con mock.mjs y next dev de qr/ prendidos, como dice grabar.mjs):
//   node captura-panel/mock.mjs                                   y  node captura-panel/fotos-guia.mjs <carpeta>
//   KIND=revendedor PAIS=AR node captura-panel/mock.mjs           y  node captura-panel/fotos-guia.mjs <carpeta> rev
// Deja <carpeta>/<nombre>.png (con "rev": rev-<nombre>.png). Entre una corrida y otra, reiniciar mock.mjs (la tarjeta
// de ejemplo queda activada).
import fs from 'node:fs';
import {abrir} from './cdp.mjs';

const [SALIDA, MODO] = process.argv.slice(2);
if (!SALIDA) throw new Error('Uso: node fotos-guia.mjs <carpeta> [rev]');
fs.mkdirSync(SALIDA, {recursive: true});
const REV = MODO === 'rev';
const NEGOCIOS = REV
  ? [
      {id: 'ChIJdemoEsquina', name: 'Café La Esquina', address: 'Av. Maipú 1234, Olivos, Provincia de Buenos Aires'},
      {id: 'ChIJdemoEsquina2', name: 'Café La Esquina', address: 'Av. Santa Fe 3021, CABA'},
      {id: 'ChIJdemoEsquina3', name: 'La Esquina Café Bar', address: 'Mitre 455, San Isidro, Provincia de Buenos Aires'},
    ]
  : [
      {id: 'ChIJdemoEsquina', name: 'Café La Esquina', address: 'Av. Álvaro Obregón 120, Roma Nte., Ciudad de México'},
      {id: 'ChIJdemoEsquina2', name: 'Café La Esquina Condesa', address: 'Av. Tamaulipas 45, Condesa, Ciudad de México'},
      {id: 'ChIJdemoEsquina3', name: 'La Esquina Café Bar', address: 'Insurgentes Sur 1602, Benito Juárez, Ciudad de México'},
    ];
const ANCHO = 390, ALTO = 646; // 390 × 693 con la barra de estado de 47: 9:16
const b = await abrir({ancho: ANCHO, alto: ALTO, mocks: {'*/api/negocios*': {ok: true, results: NEGOCIOS}, '*/api/reviews*': {ok: true}}});
const espera = b.espera;

const SESION = (await b.c('Network.getCookies', {urls: ['http://localhost:3100']})).cookies.find((c) => c.name === 'sb-127-auth-token');
async function sinSesion() {
  await b.c('Network.deleteCookies', {name: 'sb-127-auth-token', domain: 'localhost', path: '/'});
}
async function conSesion() {
  await b.c('Network.setCookie', {name: SESION.name, value: SESION.value, domain: 'localhost', path: '/'});
}
// el centro de un botón o campo por su texto (el más chico que lo tiene)
async function donde(q, sel = 'a,button,input,textarea,label,span,div,h1,h2,h3') {
  return b.evaluar(`(() => {
    const e = [...document.querySelectorAll(${JSON.stringify(sel)})].filter((e) => (e.innerText || e.placeholder || '').includes(${JSON.stringify(q)}) && e.getBoundingClientRect().width > 0)
      .sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height)[0];
    if (!e) return null;
    e.scrollIntoView({block: 'center'});
    const r = e.getBoundingClientRect();
    return {x: r.left + r.width / 2, y: r.top + r.height / 2};
  })()`);
}
async function tocar(q, sel) {
  const p = await donde(q, sel);
  if (!p) throw new Error('No encontré ' + q);
  await espera(250);
  await b.tocar(p.x, p.y);
}
// deja el título pedido arriba de la pantalla (debajo de la barra del panel)
async function arriba(q, margen = 70) {
  await b.evaluar(`(() => { const e = [...document.querySelectorAll('h1,h2,h3')].find((e) => e.innerText.includes(${JSON.stringify(q)})); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - ${margen}); })()`);
  await espera(700);
}
async function escribir(t) {
  for (const ch of t) {
    await b.escribir(ch);
    await espera(60);
  }
}
// la foto: la pantalla tal cual; al final (componer) se le pone la barra de estado y, en el panel, la pastilla
const FOTOS = [];
async function foto(nombre, {pastilla = true} = {}) {
  await espera(600);
  const r = await b.c('Page.captureScreenshot', {format: 'png'});
  FOTOS.push({nombre, pastilla, data: r.data});
  console.log('foto', nombre, location0, await b.evaluar('scrollY'));
}
async function componer({nombre, pastilla, data}) {
  const r = {data};
  const html = `<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;width:360px;height:640px;overflow:hidden;font-family:-apple-system,'Segoe UI',Inter,Arial,sans-serif">
    <div id="e" style="height:43.4px;display:flex;align-items:center;justify-content:space-between;padding:4px 26px 0;box-sizing:border-box;font-weight:600;font-size:14px">
      <span>9:41</span><span style="display:flex;gap:5px;align-items:center"><span style="display:flex;align-items:flex-end;gap:1.5px">${[4, 6.5, 9, 11.5].map((h) => `<i style="display:block;width:3px;height:${h}px;border-radius:1px;background:currentColor"></i>`).join('')}</span>
      <span style="width:22px;height:10.5px;border-radius:3px;border:1.2px solid currentColor;padding:1.3px;display:flex;box-sizing:border-box"><i style="flex:1;border-radius:1.5px;background:currentColor"></i></span></span></div>
    <div style="position:relative;width:360px;height:596.6px;overflow:hidden"><img id="p" src="data:image/png;base64,${r.data}" style="width:360px;height:596.3px;display:block">
    ${pastilla ? `<span style="position:absolute;top:16px;left:61%;transform:translateX(-50%);font-weight:800;font-size:9.5px;letter-spacing:1.2px;color:#3a2a08;background:#DDA850;padding:3px 9px;border-radius:20px">DATOS DE EJEMPLO</span>` : ''}</div>
    <script>
      const i = document.getElementById('p');
      i.onload = () => { const c = document.createElement('canvas'); c.width = 4; c.height = 4; const x = c.getContext('2d'); x.drawImage(i, 4, 4, 4, 4, 0, 0, 4, 4);
        const [r, g, b] = x.getImageData(1, 1, 1, 1).data; const e = document.getElementById('e'); e.style.background = 'rgb(' + r + ',' + g + ',' + b + ')';
        e.style.color = r + g + b > 380 ? '#111' : '#f2f0ea'; document.title = 'listo'; };
    </script></body></html>`;
  await b.c('Emulation.setDeviceMetricsOverride', {width: 360, height: 640, deviceScaleFactor: 2, mobile: true});
  await b.c('Page.navigate', {url: 'about:blank'});
  await espera(300);
  await b.evaluar(`document.open(); document.write(${JSON.stringify(html)}); document.close(); 1`);
  for (let k = 0; k < 40 && (await b.evaluar('document.title')) !== 'listo'; k++) await espera(100);
  const f = await b.c('Page.captureScreenshot', {format: 'png'});
  fs.writeFileSync(`${SALIDA}/${REV ? 'rev-' : ''}${nombre}.png`, Buffer.from(f.data, 'base64'));
}
let location0 = '';
async function ir(r, extra = 2500) {
  location0 = r;
  await b.ir(r, {extra});
}

// ---------- las pantallas ----------
await sinSesion();
await ir('/login', 1500);
await tocar('', 'input[type=email]').catch(async () => tocar('Mail'));
await escribir('vos@ejemplo.com');
const pass = await donde('', 'input[type=password]');
if (pass) {
  await b.tocar(pass.x, pass.y);
  await escribir('ejemplo123');
}
await b.evaluar('scrollTo(0,0)');
await foto('login', {pastilla: false});
await ir('/p/m8x2a5d', 1500);
await foto('cartel-sin-activar', {pastilla: false});
await conSesion();

await ir('/panel', 3500);
await foto('panel-inicio');
await arriba('Tus clientes', 64);
await foto('panel-clientes');

await ir('/panel/carteles/k7m2x9a', 3000);
await foto('ficha-usos');
await arriba('Reseñas', 64);
await b.evaluar(`(() => { const e = [...document.querySelectorAll('span,h2,h3,p')].find((e) => e.innerText.trim() === 'Reseñas'); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 110); })()`);
await foto('ficha-resenas');
await tocar('Armar el mensaje', 'button');
await espera(800);
await arriba('Avisarle al cliente', 64);
await foto('ficha-mensaje');

await ir('/panel/carteles/k7m2x9a', 2500);
await tocar('Editar cartel', 'button');
await espera(900);
await tocar('Cambiar', 'button');
await espera(900);
await b.evaluar(`(() => { const e = [...document.querySelectorAll('h2,h3,p,div')].find((e) => e.innerText.trim().startsWith('Editar cartel') && e.getBoundingClientRect().height < 40); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 90); })()`);
await foto('cambiar-link');

await ir('/panel/carteles/m8x2a5d', 2500);
await foto('ficha-chip');
await arriba('Activarlo', 64);
await tocar('Escribí el nombre del negocio', 'input');
await escribir('Café La Esq');
await espera(1500);
await arriba('Activarlo', 64);
await foto('activar-formulario');
await tocar(NEGOCIOS[0].address.slice(0, 14));
await espera(700);
await tocar('Activar', 'button');
// espera el aviso "Activado" y que la ficha termine de aparecer
for (let k = 0; k < 60 && !(await b.evaluar("document.body.innerText.includes('Activado.')")); k++) await espera(100);
await b.evaluar('scrollTo(0,0)');
await espera(900);
await foto('activar-listo');
for (const f of FOTOS) await componer(f);
await b.cerrar();
