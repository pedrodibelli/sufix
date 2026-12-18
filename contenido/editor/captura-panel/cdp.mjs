// Chrome sin ventana manejado por CDP: un celular de 390 × 798 a 3x con la sesión de ejemplo del panel (la cookie de
// Supabase apunta a mock.mjs). Toques con eventos táctiles y scroll animado en la página (el gesto de CDP no anda sin
// ventana). grabar() junta los cuadros del screencast (~90 por segundo) en un mp4 de 30.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
// CAP_BASE=https://sufix.com.ar graba la web de Sufix en vivo (captura-panel/sufix.mjs)
export const BASE = process.env.CAP_BASE || 'http://localhost:3100';
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const b64u = (s) => Buffer.from(s).toString('base64url');
function sesion() {
  const user = {id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: 'demo@coloznfc.com', app_metadata: {provider: 'email'}, user_metadata: {}};
  const jwt = [b64u(JSON.stringify({alg: 'HS256', typ: 'JWT'})), b64u(JSON.stringify({sub: user.id, exp: 2000000000, iat: 1760000000, role: 'authenticated', aud: 'authenticated', email: user.email})), 'x'].join('.');
  const s = {access_token: jwt, token_type: 'bearer', expires_in: 3600, expires_at: 2000000000, refresh_token: 'demo', user};
  return 'base64-' + b64u(JSON.stringify(s));
}

