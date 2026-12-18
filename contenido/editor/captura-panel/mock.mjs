// Supabase de mentira para grabar el panel real con datos de ejemplo (nada toca la base de verdad): un fabricante de
// México con 10 tarjetas (7 activas en negocios de la Roma y la Condesa, 3 sin activar) y el menú de 64 diseños real.
import http from 'node:http';
import fs from 'node:fs';

// KIND=revendedor PAIS=AR: el panel de un revendedor de Argentina (para las fotos de la guía del revendedor)
const KIND = process.env.KIND || 'fabricante';
const PAIS = process.env.PAIS || 'MX';
const HOY = new Date('2026-11-12T19:40:00-03:00');
const dia = (n) => new Date(HOY.getTime() - n * 86400000);
const iso = (d) => d.toISOString();
const PID = 'ChIJ'; // los Place ID de ejemplo

// pseudo-azar fijo, así cada captura sale igual
let semilla = 7;
const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);

const CLIENTES = [
  // code, cliente, tipo, usos30, prev30, nfc%, reseñas inicio, hoy, rating, activado hace (días), teléfono
  ['k7m2x9a', 'Café La Esquina', 'Google', 41, 33, 0.68, 120, 134, 4.6, 44, (PAIS === 'AR' ? '54911' : '52155') + '512345678'.slice(-8)],
  ['p3t8w4c', 'Café La Esquina', 'Google', 22, 18, 0.7, 120, 134, 4.6, 44, (PAIS === 'AR' ? '54911' : '52155') + '512345678'.slice(-8)],
  ['h9d4r2m', PAIS === 'AR' ? 'Parrilla El Gaucho' : 'Taquería El Güero', 'Google', 57, 41, 0.62, 86, 112, 4.7, 38, (PAIS === 'AR' ? '54911' : '52155') + '587654321'.slice(-8)],
  ['b5n7q1z', 'Barbería Don Beto', 'Google', 33, 25, 0.74, 48, 61, 4.9, 31, (PAIS === 'AR' ? '54911' : '52155') + '511122233'.slice(-8)],
  ['f2k8v6s', 'Farmacia San Rafael', 'Google', 19, 12, 0.55, 64, 71, 4.4, 27, (PAIS === 'AR' ? '54911' : '52155') + '544455566'.slice(-8)],
  ['r6c3y9e', 'Pizzería Napoli', 'Google', 28, 0, 0.6, 152, 163, 4.5, 21, (PAIS === 'AR' ? '54911' : '52155') + '577788899'.slice(-8)],
  ['w4j1u8p', 'Gimnasio Fuerza', 'Instagram', 24, 0, 0.8, null, null, null, 15, (PAIS === 'AR' ? '54911' : '52155') + '566677788'.slice(-8)],
];
const LIBRES = ['m8x2a5d', 'q1v7n3k', 't5g9b2w'];
const LUGAR_MX = {
  'Café La Esquina': [19.4194, -99.1617], 'Taquería El Güero': [19.4128, -99.1700], 'Barbería Don Beto': [19.4269, -99.1676],
  'Farmacia San Rafael': [19.4321, -99.1580], 'Pizzería Napoli': [19.4060, -99.1625], 'Gimnasio Fuerza': [19.4235, -99.1770],
};
const LUGAR_AR = {
  'Café La Esquina': [-34.5106, -58.4887], 'Parrilla El Gaucho': [-34.5168, -58.4931], 'Barbería Don Beto': [-34.5052, -58.4815],
  'Farmacia San Rafael': [-34.5131, -58.4790], 'Pizzería Napoli': [-34.5195, -58.4840], 'Gimnasio Fuerza': [-34.5080, -58.4955],
};
const LUGAR = PAIS === 'AR' ? LUGAR_AR : LUGAR_MX;

