// El panel del revendedor de q.coloznfc.com, recreado como si fuera una grabación de la pantalla del celu (14/10/2026,
// pedido de Pedro: "simular el flujo en la web, desde un revendedor de testeo"). Copia las pantallas reales de
// qr/src/app (login, /panel, /panel/carteles/[código]) con sus colores, letras y textos, y datos de ejemplo: lleva
// siempre "DATOS DE EJEMPLO" a la vista. Sin la barra del navegador (regla de los videos).
// Se arma en px de celu (430 de ancho; WhatsApp, 390) y se agranda entero; el `guion` dice cuándo pasa cada cosa.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {frena, mezcla, pulso, rampa, resorte} from './escena';

// Pedro, 14/10/2026: que se vea "desde más afuera", con margen del color de la app y nada pegado al borde. La
// pantalla se arma más ancha (430) y el contenido lleva más aire a los costados.
export const ANCHO = 430;
export const S = 1080 / ANCHO; // de px de celu a px del video
export const ALTO = 1920 / S; // 764 px de celu
export const AIRE = 34; // margen a los costados del contenido
export const C = {
  paper: '#F5F4F0',
  sheet: '#FFFFFF',
  ink: '#0E0E0C',
  graphite: '#6B6962',
  rule: '#E1DED6',
  brass: '#8A6832',
  gold: '#DDA850',
  live: '#1C7A43',
  liveSoft: '#E5F2E9',
  idle: '#8A5A00',
};
export const SANS = "'Inter Tight', -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
export const SERIF = "'Instrument Serif', Georgia, serif";
export const display: React.CSSProperties = {fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.08};

export type GuionPanel = {
  escribe: number; // empieza a escribir el mail en el login
  entrar: number; // toca "Entrar"
  inicio: number; // aparece el inicio del panel
  bajarInicio: [number, number][]; // [segundo, cuánto bajó la pantalla en px de celu]
  cliente: number; // toca el primer cliente y entra a su ficha
  bajarFicha: [number, number][];
  resaltar: {en: number; hasta: number; que: 'qr' | 'nfc' | 'resenas' | 'maps' | 'mensaje'}[];
  whatsapp: number; // toca "Abrir WhatsApp"
  respuesta: number; // contesta el negocio
  camara: {en: number; zoom: number; x: number; y: number}[]; // zoom sobre la pantalla (x, y en % de la pantalla)
};

// Los clientes del ejemplo: [nombre, usos, NFC, QR, detalle extra]. 6 negocios con 8 carteles (dos tienen 2): la
// suma de los usos es el número de arriba del inicio, como en el panel de verdad (23/10/2026).
export const CLIENTES: [string, number, number, number, string][] = [
  ['Café La Esquina', 41, 28, 13, 'último hace 2 horas'],
  ['Barbería Norte', 36, 22, 14, '2 carteles · último hace 5 horas'],
  ['Heladería Sol', 29, 20, 9, 'último ayer'],
  ['Pizzería Don Tito', 25, 17, 8, '2 carteles · último ayer'],
  ['Estética Luna', 18, 11, 7, 'último hace 2 días'],
  ['Gimnasio Fuerza', 12, 8, 4, 'último hace 3 días'],
];
const USOS_TOTAL = CLIENTES.reduce((x, c) => x + c[1], 0);
const BARRAS_FICHA = [1, 2, 1, 3, 1, 2, 2, 1, 0, 2, 1, 3, 2, 1, 1, 2, 1, 0, 2, 3, 1, 1, 2, 1, 2, 1, 1, 2, 0, 1];
export const MENSAJE =
  '¡Hola! ¿Cómo va todo en Café La Esquina? Te paso cómo viene tu cartel de reseñas de Google: en los últimos 30 días lo usaron 41 veces (28 acercando el celular y 13 con el QR). Y desde que lo pusiste, tu negocio sumó 14 reseñas en Google: hoy tiene 134. Cualquier cosa que necesites, avisame.';

// Lo que va bajando la pantalla, con frenado.
export const bajada = (t: number, marcas: [number, number][]) => {
  let y = 0;
  for (const [en, a] of marcas) y = mezcla(y, a, rampa(t, en, en + 0.55, frena));
  return y;
};