export async function abrir({ancho = 390, alto = 798, escala = 3, mocks = {}, cssExtra = '', movil = true} = {}) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${perfil}`, '--no-first-run', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], {stdio: 'ignore'});
  let info;
  for (let i = 0; i < 50 && !info; i++) {
    await espera(200);
    info = await fetch('http://127.0.0.1:9333/json/version').then((r) => r.json()).catch(() => null);
  }
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pend = new Map();
  const oyentes = [];
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pend.has(m.id)) {
      const {ok, mal} = pend.get(m.id);
      pend.delete(m.id);
      m.error ? mal(new Error(JSON.stringify(m.error))) : ok(m.result);
    } else if (m.method) oyentes.forEach((f) => f(m));
  });
  const enviar = (method, params = {}, sessionId) =>
    new Promise((ok, mal) => {
      const n = ++id;
      pend.set(n, {ok, mal});
      ws.send(JSON.stringify({id: n, method, params, sessionId}));
    });
  const {targetId} = await enviar('Target.createTarget', {url: 'about:blank'});
  const {sessionId} = await enviar('Target.attachToTarget', {targetId, flatten: true});
  const c = (m, p) => enviar(m, p, sessionId);
  await c('Page.enable');
  await c('Network.enable');
  await c('Runtime.enable');
  await c('Emulation.setDeviceMetricsOverride', {width: ancho, height: alto, deviceScaleFactor: escala, mobile: movil});
  // movil: false = la compu (sin toques ni el navegador del iPhone)
  if (movil) {
    await c('Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
    await c('Network.setUserAgentOverride', {userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'});
  }
  await c('Emulation.setEmulatedMedia', {features: [{name: 'prefers-reduced-motion', value: 'no-preference'}]});
  await c('Network.setCookie', {name: 'sb-127-auth-token', value: sesion(), domain: 'localhost', path: '/'});
  // sin el botón de Next de la compu; css extra por página (window.__css)
  await c('Page.addScriptToEvaluateOnNewDocument', {
    source: `(() => { const poner = () => { const s = document.createElement('style'); s.id = 'cap-css'; s.textContent = 'nextjs-portal{display:none!important} ' + (${JSON.stringify(cssExtra)}); (document.head || document.documentElement).appendChild(s); }; if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner(); })();`,
  });
  // las APIs de la web que salen a Google, con respuestas de ejemplo
  const patrones = Object.keys(mocks).map((p) => ({urlPattern: p, requestStage: 'Request'}));
  if (patrones.length) await c('Fetch.enable', {patterns: patrones});
  oyentes.push(async (m) => {
    if (m.method !== 'Fetch.requestPaused' || m.sessionId !== sessionId) return;
    const clave = Object.keys(mocks).find((p) => new RegExp(p.replace(/[.?]/g, '\\$&').replace(/\*/g, '.*')).test(m.params.request.url));
    if (!clave) return; // lo que no tiene respuesta de ejemplo lo decide otro oyente (ej. el bloqueo de sufix.mjs)
    const cuerpo = typeof mocks[clave] === 'function' ? mocks[clave](m.params.request) : mocks[clave];
    await enviar('Fetch.fulfillRequest', {requestId: m.params.requestId, responseCode: 200, responseHeaders: [{name: 'Content-Type', value: 'application/json'}], body: Buffer.from(JSON.stringify(cuerpo)).toString('base64')}, sessionId).catch(() => {});
  });
  const evaluar = async (expr) => {
    const r = await c('Runtime.evaluate', {expression: expr, awaitPromise: true, returnByValue: true});
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  return {
    c,
    evaluar,
    // oír los eventos de esta pestaña (ej. Fetch.requestPaused) y responderles
    oir: (f) => oyentes.push((m) => m.sessionId === sessionId && f(m)),
    enviar: (method, params) => enviar(method, params, sessionId),
    async ir(ruta, {listo, extra = 1200} = {}) {
      const cargado = new Promise((r) => oyentes.push((m) => m.method === 'Page.loadEventFired' && m.sessionId === sessionId && r()));
      await c('Page.navigate', {url: BASE + ruta});
      await Promise.race([cargado, espera(90000)]);
      if (listo) for (let i = 0; i < 200; i++) { if (await evaluar(listo).catch(() => false)) break; await espera(150); }
      await espera(extra);
    },
    async foto(archivo, {completa = false} = {}) {
      let clip;
      if (completa) {
        const alto = await evaluar('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
        clip = {x: 0, y: 0, width: ancho, height: alto, scale: 1};
      }
      const r = await c('Page.captureScreenshot', {format: 'png', captureBeyondViewport: completa, ...(clip ? {clip} : {})});
      fs.writeFileSync(archivo, Buffer.from(r.data, 'base64'));
    },
    // un toque de verdad en un punto (en px CSS)
    async tocar(x, y) {
      await c('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y, id: 1}]});
      await espera(80);
      await c('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
    },
    async escribir(texto) {
      await c('Input.insertText', {text: texto});
    },
    espera,
    // arrastrar con el dedo: dy negativo baja la página
    async deslizar(dy, {velocidad = 1100} = {}) {
      // como un dedo: arranca rápido y frena (dy negativo baja la página)
      const ms = Math.max(380, Math.min(900, (Math.abs(dy) / velocidad) * 1000 + 200));
      await evaluar(`new Promise((ok) => { const y0 = scrollY, d = ${-dy}, t0 = performance.now(); const paso = (t) => { const k = Math.min(1, (t - t0) / ${ms}); const e = 1 - Math.pow(1 - k, 3); scrollTo(0, y0 + d * e); k < 1 ? requestAnimationFrame(paso) : ok(); }; requestAnimationFrame(paso); })`);
    },
    // graba lo que pasa en pantalla mientras corren las acciones: deja <archivo>.mp4 (30 cuadros) y <archivo>.json con
    // cada toque {t, x, y} en segundos desde el primer cuadro y px de la página
    async grabar(archivo, acciones) {
      const cuadros = [];
      const marcas = [];
      const oye = async (m) => {
        if (m.method !== 'Page.screencastFrame' || m.sessionId !== sessionId) return;
        cuadros.push({t: m.params.metadata.timestamp, data: m.params.data});
        enviar('Page.screencastFrameAck', {sessionId: m.params.sessionId}, sessionId).catch(() => {});
      };
      oyentes.push(oye);
      await c('Page.startScreencast', {format: 'jpeg', quality: 92, maxWidth: ancho * escala, maxHeight: alto * escala, everyNthFrame: 1});
      await espera(400);
      const reloj = () => Date.now() / 1000;
      const marca = (tipo, datos = {}) => marcas.push({tipo, reloj: reloj(), ...datos});
      const self = this;
      await acciones({
        marca,
        tocar: async (x, y) => { marca('toque', {x, y}); await espera(140); await self.tocar(x, y); },
      });
      await espera(600);
      const fin = reloj();
      await c('Page.stopScreencast');
      oyentes.splice(oyentes.indexOf(oye), 1);
      const dir = path.join(os.tmpdir(), 'cap-cuadros-' + path.basename(archivo));
      fs.rmSync(dir, {recursive: true, force: true});
      fs.mkdirSync(dir, {recursive: true});
      const t0 = cuadros[0].t;
      let lista = '';
      cuadros.forEach((q, i) => {
        const n = `${String(i).padStart(5, '0')}.jpg`;
        fs.writeFileSync(`${dir}/${n}`, Buffer.from(q.data, 'base64'));
        const dur = (i + 1 < cuadros.length ? cuadros[i + 1].t : fin) - q.t;
        lista += `file '${n}'\nduration ${Math.max(0.001, dur).toFixed(4)}\n`;
      });
      lista += `file '${String(cuadros.length - 1).padStart(5, '0')}.jpg'\n`;
      fs.writeFileSync(`${dir}/lista.txt`, lista);
      const {execFileSync} = await import('node:child_process');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', `${dir}/lista.txt`, '-vf', `fps=30,scale=${ancho * escala}:${alto * escala}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-crf', '14', '-preset', 'slow', `${archivo}.mp4`]);
      fs.writeFileSync(`${archivo}.json`, JSON.stringify({ancho, alto, cuadros: cuadros.length, dura: fin - t0, marcas: marcas.map((m) => ({...m, t: +(m.reloj - t0).toFixed(3)}))}, null, 1));
      return {cuadros: cuadros.length, dura: fin - t0};
    },
    async cerrar() {
      ws.close();
      chrome.kill();
    },
  };
}