function fila([code, cliente, tipo, u30, p30, nfc, rs, rn, rt, hace, tel]) {
  const nfc30 = Math.round(u30 * nfc);
  const act = dia(hace);
  return {
    code, model: 'placa', client_name: cliente, client_phone: tel, reseller_notes: null,
    destination: tipo === 'Google' ? `https://search.google.com/local/writereview?placeid=${PID}${code}demo` : 'https://instagram.com/gimnasiofuerza',
    link_kind: tipo, activated_at: iso(act), assigned_at: iso(dia(hace + 3)), last_contact_at: iso(dia(Math.min(hace, 30) - 2)),
    pin: null, pin_state: 'used', uses_total: u30 + p30 + Math.round(u30 * 0.4), uses_30: u30, uses_prev_30: p30, nfc_30: nfc30, qr_30: u30 - nfc30,
    last_use_at: iso(new Date(HOY.getTime() - (1 + Math.floor(azar() * 5)) * 3600000)),
    place_name: tipo === 'Google' ? cliente : null, reviews_start: rs, reviews_now: rn, rating_start: rt ? rt - 0.1 : null, rating_now: rt,
    reviews_start_at: rs ? iso(act) : null, reviews_now_at: rs ? iso(dia(3)) : null,
  };
}
const libre = (code, k) => ({
  code, model: 'placa', client_name: null, client_phone: null, reseller_notes: null, destination: null, link_kind: null,
  activated_at: null, assigned_at: iso(dia(5 + k)), last_contact_at: null, pin: null, pin_state: 'available',
  uses_total: 0, uses_30: 0, uses_prev_30: 0, nfc_30: 0, qr_30: 0, last_use_at: null, place_name: null,
  reviews_start: null, reviews_now: null, rating_start: null, rating_now: null, reviews_start_at: null, reviews_now_at: null,
});
const CODES = [...CLIENTES.map(fila), ...LIBRES.map(libre)];
const porCode = Object.fromEntries(CODES.map((c) => [c.code, c]));

function porDia(dias, code) {
  const lista = code ? [porCode[code]].filter(Boolean) : CODES;
  const out = [];
  for (let i = dias - 1; i >= 0; i--) {
    let nfc = 0, qr = 0;
    for (const c of lista) {
      if (!c.uses_30) continue;
      const media = c.uses_30 / 30;
      const finde = [0, 5, 6].includes(dia(i).getDay()) ? 1.6 : 0.8;
      const n = Math.max(0, Math.round(media * finde * (0.4 + azar() * 1.3)));
      const k = Math.round(n * (c.nfc_30 / c.uses_30));
      nfc += k; qr += n - k;
    }
    out.push({ day: dia(i).toISOString().slice(0, 10), total: nfc + qr, nfc, qr });
  }
  return out;
}
function usos(code, n) {
  const c = porCode[code];
  const out = [];
  let t = HOY.getTime() - 40 * 60000;
  for (let i = 0; i < n; i++) {
    t -= (20 + azar() * 300) * 60000;
    const src = azar() < (c?.nfc_30 || 1) / (c?.uses_30 || 1) ? 'nfc' : 'qr';
    out.push({ code, client_name: c?.client_name ?? null, scanned_at: new Date(t).toISOString(), device: azar() < 0.55 ? 'iPhone' : 'Android', source: src });
  }
  return out;
}
function historia() {
  const out = [];
  for (const c of CODES.filter((x) => x.reviews_start != null)) {
    const desde = new Date(c.activated_at).getTime();
    const semanas = Math.floor((HOY.getTime() - desde) / (7 * 86400000));
    for (let s = 0; s <= semanas; s++) {
      const f = semanas ? s / semanas : 1;
      out.push({ code: c.code, measured_at: new Date(desde + s * 7 * 86400000).toISOString(), count: Math.round(c.reviews_start + (c.reviews_now - c.reviews_start) * f) });
    }
  }
  return out;
}
const mapa = () => CODES.filter((c) => c.destination).map((c) => ({
  code: c.code, client_name: c.client_name, destination: c.destination, link_kind: c.link_kind, reseller_id: 'demo', reseller_name: 'Demo', reseller_kind: 'fabricante',
  place_name: c.place_name ?? c.client_name, lat: LUGAR[c.client_name][0], lng: LUGAR[c.client_name][1], reviews_start: c.reviews_start, reviews_now: c.reviews_now, rating_now: c.rating_now,
  uses_30: c.uses_30, uses_total: c.uses_total,
}));

