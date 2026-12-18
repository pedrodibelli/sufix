// "Mi historia" (7/11/2026, de las ideas de Claude): lo que más conecta del contenido, contado con la voz clonada de
// Pedro y sus tomas reales (public/crudos): lo vio en TikTok, traerlas era carísimo, las diseñó él, un proveedor para
// cada parte, la imprenta las da impresas y cortadas en PVC, él pega el chip, las graba y las prueba una por una, todo
// en su escritorio, más de 50 vendidas (57 piezas en Ventas al 7/11) y el bodegón (+87 en un mes, con permiso). Cortes
// rápidos (microcortes), sin cortar adentro de una toma; la prueba (IMG_3993) va en cámara rápida.
// La voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs historia colo
// Render: npx remotion render src/index-reels.ts historia "../Videos/Por subir/Ideas de Claude/Mi historia.mp4"
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import datosVoz from '../../../public/historia/colo/datos.json';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {Comenta, Confeti, Estrellas, GEO, Logo, Niebla, TINTA, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';

cargarFuente();

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};
const datos = datosVoz as unknown as Datos;
const N = datos.notas;
const TODAS = N.flatMap((n) => n.dichas);
const w = (palabra: string, k = 0) => {
  const x = TODAS.filter(([p]) => p === palabra)[k];
  if (!x) throw new Error(`El guion no dice "${palabra}" (${k})`);
  return f(x[1]);
};
const nota = (n: number) => f(N[n].desde) - 2;
const T = {
  volo: w('volo'), n1: nota(1), abre: w('abre'),
  n2: nota(2), carisimo: w('carisimo'),
  n3: nota(3), n4: nota(4), proveedor: w('proveedor'), cada: w('cada'), parte: w('parte'),
  n5: nota(5), cortadas: w('cortadas'),
  n6: nota(6), pruebo: w('pruebo'),
  n7: nota(7), n8: nota(8), cincuenta: w('cincuenta'),
  n9: nota(9), medir: w('medir'),
  n10: nota(10), ochenta: w('ochenta'),
  n11: nota(11), comenta: w('comenta'), y11: f(N[11].dichas.filter(([p]) => p === 'y')[0][1]),
};
const FIN_VOZ = f(datos.total);
const COLA = 56;
export const DURACION_HISTORIA = (FIN_VOZ + COLA) / 30;

// una toma real a pantalla completa, de "desde" a "hasta" (empieza en su cuadro "salta"; "vel" la acelera)
const Toma: React.FC<{src: string; desde: number; hasta: number; salta?: number; vel?: number; zoom?: number}> = ({src, desde, hasta, salta = 0, vel = 1, zoom = 1.04}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta) return null;
  const t = tramo(fr, desde, hasta);
  return (
    <AbsoluteFill style={{transform: `scale(${zoom + 0.04 * t})`}}>
      <Sequence from={desde - salta} layout="none">
        <OffthreadVideo src={staticFile(`crudos/${src}.mp4`)} muted playbackRate={vel} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};
const Foto: React.FC<{src: string; desde: number; hasta: number; foco?: [number, number]}> = ({src, desde, hasta, foco = [0.5, 0.5]}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta) return null;
  const t = tramo(fr, desde, hasta);
  return (
    <AbsoluteFill>
      <Img src={staticFile(src)} style={{width: 1080, height: 1920, transform: `scale(${1.02 + 0.1 * t})`, transformOrigin: `${foco[0] * 100}% ${foco[1] * 100}%`}} />
    </AbsoluteFill>
  );
};