// Un toque del dedo: un círculo gris que aparece y se desvanece, como en las grabaciones del iPhone.
export const Toque: React.FC<{t: number; en: number}> = ({t, en}) => {
  if (t < en - 0.05 || t > en + 0.45) return null;
  const p = rampa(t, en - 0.05, en + 0.1);
  const sale = rampa(t, en + 0.2, en + 0.45);
  return (
    <span style={{position: 'absolute', left: '50%', top: '50%', width: 44, height: 44, marginLeft: -22, marginTop: -22, borderRadius: 22, background: 'rgba(60,60,60,0.35)', border: '2px solid rgba(255,255,255,0.8)', transform: `scale(${0.6 + 0.4 * p})`, opacity: (1 - sale) * p, pointerEvents: 'none', zIndex: 5}} />
  );
};

// Un recuadro dorado que marca lo que se está diciendo.
export const Marca: React.FC<{t: number; guion: GuionPanel; que: string; radio?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({t, guion, que, radio = 10, children, style}) => {
  const r = guion.resaltar.find((m) => m.que === que && t >= m.en - 0.1 && t < m.hasta + 0.3);
  const p = r ? resorte(t, r.en, 12, 220) * (1 - rampa(t, r.hasta, r.hasta + 0.3)) : 0;
  return (
    <div style={{position: 'relative', ...style}}>
      {children}
      {p > 0.01 ? (
        <span style={{position: 'absolute', inset: -6, borderRadius: radio, border: `3px solid ${C.gold}`, boxShadow: `0 0 0 ${4 + 4 * pulso(t, r!.en, 0.8)}px rgba(221,168,80,0.25)`, opacity: Math.min(1, p * 1.5), transform: `scale(${1.08 - 0.08 * p})`, pointerEvents: 'none'}} />
      ) : null}
    </div>
  );
};

export const BarraEstado: React.FC<{oscura?: boolean}> = ({oscura = false}) => (
  <div style={{height: 47, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px 0 34px', fontFamily: SANS, fontWeight: 650, fontSize: 16, color: oscura ? '#FFFFFF' : C.ink}}>
    <span>18:24</span>
    <span style={{display: 'flex', gap: 6, alignItems: 'center'}}>
      <svg width="18" height="12" viewBox="0 0 18 12" fill={oscura ? '#FFFFFF' : C.ink}>
        <rect x="0" y="8" width="3" height="4" rx="1" />
        <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <span style={{width: 25, height: 12, borderRadius: 4, border: `1.5px solid ${oscura ? '#FFFFFF' : C.ink}`, padding: 1.5, boxSizing: 'border-box'}}>
        <span style={{display: 'block', width: '78%', height: '100%', borderRadius: 2, background: oscura ? '#FFFFFF' : C.ink}} />
      </span>
    </span>
  </div>
);

export const Ejemplo: React.FC = () => (
  <span style={{padding: '4px 9px', borderRadius: 999, background: C.gold, color: C.ink, fontFamily: SANS, fontWeight: 750, fontSize: 10, letterSpacing: '0.16em'}}>DATOS DE EJEMPLO</span>
);

export const Logo: React.FC<{tam: number}> = ({tam}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: tam * 0.3}}>
    <Img src={staticFile('crudos/logo-negro.png')} style={{height: tam * 1.5, width: 'auto'}} />
    <span style={{fontFamily: SANS, fontSize: tam * 0.78, fontWeight: 600, lineHeight: 1, letterSpacing: '0.22em', color: C.ink}}>NFC</span>
  </span>
);

export const campo: React.CSSProperties = {height: 44, borderRadius: 10, border: `1px solid ${C.rule}`, background: C.sheet, padding: '0 12px', display: 'flex', alignItems: 'center', fontSize: 16, color: C.ink};
export const etiqueta: React.CSSProperties = {display: 'block', fontSize: 13, fontWeight: 600, color: C.graphite, marginBottom: 6};
export const boton = (fondo: string, color: string, borde?: string): React.CSSProperties => ({position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', height: 44, padding: '0 16px', borderRadius: 10, background: fondo, color, border: borde ? `1px solid ${borde}` : 'none', fontSize: 15, fontWeight: 600, boxSizing: 'border-box'});

export const Login: React.FC<{t: number; g: GuionPanel}> = ({t, g}) => {
  const mail = 'revendedor@ejemplo.com';
  const letras = Math.round(mail.length * rampa(t, g.escribe, g.escribe + 1.0, (x) => x));
  const puntos = Math.round(9 * rampa(t, g.escribe + 1.1, g.escribe + 1.5, (x) => x));
  const enMail = t >= g.escribe - 0.1 && t < g.escribe + 1.05;
  const enClave = t >= g.escribe + 1.05 && t < g.entrar;
  const cursor = Math.floor(t * 2.5) % 2 === 0;
  const cargando = t >= g.entrar;
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: `0 ${AIRE + 8}px`}}>
      <div style={{width: '100%', maxWidth: 342}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Logo tam={28} />
          <Ejemplo />
        </div>
        <h1 style={{...display, margin: '32px 0 0', fontSize: 30}}>
          Entrá a <span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.01em', fontSize: '1.08em'}}>tu panel</span>
        </h1>
        <p style={{margin: '8px 0 0', fontSize: 15, color: C.graphite}}>Tus carteles, sus links y cuánto se usa cada uno.</p>
        <div style={{marginTop: 32}}>
          <span style={etiqueta}>Mail</span>
          <div style={{...campo, borderColor: enMail ? C.ink : C.rule}}>
            {mail.slice(0, letras)}
            {enMail && cursor ? <span style={{width: 1.5, height: 20, background: C.ink, marginLeft: 1}} /> : null}
          </div>
        </div>
        <div style={{marginTop: 16}}>
          <span style={etiqueta}>Contraseña</span>
          <div style={{...campo, borderColor: enClave ? C.ink : C.rule, letterSpacing: '0.2em'}}>
            {'•'.repeat(puntos)}
            {enClave && cursor ? <span style={{width: 1.5, height: 20, background: C.ink, marginLeft: 1}} /> : null}
          </div>
        </div>
        <div style={{...boton(C.ink, '#FFFFFF'), width: '100%', marginTop: 16, opacity: cargando ? 0.6 : 1}}>
          {cargando ? 'Entrando…' : 'Entrar'}
          <Toque t={t} en={g.entrar} />
        </div>
        <p style={{margin: '24px 0 0', paddingTop: 20, borderTop: `1px solid ${C.rule}`, fontSize: 14, color: C.graphite}}>
          ¿No te acordás la contraseña? <strong style={{color: C.ink, fontWeight: 600}}>Escribinos y te pasamos una nueva</strong>
        </p>
      </div>
    </div>
  );
};

export const Encabezado: React.FC = () => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `12px ${AIRE}px`, borderBottom: `1px solid ${C.rule}`, background: 'rgba(245,244,240,0.97)'}}>
    <Logo tam={19} />
    <Ejemplo />
    <span style={{fontSize: 14, fontWeight: 500, color: C.graphite}}>Salir</span>
  </div>
);