const ME = { id: 'demo', name: 'Tu cuenta', email: 'demo@coloznfc.com', active: true, kind: KIND, country: PAIS, stats_until: '2027-02-12', stats_ok: true, solo_qr: false, sin_guia: false };
const USER = { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email: ME.email, app_metadata: { provider: 'email' }, user_metadata: {}, created_at: iso(dia(60)) };

function rpc(nombre, a) {
  switch (nombre) {
    case 'reseller_me': return [ME];
    case 'is_admin': return false;
    case 'reseller_codes': return a?.p_code ? CODES.filter((c) => c.code === a.p_code) : CODES;
    case 'reseller_reviews_history': return historia();
    case 'reseller_scans_by_day': return porDia(a?.p_days ?? 30, a?.p_code);
    case 'reseller_recent_uses': return usos(a?.p_code, a?.p_limit ?? 15);
    case 'reseller_link_history': {
      const c = porCode[a?.p_code];
      return c?.destination ? [{ changed_at: c.activated_at, old_destination: null, new_destination: c.destination, actor: 'revendedor' }] : [];
    }
    case 'reseller_map': return mapa();
    case 'reseller_mark_contact': return 'ok';
    case 'code_info': { const c = porCode[a?.p_code]; return c ? [{found: true, active: !!c.destination, pin_state: c.pin_state}] : [{found: false}]; }
    case 'reseller_save_code': {
      const c = porCode[a?.p_code];
      if (c) Object.assign(c, { destination: a.p_destination, client_name: a.p_client_name, client_phone: a.p_client_phone, activated_at: iso(HOY), link_kind: 'Google', pin_state: 'used', place_name: a.p_client_name });
      return 'ok';
    }
    case 'fabricante_placas': return {cuenta: 'Tu cuenta', solo_qr: false, para_pedir: 10, sin_activar: 3, pais: '52', moneda: 'USD', disenos: JSON.parse(fs.readFileSync(new URL('./disenos.json', import.meta.url), 'utf8')),
      packs: [[10, 20], [20, 38], [50, 85], [100, 150], [500, 600], [1000, 1000]].map(([cantidad, precio_usd]) => ({cantidad, precio_usd, moneda: 'USD', link: 'https://pagar.coloznfc.com/o/demo'}))};
    case 'fabricante_lotes': return [];
    case 'fabricante_pedidos': return [];
    default: return null;
  }
}

const H = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS', 'Access-Control-Expose-Headers': '*' };
http.createServer((req, res) => {
  let cuerpo = '';
  req.on('data', (d) => (cuerpo += d));
  req.on('end', () => {
    if (req.method === 'OPTIONS') { res.writeHead(204, H); return res.end(); }
    const url = new URL(req.url, 'http://x');
    let out;
    if (url.pathname === '/auth/v1/user') out = USER;
    else if (url.pathname.startsWith('/rest/v1/rpc/')) {
      const nombre = url.pathname.slice(13);
      let a = {};
      try { a = cuerpo ? JSON.parse(cuerpo) : Object.fromEntries(url.searchParams); } catch {}
      out = rpc(nombre, a);
      if (out === null) { console.log('RPC sin datos:', nombre, cuerpo); out = []; }
    } else { console.log('otro:', req.method, req.url); out = []; }
    res.writeHead(200, H);
    res.end(JSON.stringify(out));
  });
}).listen(54321, '127.0.0.1', () => console.log('mock en 54321'));
