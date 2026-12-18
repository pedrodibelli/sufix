// "Por dentro de la placa" (7/11/2026, de las ideas de Claude). En Instagram explota lo que enseña cómo funciona algo
// (el reel de cambiar el link sin tocar la placa: 95.000 vistas), así que este explica la placa por dentro con la voz
// clonada de Pedro: no tiene batería, el vinilo, los 3 mm de PVC, el chip con su antena atrás (tapado por la doble
// faz), el campo del celular que le da la energía, la dirección que manda, el QR que lleva al mismo lugar y el truco de
// Coloz (pasa por el sistema, que cuenta cada uso, y el dueño cambia el destino sin tocar la placa). Todo cierto.
// La placa es CSS 3D con el archivo de la imprenta (public/pordentro/placa-bn-hoy.jpg desde el 12/11/2026, el diseño de hoy con "Powered by COLOZ NFC" y su QR de ejemplo; antes placa-bn.jpg).
// La voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs pordentro colo
// Render: npx remotion render src/index-reels.ts pordentro "../Videos/Por subir/Ideas de Claude/Por dentro de la placa.mp4"
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import datosVoz from '../../../public/pordentro/colo/datos.json';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {Comenta, Confeti, Estrellas, GEO, Logo, TINTA, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';

cargarFuente();

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};
const datos = datosVoz as unknown as Datos;
const N = datos.notas;
// la k-ésima vez que se dice la palabra, en todo el guion
const TODAS = N.flatMap((n) => n.dichas);
const w = (palabra: string, k = 0) => {
  const x = TODAS.filter(([p]) => p === palabra)[k];
  if (!x) throw new Error(`El guion no dice "${palabra}" (${k})`);
  return f(x[1]);
};
const T = {
  bateria: w('bateria'), cables: w('cables'), nada: w('nada'),
  apoyas: w('apoyas'), abre: w('abre'),
  como: w('como'),
  mira: w('mira'), adelante: w('adelante'), vinilo: w('vinilo'),
  atras: w('atras'), tres: w('tres'),
  escondido: w('escondido'), esto: w('esto'),
  chip: w('chip'), antena: w('antena'),
  acercas: w('acercas'), genera: w('genera'), campo: w('campo'),
  agarra: w('agarra'), energia: w('energia'), prende: w('prende'),
  manda: w('manda'), direccion: w('direccion'),
  abre2: w('abre', 1), todo: w('todo'),
  si12: w('si'), escaneas: w('escaneas'), mismo: w('mismo'),
  pero: w('pero'), truco: w('truco'),
  esa: w('esa', 1), directo: w('directo'), google14: w('google', 1),
  pasa: w('pasa'), sistema: w('sistema'), cuenta: w('cuenta'), usa: w('usa'),
  dueno: w('dueno'), instagram: w('instagram'), cambia: w('cambia'), sin: w('sin'), placa16: w('placa', 1),
  comenta: w('comenta'), y17: f(N[N.length - 1].dichas.filter(([p]) => p === 'y')[0][1]),
};
const FIN_VOZ = f(datos.total);
const COLA = 54;
export const DURACION_PORDENTRO = (FIN_VOZ + COLA) / 30;
// la del feed de Instagram (12/11/2026, Pedro: "únicamente informativo"): termina en el logo, sin "Comentá NFC"
export const DURACION_PORDENTRO_PERFIL = (T.comenta + 66) / 30;

// ---------- Medidas (la placa de 110 mm mide S px) ----------
const S = 680;
const MM = S / 110;
const GROSOR = 3 * MM; // los 3 mm de PVC
const INLAY = 60 * MM; // el chip grande de 60 mm, centrado
const SEP_V = 500; // cuánto se adelanta el vinilo
const SEP_C = 500; // cuánto se va para atrás el chip
const CY = 1060; // el centro de la placa en la pantalla
const P = 2400; // la perspectiva
// en el diseño (relativo al centro de la placa): el símbolo NFC y el QR
const NFC_P: [number, number] = [(0.291 - 0.5) * S, (0.718 - 0.5) * S];
const QR_P: [number, number] = [(62.8 + 15 - 55) * MM, (67.2 + 15 - 55) * MM];
const QR_LADO = 30 * MM;

// ---------- Claves con suavizado ----------
const io = Easing.inOut(Easing.cubic);
const claves = (fr: number, lista: [number, number][]) => {
  if (fr <= lista[0][0]) return lista[0][1];
  for (let i = 1; i < lista.length; i++) {
    const [f1, v1] = lista[i];
    const [f0, v0] = lista[i - 1];
    if (fr <= f1) return v0 + (v1 - v0) * io((fr - f0) / Math.max(1, f1 - f0));
  }
  return lista[lista.length - 1][1];
};