const ICONOS = {
  inicio: <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />,
  carteles: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  cuenta: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5" />
    </>
  ),
};
export const BarraAbajo: React.FC<{activa: 'inicio' | 'carteles'}> = ({activa}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 78, paddingBottom: 22, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: `1px solid ${C.rule}`, background: C.sheet}}>
    {(
      [
        ['inicio', 'Inicio'],
        ['carteles', 'Mis carteles'],
        ['cuenta', 'Mi cuenta'],
      ] as const
    ).map(([clave, nombre]) => (
      <div key={clave} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, paddingTop: 10, fontSize: 11, fontWeight: 600, color: clave === activa ? C.ink : C.graphite}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={clave === activa ? 2.2 : 1.7} strokeLinecap="round" strokeLinejoin="round">
          {ICONOS[clave]}
        </svg>
        {nombre}
      </div>
    ))}
  </div>
);

const Grafico: React.FC<{barras: number[]; alto: number; t: number; desde: number; total: string; detalle: string}> = ({barras, alto, t, desde, total, detalle}) => {
  const max = Math.max(...barras) <= 4 ? 4 : Math.max(...barras) <= 10 ? 10 : 25;
  return (
    <div>
      <p style={{...display, margin: 0, fontSize: 24, lineHeight: 1}}>{total}</p>
      <p style={{margin: '6px 0 0', fontSize: 13, lineHeight: 1.35, color: C.graphite}}>{detalle}</p>
      <div style={{marginTop: 16, display: 'flex', gap: 8}}>
        <div style={{width: 28, height: alto, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'right', fontSize: 11, lineHeight: 1, color: C.graphite}}>
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div style={{position: 'relative', flex: 1, height: alto}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <span style={{borderTop: `1px dashed ${C.rule}`}} />
            <span style={{borderTop: `1px dashed ${C.rule}`}} />
            <span style={{borderTop: '1px solid rgba(107,105,98,0.4)'}} />
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', gap: 2}}>
            {barras.map((b, k) => (
              <div key={k} style={{flex: 1, height: `${(b / max) * 100 * rampa(t, desde + k * 0.012, desde + 0.35 + k * 0.012, frena)}%`, minHeight: b > 0 ? 2 : 0, background: k === barras.length - 1 ? C.brass : C.ink, borderRadius: '3px 3px 0 0'}} />
            ))}
          </div>
        </div>
      </div>
      <div style={{position: 'relative', marginLeft: 36, marginTop: 6, height: 16, fontSize: 11, color: C.graphite}}>
        <span style={{position: 'absolute', left: '10%'}}>22 sep</span>
        <span style={{position: 'absolute', left: '33%'}}>29 sep</span>
        <span style={{position: 'absolute', left: '56%'}}>6 oct</span>
        <span style={{position: 'absolute', right: 0, fontWeight: 600, color: C.ink}}>hoy</span>
      </div>
    </div>
  );
};

export const Pestanas: React.FC = () => (
  <div style={{display: 'flex', borderRadius: 10, border: `1px solid ${C.rule}`, background: C.sheet, padding: 4}}>
    {['7 días', '30 días', '90 días'].map((r) => (
      <span key={r} style={{borderRadius: 4, padding: '4px 10px', fontSize: 13, fontWeight: 600, background: r === '30 días' ? C.ink : 'transparent', color: r === '30 días' ? '#FFFFFF' : C.graphite}}>
        {r}
      </span>
    ))}
  </div>
);

// ---------- El panel nuevo (23/10/2026) ----------
// Las tarjetas de número, como qr/src/components/StatCard: cada número con su ícono y su color (QR dorado, NFC negro,
// reseñas y activos verde, sin activar ocre, usos negro) y, si hay, la barrita de los 30 días.
export type TonoTarjeta = 'qr' | 'nfc' | 'resenas' | 'activos' | 'sin' | 'usos';
const TONOS: Record<TonoTarjeta, {chipFondo: string; chipColor: string; barra: string; numero: string}> = {
  qr: {chipFondo: '#F6ECDA', chipColor: C.brass, barra: C.gold, numero: C.gold},
  nfc: {chipFondo: C.ink, chipColor: '#FFFFFF', barra: C.ink, numero: C.ink},
  resenas: {chipFondo: C.liveSoft, chipColor: C.live, barra: C.live, numero: C.live},
  activos: {chipFondo: C.liveSoft, chipColor: C.live, barra: C.live, numero: C.live},
  sin: {chipFondo: '#F7EBD2', chipColor: C.idle, barra: C.idle, numero: C.idle},
  usos: {chipFondo: C.ink, chipColor: '#FFFFFF', barra: C.ink, numero: C.ink},
};

export const IconoTarjeta: React.FC<{tono: TonoTarjeta}> = ({tono}) => {
  const p = {width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (tono === 'qr')
    return (
      <svg {...p}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" />
      </svg>
    );
  if (tono === 'nfc')
    return (
      <svg {...p}>
        <path d="M6 8.5a6 6 0 0 1 0 7" />
        <path d="M10 6a10 10 0 0 1 0 12" />
        <path d="M14 3.5a14 14 0 0 1 0 17" />
      </svg>
    );
  if (tono === 'resenas')
    return (
      <svg {...p} fill="currentColor" stroke="none">
        <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" />
      </svg>
    );
  if (tono === 'activos')
    return (
      <svg {...p}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.7 2.7L16 9.8" />
      </svg>
    );
  if (tono === 'sin')
    return (
      <svg {...p}>
        <path d="M3 7.5L12 3l9 4.5-9 4.5z" />
        <path d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5" />
      </svg>
    );
  return (
    <svg {...p}>
      <path d="M3 12h4l3-7 4 14 3-7h4" />
    </svg>
  );
};

export const Tarjeta: React.FC<{
  tono: TonoTarjeta;
  n: string;
  rotulo: string;
  sub?: React.ReactNode;
  serie?: number[];
  ancha?: boolean;
  t?: number;
  desde?: number;
  children?: React.ReactNode;
}> = ({tono, n, rotulo, sub, serie, ancha = false, t = 99, desde = -99, children}) => {
  const k = TONOS[tono];
  const max = Math.max(1, ...(serie ?? [0]));
  return (
    <div style={{gridColumn: ancha ? 'span 2' : undefined, flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, borderRadius: 16, border: `1px solid ${C.rule}`, background: C.sheet, padding: 16}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
        <span style={{width: 32, height: 32, borderRadius: 16, flexShrink: 0, display: 'grid', placeItems: 'center', background: k.chipFondo, color: k.chipColor}}>
          <IconoTarjeta tono={tono} />
        </span>
        <span style={{fontSize: 14, fontWeight: 600, lineHeight: 1.15}}>{rotulo}</span>
      </div>
      <p style={{...display, margin: '12px 0 0', fontSize: 40, lineHeight: 1, color: k.numero}}>{n}</p>
      {sub ? <div style={{marginTop: 6, fontSize: 13, lineHeight: 1.35, color: C.graphite}}>{sub}</div> : null}
      {serie ? (
        <div style={{marginTop: 16, height: 40, display: 'flex', alignItems: 'flex-end', gap: 2}}>
          {serie.map((v, i) => (
            <span
              key={i}
              style={{
                flex: 1,
                minWidth: 0,
                borderRadius: 2,
                background: v > 0 ? k.barra : C.rule,
                opacity: i === serie.length - 1 ? 1 : 0.8,
                height: v > 0 ? `${Math.max(10, (v / max) * 100) * rampa(t, desde + i * 0.01, desde + 0.3 + i * 0.01, frena)}%` : 3,
              }}
            />
          ))}
        </div>
      ) : null}
      {children}
    </div>
  );
};

const cuenta = (t: number, desde: number, valor: number) => Math.round(valor * rampa(t, desde, desde + 0.6, frena)).toLocaleString('es-AR');

// Los tres números de cada cartel (como qr/src/components/CartelStats): escaneos con QR, toques con NFC y reseñas,
// con Ver en Google Maps adentro de la de reseñas, y el texto de abajo.
export const TresTarjetas: React.FC<{
  t: number;
  g?: GuionPanel;
  desde: number;
  qr: number;
  nfc: number;
  resenas: number;
  suma?: [number, string];
  estrellas?: string;
  pie: string;
  lugar: string;
  serieQr?: number[];
  serieNfc?: number[];
}> = ({t, g, desde, qr, nfc, resenas, suma, estrellas, pie, lugar, serieQr, serieNfc}) => {
  const marca = (que: string, hijo: React.ReactNode, estilo?: React.CSSProperties) =>
    g ? (
      <Marca t={t} guion={g} que={que} radio={18} style={{display: 'flex', ...estilo}}>
        {hijo}
      </Marca>
    ) : (
      <div style={{display: 'flex', ...estilo}}>{hijo}</div>
    );
  return (
    <div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
        {marca('qr', <div style={{flex: 1, display: 'flex'}}><Tarjeta tono="qr" n={cuenta(t, desde, qr)} rotulo="Escaneos con QR" sub="en los últimos 30 días" serie={serieQr} t={t} desde={desde} /></div>)}
        {marca('nfc', <div style={{flex: 1, display: 'flex'}}><Tarjeta tono="nfc" n={cuenta(t, desde, nfc)} rotulo="Toques con NFC" sub="en los últimos 30 días" serie={serieNfc} t={t} desde={desde} /></div>)}
        {marca(
          'resenas',
          <div style={{flex: 1, display: 'flex'}}>
            <Tarjeta
              tono="resenas"
              n={cuenta(t, desde, resenas)}
              rotulo="Reseñas"
              sub={
                <span style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8}}>
                  {suma ? <span style={{borderRadius: 999, background: C.liveSoft, padding: '2px 8px', fontSize: 13, fontWeight: 600, color: C.live}}>+{suma[0]} desde el {suma[1]}</span> : null}
                  <span>en Google{estrellas ? ` · ${estrellas} ★` : ''}</span>
                </span>
              }
            >
              {marca('maps', <span style={{...boton(C.sheet, C.ink, C.rule), flex: 1, height: 40, fontSize: 14}}>Ver en Google Maps</span>, {marginTop: 16})}
            </Tarjeta>
          </div>,
          {gridColumn: 'span 2'},
        )}
      </div>
      <p style={{margin: '12px 0 0', fontSize: 13, lineHeight: 1.35, color: C.graphite}}>
        {pie} Las reseñas son todas las de <strong style={{fontWeight: 600}}>{lugar}</strong>, no solo las que entraron por el cartel. Se actualizan una vez por semana, la
        última el 20 oct. Para verlas ahora, tocá Ver en Google Maps.
      </p>
    </div>
  );
};

// Los botones de arriba de un cartel activo: WhatsApp (el chat con el cliente) y Editar cartel.
export const BotonesCartel: React.FC<{t: number; editando: boolean; tocaEditar?: number}> = ({t, editando, tocaEditar}) => (
  <div style={{marginTop: 16, display: 'flex', gap: 8}}>
    <span style={boton(C.gold, C.ink)}>WhatsApp</span>
    <span style={boton(C.sheet, C.ink, C.rule)}>
      {editando ? 'Cerrar' : 'Editar cartel'}
      {tocaEditar !== undefined ? <Toque t={t} en={tocaEditar} /> : null}
    </span>
  </div>
);

// El inicio (como qr/src/app/panel/page.tsx): "Tus ventas" en tres tarjetas y la lista entera de clientes.
export const Inicio: React.FC<{t: number; g: GuionPanel}> = ({t, g}) => {
  const y = bajada(t, g.bajarInicio);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, padding: `20px ${AIRE}px 120px`, transform: `translateY(${-y}px)`}}>
      <h1 style={{...display, margin: 0, fontSize: 28}}>Tus ventas</h1>
      <div style={{marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
        <Tarjeta tono="activos" n={cuenta(t, g.inicio + 0.1, 8)} rotulo="Carteles activos" sub="con su cliente" />
        <Tarjeta tono="sin" n={cuenta(t, g.inicio + 0.1, 7)} rotulo="Sin activar" sub="listos para vender" />
        <Tarjeta tono="usos" ancha n={cuenta(t, g.inicio + 0.1, USOS_TOTAL)} rotulo="Usos" sub="en los últimos 30 días, entre todos" />
      </div>
      <div style={{marginTop: 40}}>
        <h2 style={{margin: 0, fontSize: 17, fontWeight: 600}}>Tus clientes</h2>
        <p style={{margin: '4px 0 0', fontSize: 14, lineHeight: 1.4, color: C.graphite}}>
          Cuánto se usaron los carteles de cada uno en los últimos 30 días (los del mismo cliente se suman). Contárselo es lo que te diferencia de quien se lo vende y desaparece: el mensaje ya viene armado.
        </p>
        <div style={{marginTop: 12, borderTop: `1px solid ${C.rule}`}}>
          {CLIENTES.map(([nombre, usos, nfc, qr, extra], k) => (
            <div key={nombre} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 8px', borderBottom: `1px solid ${C.rule}`}}>
              <div style={{flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10}}>
                <span style={{minWidth: 0}}>
                  <span style={{display: 'block', fontSize: 16, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{nombre}</span>
                  <span style={{display: 'block', fontSize: 12, color: C.graphite, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {nfc} con NFC · {qr} con QR · {extra}
                  </span>
                </span>
                <span style={{flexShrink: 0, textAlign: 'right'}}>
                  <span style={{...display, display: 'block', fontSize: 22, lineHeight: 1}}>{usos}</span>
                  <span style={{fontSize: 11, color: C.graphite}}>usos en 30 días</span>
                </span>
              </div>
              <span style={{...boton(C.sheet, C.ink, C.rule), height: 36, padding: '0 12px', fontSize: 14}}>Escribirle</span>
              {k === 0 ? <Toque t={t} en={g.cliente} /> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// La ficha de un cartel activo (como qr/src/app/panel/carteles/[code]): arriba WhatsApp y Editar cartel, las tres
// tarjetas, el gráfico y el mensaje para el cliente (abierto, como después de tocar "Armar el mensaje").
const SERIE_QR = BARRAS_FICHA.map((v) => Math.round(v * 0.32));
const SERIE_NFC = BARRAS_FICHA.map((v, i) => v - SERIE_QR[i]);
export const Ficha: React.FC<{t: number; g: GuionPanel}> = ({t, g}) => {
  const y = bajada(t, g.bajarFicha);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, padding: `20px ${AIRE}px 160px`, transform: `translateY(${-y}px)`}}>
      <p style={{margin: 0, fontSize: 14, fontWeight: 600, color: C.graphite}}>← Mis carteles</p>
      <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 12}}>
        <h1 style={{...display, margin: 0, fontSize: 28}}>Café La Esquina</h1>
        <span style={{padding: '3px 9px', borderRadius: 999, background: C.liveSoft, color: C.live, fontSize: 12, fontWeight: 700}}>Activo</span>
      </div>
      <p style={{margin: '4px 0 0', fontSize: 15, color: C.graphite}}>
        <span style={{fontFamily: "'IBM Plex Mono', ui-monospace, monospace"}}>K7Q-29A</span> · Placa · activado el 12 sep
      </p>
      <BotonesCartel t={t} editando={false} />
      <div style={{marginTop: 32}}>
        <TresTarjetas
          t={t}
          g={g}
          desde={g.cliente + 0.2}
          qr={13}
          nfc={28}
          resenas={134}
          suma={[14, '12 sep']}
          estrellas="4,6"
          pie="Últimos 30 días. 214 usos desde que se activó, el último hace 2 horas · 17% más que el mes anterior."
          lugar="Café La Esquina"
          serieQr={SERIE_QR}
          serieNfc={SERIE_NFC}
        />
      </div>
      <div style={{marginTop: 40}}>
        <div style={{marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <h2 style={{margin: 0, fontSize: 17, fontWeight: 600}}>Cuánto se usa, día por día</h2>
          <Pestanas />
        </div>
        <Grafico barras={BARRAS_FICHA} alto={120} t={t} desde={g.cliente + 0.25} total="41 usos" detalle="en 30 días · 10 por semana en promedio · el mejor día: viernes 10 de octubre (3)" />
      </div>
      <div style={{marginTop: 40}}>
        <h2 style={{margin: 0, fontSize: 17, fontWeight: 600}}>Avisarle al cliente</h2>
        <p style={{margin: '4px 0 12px', fontSize: 14, lineHeight: 1.4, color: C.graphite}}>
          Mandale cada tanto cómo viene su cartel. Es un motivo para volver a hablarle, y de ahí salen las recompras y los recomendados.
        </p>
        <Marca t={t} guion={g} que="mensaje" radio={12}>
          <div style={{borderRadius: 10, border: `1px solid ${C.rule}`, background: C.sheet, padding: '10px 12px', fontSize: 15, lineHeight: 1.35}}>{MENSAJE}</div>
        </Marca>
        <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={boton(C.gold, C.ink)}>
            Abrir WhatsApp
            <Toque t={t} en={g.whatsapp} />
          </span>
          <span style={boton(C.sheet, C.ink, C.rule)}>Copiar mensaje</span>
          <span style={{fontSize: 13, fontWeight: 600, color: C.graphite}}>Cerrar</span>
        </div>
      </div>
      <div style={{marginTop: 40, display: 'grid', gap: 16, fontSize: 15, fontWeight: 600, color: C.graphite}}>
        <span>Últimos usos (15)</span>
        <span>Historial del link (1)</span>
      </div>
    </div>
  );
};

// WhatsApp, con el mensaje ya mandado y la respuesta del negocio (de ejemplo).
export const WhatsApp: React.FC<{t: number; g: GuionPanel}> = ({t, g}) => {
  const enviado = resorte(t, g.whatsapp + 0.45, 12, 220);
  const contesta = resorte(t, g.respuesta, 12, 220);
  return (
    <AbsoluteFill style={{background: '#EFEAE2'}}>
      <div style={{background: '#F6F6F6', borderBottom: '1px solid #DDDDDD'}}>
        <BarraEstado />
        <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '6px 12px 10px'}}>
          <span style={{fontSize: 26, color: '#007AFF', lineHeight: 1}}>‹</span>
          <span style={{width: 36, height: 36, borderRadius: 18, background: '#C9B79C', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700}}>CE</span>
          <span style={{flex: 1}}>
            <span style={{display: 'block', fontSize: 16, fontWeight: 600}}>Café La Esquina</span>
            <span style={{display: 'block', fontSize: 12, color: '#8A8A8A'}}>{t >= g.respuesta - 1.2 && t < g.respuesta ? 'escribiendo…' : 'en línea'}</span>
          </span>
          <Ejemplo />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, padding: '0 10px', display: 'flex', flexDirection: 'column', gap: 8}}>
        <div style={{alignSelf: 'center', padding: '4px 10px', borderRadius: 8, background: '#FFFFFF', fontSize: 12, color: '#6B6B6B'}}>Hoy</div>
        <div style={{alignSelf: 'flex-end', maxWidth: '82%', padding: '7px 10px 6px', borderRadius: '10px 2px 10px 10px', background: '#D9FDD3', fontSize: 15, lineHeight: 1.35, color: '#111B21', boxShadow: '0 1px 1px rgba(0,0,0,0.08)', opacity: Math.min(1, enviado * 2), transform: `translateY(${(1 - enviado) * 30}px)`}}>
          {MENSAJE}
          <span style={{display: 'block', textAlign: 'right', fontSize: 11, color: '#667781', marginTop: 2}}>18:24 <span style={{color: '#53BDEB'}}>✓✓</span></span>
        </div>
        {t >= g.respuesta ? (
          <div style={{alignSelf: 'flex-start', maxWidth: '78%', padding: '7px 10px 6px', borderRadius: '2px 10px 10px 10px', background: '#FFFFFF', fontSize: 15, lineHeight: 1.35, color: '#111B21', boxShadow: '0 1px 1px rgba(0,0,0,0.08)', opacity: Math.min(1, contesta * 2), transform: `translateY(${(1 - contesta) * 30}px) scale(${0.9 + 0.1 * contesta})`, transformOrigin: '0 0'}}>
            ¡Buenísimo! No sabía que lo usaban tanto 🙌 Pasate que quiero una para cada mesa
            <span style={{display: 'block', textAlign: 'right', fontSize: 11, color: '#667781', marginTop: 2}}>18:26</span>
          </div>
        ) : null}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 84, background: '#F6F6F6', borderTop: '1px solid #DDDDDD', display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px'}}>
        <span style={{fontSize: 24, color: '#007AFF', lineHeight: 1}}>+</span>
        <span style={{flex: 1, height: 34, borderRadius: 17, background: '#FFFFFF', border: '1px solid #DDDDDD'}} />
      </div>
    </AbsoluteFill>
  );
};

/** La pantalla del celu entera (1080 × 1920), con el zoom de la cámara encima. */
export const PanelRevendedor: React.FC<{t: number; guion: GuionPanel; desde: number}> = ({t, guion: g, desde}) => {
  const pantalla = t < g.inicio ? 'login' : t < g.cliente + 0.3 ? 'inicio' : t < g.whatsapp + 0.35 ? 'ficha' : 'whatsapp';
  const entra = resorte(t, desde, 12, 200);
  // La cámara: zoom y punto de mira, de marca en marca.
  let zoom = 1;
  let cx = 50;
  let cy = 50;
  for (const k of g.camara) {
    const p = rampa(t, k.en, k.en + 0.5, frena);
    zoom = mezcla(zoom, k.zoom, p);
    cx = mezcla(cx, k.x, p);
    cy = mezcla(cy, k.y, p);
  }
  const anchoP = pantalla === 'whatsapp' ? 390 : ANCHO; // WhatsApp, como estaba: más grande (Pedro, 14/10/2026)
  const contenido = (
    <div style={{position: 'absolute', left: 0, top: 0, width: anchoP, height: 1920 / (1080 / anchoP), transform: `scale(${1080 / anchoP})`, transformOrigin: '0 0', background: C.paper, fontFamily: SANS, fontWeight: 440, letterSpacing: '0.006em', color: C.ink, overflow: 'hidden', fontFeatureSettings: '"tnum" 1'}}>
      {pantalla === 'whatsapp' ? (
        <WhatsApp t={t} g={g} />
      ) : (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: pantalla === 'login' ? 0 : 100, bottom: pantalla === 'login' ? 0 : 78, overflow: 'hidden'}}>
            {pantalla === 'login' ? <Login t={t} g={g} /> : pantalla === 'inicio' ? <Inicio t={t} g={g} /> : <Ficha t={t} g={g} />}
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, background: C.paper}}>
            <BarraEstado />
            {pantalla === 'login' ? null : <Encabezado />}
          </div>
          {pantalla === 'login' ? null : <BarraAbajo activa={pantalla === 'inicio' ? 'inicio' : 'carteles'} />}
        </>
      )}
      {/* el cambio de pantalla: un fundido corto, como cuando carga */}
      <AbsoluteFill style={{background: C.paper, opacity: Math.max(pulso(t, g.inicio, 0.25), pulso(t, g.cliente + 0.3, 0.25)), pointerEvents: 'none'}} />
    </div>
  );
  return (
    <AbsoluteFill style={{background: C.paper, opacity: Math.min(1, entra * 2)}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: `${cx}% ${cy}%`}}>{contenido}</AbsoluteFill>
    </AbsoluteFill>
  );
};