// el gancho: el celu con el video que vio, que después se agranda a pantalla completa
const Gancho: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr > T.n2) return null;
  const crece = tramo(fr, T.n1 - 8, T.n1 + 6);
  const ancho = 560 + (1080 - 560) * crece;
  const alto = ancho * (1920 / 1080);
  const borde = 22 * (1 - crece);
  const radio = 64 * (1 - crece);
  const entra = sp(fr, 0, 13, 150);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #FFFDF8 0%, #EDE7DB 100%)'}}>
      <div style={{position: 'absolute', left: 540 - ancho / 2 - borde, top: 960 - alto / 2 - borde + (1 - crece) * 60, width: ancho + borde * 2, height: alto + borde * 2, borderRadius: radio + borde, background: '#0B0B0D', transform: `scale(${0.85 + 0.15 * entra})`, boxShadow: crece < 1 ? '0 40px 90px rgba(0,0,0,.3)' : undefined}}>
        <div style={{position: 'absolute', left: borde, top: borde, width: ancho, height: alto, borderRadius: radio, overflow: 'hidden'}}>
          <Sequence from={-6} layout="none">
            <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted playbackRate={0.75} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          </Sequence>
        </div>
      </div>
      {fr >= T.volo - 2 && fr < T.n1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1380, textAlign: 'center', fontSize: 190, transform: `scale(${sp(fr, T.volo - 2, 9, 230)}) rotate(${Math.sin(fr / 2) * 6}deg)`}}>🤯</div>
      )}
    </AbsoluteFill>
  );
};

// "traerlas salía carísimo": la etiqueta del precio que no para de crecer
const Carisimo: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.n2 - 1 || fr > T.n3) return null;
  const e = sp(fr, T.n2, 12, 170);
  const crece = 1 + 0.9 * tramo(fr, T.n2 + 10, T.carisimo + 4);
  const golpe = fr >= T.carisimo && fr < T.carisimo + 14 ? Math.sin((fr - T.carisimo) * 2.4) * 18 * (1 - (fr - T.carisimo) / 14) : 0;
  const signos = '$'.repeat(Math.min(6, 2 + Math.floor(tramo(fr, T.n2 + 6, T.carisimo) * 4)));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #FFFDF8 0%, #EDE7DB 100%)'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontSize: 170, transform: `translateX(${(1 - e) * 600}px) rotate(${-8 + Math.sin(fr / 6) * 3}deg)`}}>📦✈️</div>
      <div style={{position: 'absolute', left: 540, top: 1040, transform: `translate(-50%, 0) translateX(${golpe}px) scale(${e * crece}) rotate(-6deg)`, transformOrigin: '50% 0'}}>
        <div style={{background: '#E5483B', color: '#FFFFFF', fontFamily: GEO, fontWeight: 800, fontSize: 110, padding: '18px 54px', borderRadius: 30, boxShadow: '0 24px 50px rgba(0,0,0,.25)', whiteSpace: 'nowrap', letterSpacing: '0.04em'}}>{signos}</div>
      </div>
    </AbsoluteFill>
  );
};