// la cámara: de frente girando despacio; de costado con las tres capas separadas; cerca del chip solo; en tres cuartos
// con la placa transparente (rayos X) para ver la antena cuando viene el celu; y de vuelta de frente.
// gz corre la placa hacia la cámara (para centrar el chip cuando está separado atrás)
const camara = (fr: number) => ({
  ry: claves(fr, [[0, -26], [T.como + 8, 16], [T.mira, 16], [T.adelante + 18, -50], [T.esto + 10, -50], [T.chip + 8, -16], [T.acercas - 6, -16], [T.acercas + 16, -28], [T.todo, -28], [T.todo + 30, 0], [99999, 0]]),
  rx: claves(fr, [[0, 12], [T.como + 8, 6], [T.mira, 6], [T.adelante + 18, 14], [T.esto + 10, 14], [T.chip + 8, 8], [T.acercas - 6, 8], [T.acercas + 16, 10], [T.todo, 10], [T.todo + 30, 4], [99999, 4]]),
  gz: claves(fr, [[0, 0], [T.esto + 10, 0], [T.chip + 8, SEP_C + 4], [T.acercas - 6, SEP_C + 4], [T.acercas + 16, 0], [99999, 0]]),
  ty: claves(fr, [[0, 0], [T.acercas - 6, 0], [T.acercas + 16, -60], [T.todo, -60], [T.todo + 30, 0], [T.si12 - 4, 0], [T.si12 + 12, -40], [99999, -40]]),
  s: claves(fr, [[0, 0.92], [T.como, 1], [T.mira, 1], [T.adelante + 18, 0.66], [T.esto + 10, 0.66], [T.chip + 8, 1.3], [T.acercas - 6, 1.45], [T.acercas + 16, 1.0], [T.todo, 1.0], [T.mismo + 10, 1.0], [T.mismo + 30, 0.9], [99999, 0.9]]),
});
const separa = (fr: number) => ({
  v: claves(fr, [[0, 0], [T.adelante - 4, 0], [T.adelante + 26, 1], [T.acercas - 2, 1], [T.acercas + 18, 0], [99999, 0]]),
  c: claves(fr, [[0, 0], [T.escondido - 4, 0], [T.esto + 4, 1], [T.acercas - 2, 1], [T.acercas + 18, 0], [99999, 0]]),
  // el vinilo y el PVC: se van cuando la cámara se acerca al chip y vuelven transparentes (rayos X) con el celu
  op: claves(fr, [[0, 1], [T.esto + 6, 1], [T.esto + 16, 0], [T.acercas - 2, 0], [T.acercas + 14, 0.2], [T.todo, 0.2], [T.todo + 14, 1], [99999, 1]]),
});

// proyecta un punto de la placa (x, y, z en px, z hacia la cámara) a la pantalla, igual que el CSS de abajo
const proyectar = (fr: number, p: [number, number, number]): [number, number] => {
  const c = camara(fr);
  const ry = (c.ry * Math.PI) / 180;
  const rx = (c.rx * Math.PI) / 180;
  let [x, y, z] = [p[0] * c.s, p[1] * c.s, (p[2] + c.gz) * c.s];
  // rotateY
  [x, z] = [x * Math.cos(ry) + z * Math.sin(ry), -x * Math.sin(ry) + z * Math.cos(ry)];
  // rotateX
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  const k = P / (P - z);
  return [540 + x * k, CY + (y + c.ty) * k];
};

// ---------- La antena: una espiral rectangular de cobre ----------
const espiral = (() => {
  const m = 26, paso = 13, vueltas = 7;
  const pts: [number, number][] = [];
  let a = m, b = m, c = INLAY - m, d = INLAY - m;
  for (let i = 0; i < vueltas; i++) {
    pts.push([a, b], [c, b], [c, d], [a + paso, d]);
    a += paso; b += paso; c -= paso; d -= paso;
    pts.push([a, b]);
  }
  let largo = 0;
  for (let i = 1; i < pts.length; i++) largo += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return {d: 'M' + pts.map(([x, y]) => `${x} ${y}`).join(' L'), fin: pts[pts.length - 1], largo};
})();

// ---------- Las pantallas del celu ----------
const PantallaCasa: React.FC = () => (
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(170deg, #3A4A6B, #1C2436)'}}>
    <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: FUENTE, fontWeight: 300, fontSize: 64, color: '#FFFFFF'}}>21:12</div>
    <div style={{position: 'absolute', left: 26, right: 26, bottom: 30, height: 74, borderRadius: 26, background: 'rgba(255,255,255,.18)'}} />
  </div>
);
const PantallaGoogle: React.FC<{e: number}> = ({e}) => (
  <div style={{position: 'absolute', inset: 0, background: '#FFFFFF', opacity: Math.min(1, e * 1.6)}}>
    <div style={{position: 'absolute', top: 64, width: '100%', textAlign: 'center', fontFamily: GEO, fontWeight: 700, fontSize: 40}}>
      <span style={{color: '#4285F4'}}>G</span><span style={{color: '#EA4335'}}>o</span><span style={{color: '#FBBC05'}}>o</span><span style={{color: '#4285F4'}}>g</span><span style={{color: '#34A853'}}>l</span><span style={{color: '#EA4335'}}>e</span>
    </div>
    <div style={{position: 'absolute', top: 140, left: 26, right: 26, fontFamily: FUENTE, fontSize: 24, fontWeight: 600, color: '#202124'}}>Calificá tu visita</div>
    <div style={{position: 'absolute', top: 186, left: 26}}>
      <Estrellas tam={34} llenas={0} gris="#DADCE0" />
    </div>
    <div style={{position: 'absolute', top: 250, left: 26, right: 26, height: 150, borderRadius: 12, border: '2px solid #DADCE0'}} />
    <div style={{position: 'absolute', top: 424, right: 26, padding: '10px 22px', borderRadius: 20, background: '#1A73E8', color: '#FFFFFF', fontFamily: FUENTE, fontWeight: 600, fontSize: 20}}>Publicar</div>
  </div>
);
const Celu: React.FC<{google: number; ancho?: number}> = ({google, ancho = 290}) => {
  const alto = ancho * 2.07;
  return (
    <div style={{width: ancho, height: alto, borderRadius: ancho * 0.16, background: '#0B0B0D', padding: ancho * 0.035, boxShadow: '0 30px 60px rgba(0,0,0,.3)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: ancho * 0.13, overflow: 'hidden'}}>
        <PantallaCasa />
        {google > 0 && <PantallaGoogle e={google} />}
        <div style={{position: 'absolute', top: 12, left: '50%', marginLeft: -42, width: 84, height: 24, borderRadius: 12, background: '#000'}} />
      </div>
    </div>
  );
};

// ---------- La placa en 3D, con sus capas ----------
const Placa3D: React.FC = () => {
  const fr = useCurrentFrame();
  const c = camara(fr);
  const s = separa(fr);
  const zV = 1 + s.v * SEP_V;
  const zC = -GROSOR - 1 - s.c * SEP_C;
  // la placa entra al principio y se va para el esquema del truco (vuelve al final)
  const entra = sp(fr, 0, 14, 120);
  const fuera = tramo(fr, T.pero, T.pero + 12) * (1 - tramo(fr, T.comenta - 16, T.comenta - 2));
  const flota = Math.sin(fr / 22) * 8;
  // la antena: el brillo, la energía que corre y el chip que se prende
  const brillo = Math.max(tramo(fr, T.antena - 4, T.antena + 6) * (1 - tramo(fr, T.acercas, T.acercas + 10)) * 0.6, tramo(fr, T.agarra - 2, T.agarra + 8) * (1 - tramo(fr, T.todo, T.todo + 14)));
  const corre = tramo(fr, T.agarra, T.prende) * 1.0;
  const prendido = tramo(fr, T.prende - 2, T.prende + 4) * (1 - tramo(fr, T.todo + 6, T.todo + 20));
  // el escaneo del QR
  const escaneo = tramo(fr, T.escaneas - 4, T.escaneas + 4) * (1 - tramo(fr, T.pero - 6, T.pero + 4));
  const linea = ((fr - T.escaneas) % 30) / 30;
  const junta = tramo(fr, T.mismo - 6, T.mismo + 10) * (1 - tramo(fr, T.pero - 6, T.pero + 4));
  const capa = (z: number, extra: React.CSSProperties = {}): React.CSSProperties => ({position: 'absolute', left: -S / 2, top: -S / 2, width: S, height: S, transform: `translateZ(${z}px)`, ...extra});
  const pvc = Array.from({length: 7}, (_, k) => -k * (GROSOR / 6));
  return (
    <AbsoluteFill style={{perspective: P, perspectiveOrigin: `540px ${CY}px`, opacity: (1 - fuera) * Math.min(1, entra * 1.4)}}>
      <div style={{position: 'absolute', left: 540, top: CY + c.ty + flota * (1 - s.v), transformStyle: 'preserve-3d', transform: `scale(${c.s * (0.85 + 0.15 * entra)}) rotateX(${c.rx}deg) rotateY(${c.ry}deg) translateZ(${c.gz}px)`}}>
        {/* el chip con su antena (el de 60 mm, centrado) */}
        <div style={{position: 'absolute', left: -INLAY / 2, top: -INLAY / 2, width: INLAY, height: INLAY, transform: `translateZ(${zC}px)`, borderRadius: 18, background: 'rgba(250,250,246,.96)', boxShadow: `0 0 ${60 * brillo}px rgba(221,168,80,${0.8 * brillo}), 0 8px 24px rgba(0,0,0,.15)`}}>
          <svg width={INLAY} height={INLAY} style={{position: 'absolute', inset: 0}}>
            <path d={espiral.d} fill="none" stroke="#B87333" strokeWidth={5} strokeLinejoin="round" />
            <path d={espiral.d} fill="none" stroke={`rgba(255,214,120,${brillo})`} strokeWidth={6} strokeLinejoin="round" />
            {corre > 0 && corre < 1 && <path d={espiral.d} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeDasharray={`60 ${espiral.largo}`} strokeDashoffset={-corre * espiral.largo} />}
            {/* el chip, en la punta de adentro de la antena */}
            <rect x={espiral.fin[0] - 4} y={espiral.fin[1] - 14} width={34} height={28} rx={4} fill="#1C1C1E" />
            <rect x={espiral.fin[0] - 4} y={espiral.fin[1] - 14} width={34} height={28} rx={4} fill={`rgba(255,200,90,${prendido})`} />
          </svg>
          {prendido > 0 && <div style={{position: 'absolute', left: espiral.fin[0] + 13 - 70, top: espiral.fin[1] - 70, width: 140, height: 140, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,214,120,${0.9 * prendido}) 0%, rgba(255,214,120,0) 70%)`}} />}
        </div>
        {/* los 3 mm de PVC: el frente blanco y el canto */}
        {pvc.map((z, k) => (
          <div key={k} style={capa(z, {borderRadius: 25, background: k === 0 ? '#F7F6F2' : '#E3E0D8', boxShadow: k === pvc.length - 1 && s.op > 0.9 ? '0 30px 60px rgba(0,0,0,.18)' : undefined, opacity: k === 0 ? s.op : s.op > 0.98 ? 1 : Math.max(0, s.op - 0.85) * 6})} />
        ))}
        {/* el vinilo impreso, adelante (con el escaneo del QR y las dos líneas que van al mismo lugar) */}
        <div style={capa(zV, {borderRadius: 25, overflow: 'visible', opacity: s.op})}>
          <Img src={staticFile('pordentro/placa-bn-hoy.jpg')} style={{position: 'absolute', inset: 0, width: S, height: S, borderRadius: 25}} />
          {escaneo > 0 && (
            <div style={{position: 'absolute', left: S / 2 + QR_P[0] - QR_LADO / 2 - 14, top: S / 2 + QR_P[1] - QR_LADO / 2 - 14, width: QR_LADO + 28, height: QR_LADO + 28, opacity: escaneo}}>
              {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], k) => (
                <div key={k} style={{position: 'absolute', [a ? 'right' : 'left']: 0, [b ? 'bottom' : 'top']: 0, width: 44, height: 44, borderColor: '#DDA850', borderStyle: 'solid', borderWidth: 0, [b ? 'borderBottomWidth' : 'borderTopWidth']: 7, [a ? 'borderRightWidth' : 'borderLeftWidth']: 7, borderRadius: 6}} />
              ))}
              <div style={{position: 'absolute', left: 10, right: 10, top: 14 + linea * (QR_LADO), height: 5, borderRadius: 3, background: 'rgba(221,168,80,.9)', boxShadow: '0 0 14px rgba(221,168,80,.9)'}} />
            </div>
          )}
          {junta > 0 && (
            <svg width={S} height={S + 260} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              {[NFC_P, QR_P].map(([x, y], k) => (
                <path key={k} d={`M ${S / 2 + x} ${S / 2 + y + 40} Q ${S / 2 + x} ${S + 80} ${S / 2} ${S + 150}`} fill="none" stroke="#DDA850" strokeWidth={7} strokeDasharray="16 12" strokeLinecap="round" pathLength={1} strokeDashoffset={0} opacity={junta} />
              ))}
            </svg>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// el celu en 3D, delante de la placa (en el mismo espacio), y lo que viaja entre los dos
const Celu3D: React.FC = () => {
  const fr = useCurrentFrame();
  const c = camara(fr);
  const s = separa(fr);
  const zV = 1 + s.v * SEP_V;
  const zC = -GROSOR - 1 - s.c * SEP_C;
  // primer toque (de frente): entra desde la derecha y se apoya; en "cómo" se va
  const e1 = sp(fr, T.apoyas - 14, 16, 120) * (1 - tramo(fr, T.como - 2, T.como + 12));
  // segundo (desarmada): viene de adelante; en "todo en un toque" se va
  const e2 = sp(fr, T.acercas + 4, 16, 110) * (1 - tramo(fr, T.todo + 2, T.todo + 18));
  if (e1 < 0.005 && e2 < 0.005) return null;
  const uno = e1 >= e2;
  const e = uno ? e1 : e2;
  const AN = 290;
  const AL = AN * 2.07;
  // la parte de arriba del celu (donde está su antena) sobre el símbolo NFC
  const cx = NFC_P[0];
  const cy = NFC_P[1] + AL / 2 - 70;
  // el segundo se queda a unos 4 cm (el alcance del NFC) mientras se explica; en "la abre" se apoya
  const apoya = tramo(fr, T.abre2 - 10, T.abre2);
  const x = cx + (1 - e) * 760;
  const z = uno ? 30 + (1 - e) * 200 : zV + 200 - apoya * 150 + (1 - e) * 300;
  const google = uno ? tramo(fr, T.abre - 2, T.abre + 8) : tramo(fr, T.abre2 - 2, T.abre2 + 8);
  // el campo magnético: anillos que salen del celu y van hasta la antena
  const anillos = fr >= T.genera - 4 && fr < T.todo ? [0, 1, 2, 3, 4] : [];
  // la dirección: puntitos que van del chip al celu
  const bits = fr >= T.manda && fr < T.abre2 + 6 ? Array.from({length: 9}, (_, k) => k) : [];
  return (
    <AbsoluteFill style={{perspective: P, perspectiveOrigin: `540px ${CY}px`, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 540, top: CY + c.ty, transformStyle: 'preserve-3d', transform: `scale(${c.s}) rotateX(${c.rx}deg) rotateY(${c.ry}deg) translateZ(${c.gz}px)`}}>
        {anillos.map((k) => {
          const t = (((fr - T.genera + k * 9) % 45) + 45) % 45 / 45;
          const zz = z - 10 - t * (z - 10 - zC);
          const r = 90 + t * 120;
          return <div key={k} style={{position: 'absolute', left: -r, top: -r, width: r * 2, height: r * 2, borderRadius: '50%', border: `6px solid rgba(138,180,248,${0.85 * Math.sin(t * Math.PI)})`, boxShadow: `0 0 18px rgba(138,180,248,${0.5 * Math.sin(t * Math.PI)})`, transform: `translate3d(${cx * (1 - t) + 0 * t}px, ${NFC_P[1] * (1 - t)}px, ${zz}px)`}} />;
        })}
        {bits.map((k) => {
          const t = Math.min(1, Math.max(0, (fr - T.manda - k * 3) / 22));
          if (t <= 0 || t >= 1) return null;
          const zz = zC + t * (z - 10 - zC);
          return <div key={'b' + k} style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 4, background: '#DDA850', boxShadow: '0 0 16px rgba(221,168,80,.9)', transform: `translate3d(${cx * t + ((k % 3) - 1) * 26}px, ${NFC_P[1] * t + ((k % 2) - 0.5) * 30}px, ${zz}px)`}} />;
        })}
        <div style={{position: 'absolute', left: x - AN / 2, top: cy - AL / 2, transform: `translateZ(${z}px)`, opacity: Math.min(1, e * 1.5)}}>
          <Celu google={google} ancho={AN} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Lo 2D de encima ----------
const Icono: React.FC<{desde: number; hasta: number; x: number; y: number; children: React.ReactNode}> = ({desde, hasta, x, y, children}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 10, 200) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <div style={{position: 'absolute', left: x - 90, top: y - 90, width: 180, height: 180, borderRadius: 40, background: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.4 + 0.6 * e}) rotate(${(1 - e) * -20}deg)`, opacity: Math.min(1, e * 1.5)}}>
      {children}
      <svg width={180} height={180} style={{position: 'absolute', inset: 0}}>
        <line x1={34} y1={146} x2={146} y2={34} stroke="#F0564A" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tramo(fr, desde + 4, desde + 12)} />
      </svg>
    </div>
  );
};
const Bateria = () => (
  <svg width={110} height={64} viewBox="0 0 110 64">
    <rect x={4} y={4} width={92} height={56} rx={12} fill="none" stroke={TINTA} strokeWidth={8} />
    <rect x={98} y={22} width={10} height={20} rx={3} fill={TINTA} />
    <rect x={16} y={16} width={30} height={32} rx={4} fill="#4ADE80" />
  </svg>
);
const Enchufe = () => (
  <svg width={90} height={110} viewBox="0 0 90 110">
    <rect x={26} y={4} width={10} height={26} rx={4} fill={TINTA} />
    <rect x={54} y={4} width={10} height={26} rx={4} fill={TINTA} />
    <path d="M12 30 H78 V52 Q78 78 45 78 Q12 78 12 52 Z" fill={TINTA} />
    <rect x={39} y={78} width={12} height={30} rx={4} fill={TINTA} />
  </svg>
);