// "busqué un proveedor para cada parte": las tres partes que se juntan en la placa
const Partes: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.n4 - 1 || fr > T.n5) return null;
  const partes: [number, string, string, number, number][] = [[T.proveedor - 2, '🖨️', 'Imprenta', 230, 760], [T.cada - 2, '🟫', 'PVC', 850, 760], [T.parte - 2, '📡', 'Chips', 540, 1420]];
  const junta = tramo(fr, T.parte + 4, T.parte + 14);
  const placa = sp(fr, T.parte + 6, 11, 190);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #FFFDF8 0%, #EDE7DB 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {partes.map(([en, , , x, y], k) => {
          const t = tramo(fr, en + 4, en + 14);
          return <line key={k} x1={x} y1={y} x2={x + (540 - x) * t} y2={y + (1080 - y) * t} stroke="#DDA850" strokeWidth={8} strokeDasharray="18 12" strokeLinecap="round" />;
        })}
      </svg>
      {partes.map(([en, icono, texto, x, y], k) => {
        const e = sp(fr, en, 11, 200);
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${(0.4 + 0.6 * e) * (1 - 0.25 * junta)})`, opacity: Math.min(1, e * 1.5), textAlign: 'center'}}>
            <div style={{width: 200, height: 200, borderRadius: 48, background: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 110}}>{icono}</div>
            <div style={{marginTop: 14, fontFamily: GEO, fontWeight: 700, fontSize: 46, color: TINTA}}>{texto}</div>
          </div>
        );
      })}
      {placa > 0.01 && <Img src={staticFile('pordentro/placa-bn.jpg')} style={{position: 'absolute', left: 540 - 150, top: 1080 - 150, width: 300, height: 300, borderRadius: 14, transform: `scale(${placa})`, boxShadow: '0 24px 50px rgba(0,0,0,.25)'}} />}
    </AbsoluteFill>
  );
};

// el número grande (+50 / +87)
const Grande: React.FC<{desde: number; hasta: number; top: number; texto: string; bajada: string}> = ({desde, hasta, top, texto, bajada}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 9, 230) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: Math.min(1, e * 1.4), transform: `scale(${0.4 + 0.6 * e})`}}>
      <div style={{fontFamily: GEO, fontWeight: 800, fontSize: 260, lineHeight: 1, color: '#4ADE80', textShadow: '0 16px 50px rgba(0,0,0,.45)', letterSpacing: '-0.04em'}}>{texto}</div>
      <div style={{display: 'inline-block', marginTop: 10, background: '#FFFFFF', color: TINTA, fontFamily: GEO, fontWeight: 700, fontSize: 44, padding: '10px 30px', borderRadius: 999, boxShadow: '0 12px 30px rgba(0,0,0,.25)'}}>{bajada}</div>
    </div>
  );
};

// "a cada local le vuelvo a medir": 30, 60 y 90 días
const Medidas: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.n9 - 1 || fr > T.n10 + 4) return null;
  const sale = tramo(fr, T.n10 - 2, T.n10 + 4);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', justifyContent: 'center', gap: 28, opacity: 1 - sale}}>
      {['30 días', '60 días', '90 días'].map((d, k) => {
        const e = sp(fr, T.medir - 8 + k * 6, 11, 200);
        return (
          <div key={d} style={{background: '#FFFFFF', color: TINTA, fontFamily: GEO, fontWeight: 700, fontSize: 44, padding: '14px 28px', borderRadius: 999, boxShadow: '0 12px 30px rgba(0,0,0,.25)', transform: `scale(${0.4 + 0.6 * e})`, opacity: Math.min(1, e * 1.5)}}>📊 {d}</div>
        );
      })}
    </div>
  );
};

// la ficha del bodegón (con permiso del dueño): 553 → 640
const Ficha: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < T.n10 - 1 || fr > T.n11 + 4) return null;
  const e = sp(fr, T.n10, 13, 170) * (1 - tramo(fr, T.n11 - 2, T.n11 + 4));
  const cuenta = Math.round(553 + 87 * tramo(fr, T.n10 + 6, T.ochenta + 4));
  const listo = fr >= T.ochenta + 4;
  return (
    <div style={{position: 'absolute', left: 540, top: 1160, transform: `translate(-50%, 0) scale(${0.7 + 0.3 * e})`, opacity: Math.min(1, e * 1.5), transformOrigin: '50% 0'}}>
      <div style={{width: 740, background: '#FFFFFF', borderRadius: 32, padding: '24px 32px', boxShadow: '0 24px 60px rgba(0,0,0,.3)', fontFamily: FUENTE}}>
        <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 42, color: '#202124'}}>La Casa del Pueblo Bodegón</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10}}>
          <span style={{fontSize: 40, fontWeight: 700, color: '#202124'}}>{listo ? '4,6' : '4,5'}</span>
          <Estrellas tam={36} llenas={4.5} />
          <span style={{fontSize: 40, fontWeight: 700, color: listo ? '#1E8E3E' : '#5F6368'}}>({cuenta})</span>
        </div>
        <div style={{fontSize: 24, color: '#5F6368', marginTop: 6}}>Restaurante · Ing. Maschwitz · del 2/10 al 30/10</div>
      </div>
    </div>
  );
};

const CLAVES: string[][] = [['TikTok', 'cabeza'], ['celular', 'Google'], ['carísimo'], ['yo'], ['proveedor'], ['PVC'], ['chip', 'pruebo'], ['escritorio'], ['50'], ['medir'], ['87']];
const GRUPOS: Grupo[] = CLAVES.map((clave, k): Grupo => (k === CLAVES.length - 1 ? {nota: k, clave, hasta: T.n11 - 1} : {nota: k, clave}));

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [0, 'whoosh', 0.25], [T.volo - 2, 'vine-boom', 0.4], [T.n1 - 8, 'zoom', 0.3], [T.abre, 'ding', 0.25],
    [T.n2, 'whip', 0.3], [T.carisimo, 'cha-ching', 0.4], [T.n3, 'whoosh', 0.28], [T.n4, 'whip', 0.25],
    [T.proveedor - 2, 'pop', 0.25], [T.cada - 2, 'pop', 0.25], [T.parte - 2, 'pop', 0.25], [T.parte + 8, 'ding', 0.25],
    [T.n5, 'whoosh', 0.25], [T.cortadas, 'whip', 0.22], [T.n6, 'whoosh', 0.25], [T.n7, 'whip', 0.25], [T.n8, 'whoosh', 0.25], [T.cincuenta, 'cha-ching', 0.35],
    [T.n9, 'whoosh', 0.25], [T.medir - 8, 'pop', 0.2], [T.medir - 2, 'pop', 0.2], [T.medir + 4, 'pop', 0.2],
    [T.n10, 'whip', 0.25], [T.ochenta, 'yippee', 0.2], [T.comenta, 'ding', 0.32],
  ];
  return (
    <>
      {lista.map(([en, s, v], k) => (
        <Sequence key={k} from={en} durationInFrames={90} layout="none">
          <Audio src={staticFile(`sfx/${s}.wav`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

export const Historia: React.FC = () => {
  const fr = useCurrentFrame();
  const corteN5 = T.cortadas - 6;
  return (
    <AbsoluteFill style={{background: '#EDE7DB'}}>
      <Gancho />
      <Carisimo />
      {/* "así que las diseñé yo": los diseños en el monitor */}
      <Toma src="10-qr" desde={T.n3} hasta={T.n4} />
      <Partes />
      {/* "la imprenta me las da impresas y cortadas en PVC": la pila que gira y el escritorio lleno */}
      <Toma src="10-placa" desde={T.n5} hasta={corteN5} />
      <Toma src="10-mesa" desde={corteN5} hasta={T.n6} />
      {/* "yo les pego el chip, las grabo y las pruebo una por una": probándolas (en cámara rápida) */}
      <Toma src="3993-prueba" desde={T.n6} hasta={T.n7} vel={1.2} />
      {/* "todo en mi escritorio" */}
      <Toma src="10n-escritorio" desde={T.n7} hasta={T.n8} />
      {/* "ya van más de 50 vendidas" */}
      <Toma src="10-pila" desde={T.n8} hasta={T.n9} />
      {/* "a cada local le vuelvo a medir las reseñas" y el bodegón: las fotos reales */}
      <Foto src="bodegon/mesas.jpg" desde={T.n9} hasta={T.n10} foco={[0.3, 0.6]} />
      <Foto src="bodegon/barra.jpg" desde={T.n10} hasta={T.n11} foco={[0.52, 0.66]} />
      {/* el cierre: armando un pedido, de fondo y desenfocado */}
      {fr >= T.n11 && (
        <AbsoluteFill style={{filter: 'blur(12px) brightness(1.05)'}}>
          <Toma src="10n-paquete" desde={T.n11} hasta={FIN_VOZ + COLA} vel={0.65} />
        </AbsoluteFill>
      )}
      <Niebla alto={1.3} />

      <Grande desde={T.cincuenta - 2} hasta={T.n9 - 2} top={760} texto="+50" bajada="vendidas" />
      <Medidas />
      <Ficha />
      <Grande desde={T.ochenta - 2} hasta={T.n11 - 2} top={700} texto="+87" bajada="reseñas en un mes" />

      <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
      <Logo desde={T.comenta - 2} nfc={T.comenta + 6} top={520} escala={0.9} />
      <Comenta desde={T.comenta + 8} sigue={T.y11} top={820} pildora="Comentá NFC" bajada="y te cuento cómo." />
      <Confeti desde={T.comenta + 9} y={860} />

      <Sequence from={INICIO} layout="none">
        <Audio src={staticFile('historia/colo/voz.wav')} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};