// la etiqueta de cada capa, con su rayita hasta la capa (la etiqueta va dx, dy del punto)
const Etiqueta: React.FC<{desde: number; hasta: number; punto: [number, number, number]; dx?: number; dy: number; children: React.ReactNode}> = ({desde, hasta, punto, dx = 0, dy, children}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 12, 200) * (1 - tramo(fr, hasta, hasta + 8));
  const [px, py] = proyectar(fr, punto);
  const lx = Math.min(900, Math.max(180, px + dx));
  const ly = py + dy;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: e}}>
        <line x1={px} y1={py} x2={lx} y2={ly} stroke={TINTA} strokeWidth={4} />
        <circle cx={px} cy={py} r={9} fill="#DDA850" stroke="#FFFFFF" strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: lx, top: ly, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * e})`, opacity: Math.min(1, e * 1.5), background: '#FFFFFF', borderRadius: 18, padding: '10px 20px', fontFamily: GEO, fontWeight: 700, fontSize: 34, color: TINTA, whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(0,0,0,.14)'}}>
        {children}
      </div>
    </>
  );
};

// la dirección que manda el chip
const Direccion: React.FC<{desde: number; hasta: number; x: number; y: number; tam?: number}> = ({desde, hasta, x, y, tam = 34}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const e = sp(fr, desde, 12, 180) * (1 - tramo(fr, hasta, hasta + 8));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * e})`, opacity: Math.min(1, e * 1.5), background: TINTA, color: '#FFFFFF', borderRadius: 999, padding: '12px 28px', fontFamily: FUENTE, fontWeight: 600, fontSize: tam, whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(0,0,0,.25)'}}>
      <span style={{color: '#DDA850'}}>🔗 </span>q.coloznfc.com/r/•••••
    </div>
  );
};

// ---------- El truco: el esquema del camino ----------
const InstaLogo: React.FC<{tam: number}> = ({tam}) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <defs>
      <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#F58529" />
        <stop offset="0.5" stopColor="#DD2A7B" />
        <stop offset="1" stopColor="#515BD4" />
      </linearGradient>
    </defs>
    <rect x={4} y={4} width={92} height={92} rx={26} fill="url(#ig)" />
    <rect x={24} y={24} width={52} height={52} rx={16} fill="none" stroke="#FFFFFF" strokeWidth={7} />
    <circle cx={50} cy={50} r={12} fill="none" stroke="#FFFFFF" strokeWidth={7} />
    <circle cx={66} cy={34} r={4} fill="#FFFFFF" />
  </svg>
);
const GoogleLogo: React.FC<{tam: number}> = ({tam}) => (
  <div style={{fontFamily: GEO, fontWeight: 700, fontSize: tam}}>
    <span style={{color: '#4285F4'}}>G</span><span style={{color: '#EA4335'}}>o</span><span style={{color: '#FBBC05'}}>o</span><span style={{color: '#4285F4'}}>g</span><span style={{color: '#34A853'}}>l</span><span style={{color: '#EA4335'}}>e</span>
  </div>
);
const A_Y = 700, B_Y = 1050, C_Y = 1420; // los tres pasos del camino
const C_X = 660; // el destino, un poco a la derecha (a la izquierda va el celu del dueño)
const Flecha: React.FC<{desde: number; hasta: number; de: [number, number]; a: [number, number]; curva?: number; color?: string}> = ({desde, hasta, de, a, curva = 0, color = TINTA}) => {
  const fr = useCurrentFrame();
  if (fr < desde - 1 || fr > hasta + 8) return null;
  const t = tramo(fr, desde, desde + 12);
  const o = 1 - tramo(fr, hasta, hasta + 8);
  const mx = (de[0] + a[0]) / 2 + curva, my = (de[1] + a[1]) / 2;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: o}}>
      <path d={`M ${de[0]} ${de[1]} Q ${mx} ${my} ${a[0]} ${a[1]}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - t} />
    </svg>
  );
};
const Truco: React.FC = () => {
  const fr = useCurrentFrame();
  const entra = tramo(fr, T.pero + 4, T.pero + 16);
  const sale = tramo(fr, T.comenta - 16, T.comenta - 2);
  if (entra <= 0 || sale >= 1) return null;
  const o = entra * (1 - sale);
  const eA = sp(fr, T.pero + 6, 12, 160);
  const eB = sp(fr, T.sistema - 4, 11, 190);
  const eC = sp(fr, T.esa, 12, 160);
  const tachado = tramo(fr, T.google14 - 2, T.google14 + 6);
  const ticks = [T.cuenta, T.cuenta + 9, T.cuenta + 16, T.cuenta + 22, T.usa, T.usa + 6].filter((t) => fr >= t);
  const usos = 1283 + ticks.length;
  const ultimo = ticks.length ? ticks[ticks.length - 1] : -99;
  const gira = tramo(fr, T.instagram - 6, T.instagram + 6); // el destino se da vuelta: Google → Instagram
  const panel = sp(fr, T.dueno - 6, 13, 150);
  const opcion = tramo(fr, T.instagram - 4, T.instagram + 2);
  const check = fr >= T.sin ? sp(fr, T.sin, 10, 220) : 0;
  const nodo = (e: number): React.CSSProperties => ({position: 'absolute', left: 540, transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * e})`, opacity: Math.min(1, e * 1.5)});
  return (
    <AbsoluteFill style={{opacity: o}}>
      {/* el camino directo, que no es */}
      <Flecha desde={T.esa + 6} hasta={T.pasa + 4} de={[420, A_Y + 110]} a={[C_X - 150, C_Y - 80]} curva={-320} color="#9AA0A6" />
      {tachado > 0 && fr < T.pasa + 12 && (
        <div style={{position: 'absolute', left: 230, top: B_Y - 60, fontSize: 130, fontFamily: GEO, fontWeight: 800, color: '#F0564A', opacity: tachado * (1 - tramo(fr, T.pasa + 4, T.pasa + 12)), transform: `scale(${0.5 + 0.5 * tachado})`}}>✕</div>
      )}
      {/* el camino de verdad: la placa → el sistema → el destino */}
      <Flecha desde={T.pasa} hasta={99999} de={[540, A_Y + 130]} a={[540, B_Y - 120]} />
      <Flecha desde={T.cuenta + 4} hasta={99999} de={[540, B_Y + 110]} a={[C_X, C_Y - 90]} />
      {/* A: la placa (en "sin tocar la placa", el visto) */}
      <div style={{...nodo(eA), top: A_Y}}>
        <div style={{position: 'relative', width: 240, height: 240}}>
          <Img src={staticFile('pordentro/placa-bn-hoy.jpg')} style={{width: 240, height: 240, borderRadius: 12, boxShadow: '0 16px 36px rgba(0,0,0,.2)'}} />
          {check > 0 && <div style={{position: 'absolute', right: -24, top: -24, width: 76, height: 76, borderRadius: '50%', background: '#2E9B57', color: '#FFFFFF', fontSize: 48, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${check})`, boxShadow: '0 8px 20px rgba(0,0,0,.2)'}}>✓</div>}
        </div>
      </div>
      {/* B: el sistema de Coloz, que cuenta cada uso */}
      <div style={{...nodo(eB), top: B_Y}}>
        <div style={{width: 600, padding: '30px 36px', borderRadius: 38, background: '#0E0E0C', boxShadow: '0 22px 50px rgba(0,0,0,.3)', display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{width: 150, height: 66, background: 'linear-gradient(135deg, #F3CC72, #DDA850 45%, #B9832A)', WebkitMaskImage: `url(${staticFile('dosresto/logo-cz.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
          <div>
            <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 44, color: '#F2F0EA'}}>Sistema Coloz</div>
            <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 52, color: '#4ADE80', transform: `scale(${1 + 0.12 * (1 - tramo(fr, ultimo, ultimo + 6))})`, transformOrigin: '0 50%'}}>{usos.toLocaleString('es-AR')} usos</div>
          </div>
        </div>
        {ticks.map((t, k) => {
          const u = tramo(fr, t, t + 18);
          if (u >= 1) return null;
          return <div key={k} style={{position: 'absolute', right: 10 - k * 8, top: -30 - u * 70, fontFamily: GEO, fontWeight: 800, fontSize: 56, color: '#2E9B57', opacity: 1 - u}}>+1</div>;
        })}
      </div>
      {/* C: el destino (Google, y después Instagram) */}
      <div style={{...nodo(eC), top: C_Y, left: C_X, perspective: 1200}}>
        <div style={{width: 480, height: 180, position: 'relative', transformStyle: 'preserve-3d', transform: `rotateX(${gira * 180}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, backfaceVisibility: 'hidden'}}>
            <GoogleLogo tam={76} />
            <div style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 36, color: '#5F6368'}}>reseñas</div>
          </div>
          <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: '#FFFFFF', boxShadow: '0 18px 40px rgba(0,0,0,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)'}}>
            <InstaLogo tam={104} />
            <div style={{fontFamily: GEO, fontWeight: 700, fontSize: 56, color: TINTA}}>Instagram</div>
          </div>
        </div>
      </div>
      {/* el celu del dueño, con el panel: elige a dónde lleva */}
      {panel > 0.01 && (
        <div style={{position: 'absolute', left: 30, top: 1190, width: 250, height: 500, borderRadius: 40, background: '#0B0B0D', padding: 9, transform: `translateX(${(1 - panel) * -420}px) rotate(-6deg)`, boxShadow: '0 24px 50px rgba(0,0,0,.3)'}}>
          <div style={{width: '100%', height: '100%', borderRadius: 32, background: '#0E0E0C', padding: '54px 18px', boxSizing: 'border-box', fontFamily: FUENTE}}>
            <div style={{color: '#8E8C84', fontSize: 22, fontWeight: 600}}>Tu placa lleva a</div>
            {['Google', 'Instagram'].map((d, k) => {
              const elegido = k === 0 ? 1 - opcion : opcion;
              return (
                <div key={d} style={{marginTop: 16, padding: '16px 16px', borderRadius: 16, border: `3px solid rgba(221,168,80,${0.25 + 0.75 * elegido})`, background: `rgba(221,168,80,${0.15 * elegido})`, color: '#F2F0EA', fontSize: 27, fontWeight: 700, display: 'flex', justifyContent: 'space-between'}}>
                  {d}
                  <span style={{color: '#DDA850', opacity: elegido}}>●</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- Los textos de arriba ----------
const CLAVES: string[][] = [['batería'], ['cables'], ['Google'], ['cómo'], ['mirá'], ['vinilo'], ['PVC'], ['esto'], ['chip', 'antena'], ['celular'], ['campo', 'magnético'], ['antena'],
  ['energía'], ['dirección', 'web'], ['abre'], ['toque'], ['NFC'], ['QR'], ['truco'], ['directo'], ['sistema'], ['cuenta'], ['Instagram'], ['placa']];
const GRUPOS: Grupo[] = CLAVES.map((clave, k): Grupo => (k === CLAVES.length - 1 ? {nota: k, clave, hasta: T.comenta - 3} : {nota: k, clave}));

const Sonidos: React.FC = () => {
  const lista: [number, string, number][] = [
    [0, 'woosh-grave', 0.3], [T.bateria, 'pop', 0.3], [T.bateria + 6, 'record-scratch', 0.18], [T.cables, 'pop', 0.3],
    [T.apoyas - 10, 'whoosh', 0.28], [T.apoyas + 8, 'ding', 0.3], [T.como, 'vine-boom', 0.35],
    [T.mira, 'whoosh', 0.3], [T.adelante, 'woosh-grave', 0.3], [T.adelante + 10, 'pop', 0.2], [T.atras, 'pop', 0.22], [T.escondido, 'whip', 0.3], [T.esto, 'fahhh', 0.4],
    [T.antena, 'ding', 0.22], [T.acercas - 4, 'whoosh', 0.28], [T.genera, 'zoom', 0.3], [T.agarra, 'switch', 0.3], [T.prende, 'cha-ching', 0.32],
    [T.manda, 'whip', 0.25], [T.direccion, 'pop', 0.25], [T.abre2, 'ding', 0.3], [T.todo, 'woosh-grave', 0.28],
    [T.escaneas, 'obturador', 0.35], [T.mismo, 'pop', 0.25],
    [T.pero, 'whoosh', 0.3], [T.truco, 'tun', 0.4], [T.google14, 'price-is-right-fail', 0.22], [T.pasa, 'whip', 0.25], [T.sistema, 'pop', 0.25],
    [T.dueno, 'whoosh', 0.22], [T.instagram - 2, 'switch', 0.35], [T.sin, 'ding', 0.3],
    [T.comenta, 'ding', 0.32],
  ];
  for (const t of [T.cuenta, T.cuenta + 9, T.cuenta + 16, T.cuenta + 22, T.usa, T.usa + 6]) lista.push([t, 'mouse-click', 0.3]);
  for (let fr = T.escaneas + 2; fr < T.mismo; fr += 30) lista.push([fr, 'pip', 0.12]);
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

export const PorDentro: React.FC<{perfil?: boolean}> = ({perfil = false}) => {
  const fr = useCurrentFrame();
  const s = separa(fr);
  const zV = 1 + s.v * SEP_V;
  const zC = -GROSOR - 1 - s.c * SEP_C;
  // el resplandor dorado detrás de la placa
  const halo = 0.55 + 0.15 * Math.sin(fr / 18);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #FFFDF8 0%, #F1ECE1 55%, #E2DBCD 100%)'}}>
      <div style={{position: 'absolute', left: 540 - 520, top: CY - 520, width: 1040, height: 1040, borderRadius: '50%', background: `radial-gradient(circle, rgba(233,180,76,${0.35 * halo}) 0%, rgba(233,180,76,0) 65%)`}} />
      {/* la sombra en el piso */}
      <div style={{position: 'absolute', left: 540 - 300, top: CY + 430, width: 600, height: 70, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,.16) 0%, rgba(0,0,0,0) 70%)', opacity: 1 - tramo(fr, T.pero, T.pero + 12) * (1 - tramo(fr, T.comenta - 16, T.comenta - 2))}} />
      <Placa3D />
      <Celu3D />

      {/* "no tiene batería", "ni cables" */}
      <Icono desde={T.bateria - 2} hasta={T.apoyas - 12} x={820} y={640}>
        <Bateria />
      </Icono>
      <Icono desde={T.cables - 2} hasta={T.apoyas - 12} x={260} y={640}>
        <Enchufe />
      </Icono>
      {/* "¿cómo puede ser?" */}
      {fr >= T.como - 2 && fr < T.mira + 6 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: GEO, fontWeight: 800, fontSize: 170, color: '#DDA850', opacity: sp(fr, T.como - 2, 9, 220) * (1 - tramo(fr, T.mira - 2, T.mira + 6)), transform: `scale(${0.5 + 0.5 * sp(fr, T.como - 2, 9, 220)}) rotate(${Math.sin(fr / 3) * 4}deg)`}}>?</div>
      )}

      {/* las capas, con la etiqueta arriba de cada una */}
      <Etiqueta desde={T.vinilo - 6} hasta={T.esto + 6} punto={[0, -S / 2, zV]} dy={-90}>Vinilo impreso</Etiqueta>
      <Etiqueta desde={T.tres - 4} hasta={T.esto + 6} punto={[0, -S / 2, -GROSOR / 2]} dy={-70}>PVC de 3 mm</Etiqueta>
      <Etiqueta desde={T.esto - 2} hasta={T.esto + 8} punto={[0, -INLAY / 2, zC]} dy={-60}>Chip NFC</Etiqueta>
      <Etiqueta desde={T.antena - 2} hasta={T.acercas - 4} punto={[INLAY / 2 - 26, INLAY / 2 - 60, zC]} dy={170} dx={60}>Antena</Etiqueta>

      {/* la dirección que manda el chip, al lado del celu */}
      <Direccion desde={T.direccion - 2} hasta={T.todo} x={540} y={1560} />
      {/* "y si tu celular no tiene NFC, escaneás el QR, que lleva al mismo lugar" */}
      <Direccion desde={T.mismo + 6} hasta={T.pero - 4} x={540} y={CY + 445} />

      <Truco />

      <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
      <Logo desde={T.comenta - 4} nfc={T.comenta + 4} top={perfil ? 330 : 300} escala={perfil ? 1 : 0.82} />
      {perfil ? null : <Comenta desde={T.comenta + 6} sigue={T.y17} top={570} pildora="Comentá NFC" bajada="y te cuento cómo." />}
      {perfil ? null : <Confeti desde={T.comenta + 7} y={620} />}

      <Sequence from={INICIO} layout="none" durationInFrames={perfil ? T.comenta - 2 - INICIO : undefined}>
        <Audio src={staticFile('pordentro/colo/voz.wav')} />
      </Sequence>
      <Sonidos />
    </AbsoluteFill>
  );
};

export const PorDentroPerfil: React.FC = () => <PorDentro perfil />;
