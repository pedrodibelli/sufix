// #62 · "¿El dueño puede borrar tu reseña?" (25/10/2026). Curiosidad con debate: el dueño no puede borrar una reseña;
// puede denunciarla y Google decide (saca las que rompen sus reglas: insultos, falsas, de alguien que no fue) y puede
// contestar en público. Una mala no se borra: se tapa con buenas. Cierre: "comentá si te borraron una reseña".
//   1. La reseña de una estrella (título).
//   2. NO: el botón de borrar no existe para el dueño.
//   3. Denunciar: Google decide con sus reglas.
//   4. Insulto, falsa, nunca fue: se borra.
//   5. Una opinión: se queda.
//   6. La respuesta del dueño, que ve todo el mundo.
//   7. Se tapa: caen las buenas encima.
//   8. Con 240 buenas, una mala casi no se ve.
//   9. El mostrador de American Cotton y el toque (tomas reales).
//  10. "COMENTÁ".
// Todo lo de las reseñas es inventado y dice EJEMPLO. Voz: genérica hasta que Pedro grabe la suya (`node voz.mjs 62`).
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import subs from '../../../public/subs/62.json';
import {Estrellas, FPS, Fondo, TituloGancho, frena, pulso, rampa, resorte, suave} from '../../coloz/escena';
import {GuiaTikTok} from '../../coloz/GuiaTikTok';
import {lector} from '../../coloz/guion';
import {COLOR, FUENTE, cargarFuente} from '../../coloz/marca';
import {Sonidos} from '../../coloz/Sonidos';
import {Subtitulos, type Palabra} from '../../coloz/Subtitulos';
import type {Sonido} from '../../coloz/tipos';

cargarFuente();

const PALABRAS = subs as Palabra[];
const {dice, termina} = lector(PALABRAS, '62');

const T = {
  borrar1: dice('borrar', 1),
  no1: dice('no', 1),
  odie: dice('odie'),
  borrar2: dice('borrar', 2),
  lo1: dice('lo', 1) - 0.06,
  denunciarla: dice('denunciarla'),
  google1: dice('google', 1),
  reglas: dice('reglas'),
  si1: dice('si', 2) - 0.06, // "Si es un insulto…" (la 1 es "decide si rompe")
  insulto: dice('insulto'),
  falsa: dice('falsa'),
  nunca: dice('nunca'),
  saca: dice('saca'),
  opinion: dice('opinión') - 0.3,
  queda: dice('queda'),
  lo2: dice('lo', 2) - 0.06,
  contestarte: dice('contestarte'),
  respuesta: dice('respuesta'),
  mundo: dice('mundo'),
  por: dice('por') - 0.06,
  tapa: dice('tapa'),
  con: dice('con') - 0.06,
  nota: dice('nota'),
  yo: dice('yo') - 0.06,
  cliente: dice('cliente') - 0.08,
  comenta: dice('comentá'),
  fin: termina('reseña', 3),
};
export const DURACION_62 = Math.round((T.fin + 1.4) * FPS) / FPS;

const LETRA: React.CSSProperties = {fontFamily: FUENTE, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap'};
const contorno = (px: number): React.CSSProperties => ({WebkitTextStroke: `${px}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 10px 26px rgba(0,0,0,0.6)'});
const ORO = COLOR.dorado;
const ROJO = COLOR.rojo;
const VERDE = COLOR.verde;

// Una reseña (inventada).
const Tarjeta: React.FC<{nombre: string; color: string; estrellas: number; texto: string; ancho?: number; borde?: string; children?: React.ReactNode}> = ({nombre, color, estrellas, texto, ancho = 840, borde, children}) => (
  <div style={{position: 'relative', width: ancho, padding: '26px 32px', borderRadius: 34, background: '#1B1B1B', boxShadow: '0 22px 50px rgba(0,0,0,0.6), 0 0 0 2px rgba(255,255,255,0.06)', border: borde ? `5px solid ${borde}` : undefined, fontFamily: FUENTE}}>
    <div style={{fontSize: 24, fontWeight: 750, letterSpacing: '0.2em', color: ORO, marginBottom: 10}}>EJEMPLO</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 70, height: 70, borderRadius: 35, background: color, color: '#fff', fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{nombre[0]}</div>
      <div>
        <div style={{color: '#EDEDED', fontWeight: 700, fontSize: 40}}>{nombre}</div>
        <Estrellas valor={estrellas} tam={34} paso={38} />
      </div>
    </div>
    <div style={{color: '#D6D6D6', fontSize: 40, marginTop: 14, lineHeight: 1.25}}>{texto}</div>
    {children}
  </div>
);

// 1 y 2. La reseña de una estrella y el NO.
const NoBorra: React.FC<{t: number}> = ({t}) => {
  const sale = rampa(t, T.lo1 - 0.1, T.lo1 + 0.2, suave);
  if (sale >= 1) return null;
  const no = resorte(t, T.no1 - 0.08, 9, 250);
  const boton = rampa(t, T.no1 + 0.2, T.no1 + 0.5);
  const toca = t >= T.borrar2 - 0.1;
  const rebota = toca ? Math.sin((t - T.borrar2 + 0.1) * 45) * 16 * Math.max(0, 1 - (t - T.borrar2 + 0.1) * 3) : 0;
  return (
    <AbsoluteFill style={{opacity: 1 - sale, transform: `translateX(${-900 * sale}px)`}}>
      <div style={{position: 'absolute', left: 70, top: 720, transform: `translateX(${rebota}px)`}}>
        <Tarjeta nombre="Carlos D." color="#6D4C41" estrellas={1} texto="Pésima atención, no vuelvo más." borde={ROJO}>
          {boton > 0 ? (
            <div style={{display: 'flex', gap: 18, marginTop: 22, opacity: boton}}>
              <div style={{position: 'relative', padding: '12px 26px', borderRadius: 22, background: '#2A2A2A', color: '#777', fontWeight: 700, fontSize: 36}}>
                🗑️ Borrar
                <svg width="100%" height="100%" style={{position: 'absolute', left: 0, top: 0}} preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M 5 90 L 95 10" stroke={ROJO} strokeWidth={6} vectorEffect="non-scaling-stroke" />
                </svg>
              </div>
            </div>
          ) : null}
        </Tarjeta>
      </div>
      {toca ? <div style={{position: 'absolute', left: 300, top: 1150, fontSize: 130, transform: `translate(-50%, -50%) rotate(-20deg) scale(${resorte(t, T.borrar2 - 0.2, 12, 230)})`}}>👆</div> : null}
      {no > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 560, transform: `translate(-50%, -50%) rotate(-8deg) scale(${2 - no})`, opacity: Math.min(1, no * 1.5), border: `12px solid ${ROJO}`, color: ROJO, borderRadius: 30, padding: '0 40px', ...LETRA, fontSize: 200, background: 'rgba(14,14,12,0.85)'}}>NO</div>
      ) : null}
    </AbsoluteFill>
  );
};

// 3. Denunciar: Google decide.
const Denuncia: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.lo1 - 0.05, T.lo1 + 0.25, frena);
  const sale = rampa(t, T.si1 - 0.1, T.si1 + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const bandera = resorte(t, T.lo1 + 0.1, 10, 230) * (1 + 0.12 * pulso(t, T.denunciarla, 0.4));
  const juez = resorte(t, T.google1 - 0.1, 11, 200);
  const reglas = rampa(t, T.reglas - 0.25, T.reglas + 0.2);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <div style={{position: 'absolute', left: 490, top: 620, transform: `translate(-50%, -50%) scale(${bandera})`, display: 'flex', alignItems: 'center', gap: 20, padding: '20px 40px', borderRadius: 40, background: '#F5F1E8', color: COLOR.negro, ...LETRA, fontSize: 64, boxShadow: '0 20px 40px rgba(0,0,0,0.5)'}}>🚩 Denunciar</div>
      <div style={{position: 'absolute', left: 490, top: 1000, transform: `translate(-50%, -50%) scale(${juez})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <div style={{fontSize: 210, transform: `rotate(${Math.sin(t * 6) * 6 * pulso(t, T.reglas, 0.6)}deg)`}}>⚖️</div>
        <div style={{...LETRA, ...contorno(12), fontSize: 80, color: '#FFFFFF'}}>Google decide</div>
      </div>
      {reglas > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1260, transform: `translate(-50%, 0) scale(${0.8 + 0.2 * reglas})`, opacity: reglas, padding: '16px 30px', borderRadius: 24, background: '#1B1D22', border: `3px solid ${ORO}`, ...LETRA, fontSize: 48, color: ORO}}>📋 SUS REGLAS</div>
      ) : null}
    </AbsoluteFill>
  );
};

// 4. Insulto, falsa, nunca fue: se borra.
const SeBorran: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.si1 - 0.05, T.si1 + 0.25, frena);
  const sale = rampa(t, T.opinion - 0.1, T.opinion + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const casos: [string, string, number][] = [
    ['🤬', 'Insulto', T.insulto],
    ['🎭', 'Falsa', T.falsa],
    ['🚫', 'Nunca fue', T.nunca],
  ];
  const vuelan = rampa(t, T.saca - 0.15, T.saca + 0.45, (x) => x * x);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      {casos.map(([ic, etq, en], k) => {
        const e = resorte(t, en - 0.2, 12, 220);
        const x0 = 490;
        const y0 = 560 + k * 230;
        return (
          <div key={k} style={{position: 'absolute', left: x0 + (490 - x0) * vuelan, top: y0 + (1400 - y0) * vuelan, transform: `translate(-50%, -50%) scale(${e * (1 - 0.75 * vuelan)}) rotate(${vuelan * (k - 1) * 40}deg)`, opacity: 1 - vuelan * 0.8, display: 'flex', alignItems: 'center', gap: 24, padding: '18px 34px', borderRadius: 30, background: '#1B1B1B', border: `4px solid ${ROJO}`, boxShadow: '0 16px 34px rgba(0,0,0,0.5)'}}>
            <span style={{fontSize: 90}}>{ic}</span>
            <span style={{...LETRA, fontSize: 64, color: '#FFFFFF'}}>{etq}</span>
            <span style={{...LETRA, fontSize: 70, color: ROJO, transform: `scale(${resorte(t, en + 0.15, 10, 260)})`}}>✗</span>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 490, top: 1440, transform: `translate(-50%, -50%) scale(${1 + 0.12 * pulso(t, T.saca + 0.3, 0.4)})`, fontSize: 200, opacity: rampa(t, T.nunca, T.nunca + 0.3)}}>🗑️</div>
      {t >= T.saca ? <div style={{position: 'absolute', left: 490, top: 1180, transform: `translate(-50%, -50%) scale(${resorte(t, T.saca, 10, 240)})`, background: ROJO, color: '#fff', borderRadius: 24, padding: '10px 34px', ...LETRA, fontSize: 70}}>SE BORRA</div> : null}
    </AbsoluteFill>
  );
};

// 5 a 7. La opinión que se queda, la respuesta del dueño y las buenas que la tapan.
const BUENAS = [
  {nombre: 'Lucía F.', color: '#00897B', texto: '¡Todo riquísimo!'},
  {nombre: 'Martín G.', color: '#3949AB', texto: 'Excelente atención'},
  {nombre: 'Sol P.', color: '#D81B60', texto: 'Volvemos seguro'},
  {nombre: 'Juan R.', color: '#F4511E', texto: 'El mejor del barrio'},
  {nombre: 'Ana L.', color: '#8E24AA', texto: 'Súper recomendable'},
];
const Opinion: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.opinion - 0.05, T.opinion + 0.25, frena);
  const sale = rampa(t, T.con - 0.1, T.con + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const queda = resorte(t, T.queda - 0.1, 10, 240);
  const resp = rampa(t, T.contestarte - 0.2, T.contestarte + 0.2);
  const texto = '¡Gracias por avisar! Ya lo estamos mejorando 🙏';
  const escribe = Math.floor(rampa(t, T.contestarte, T.respuesta + 0.4, (x) => x) * texto.length);
  const ojos = rampa(t, T.mundo - 0.4, T.mundo);
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <div style={{position: 'absolute', left: 70, top: 560}}>
        <Tarjeta nombre="Paula M." color="#1E88E5" estrellas={2} texto="La pizza llegó un poco fría.">
          {resp > 0 ? (
            <div style={{marginTop: 20, padding: '18px 22px', borderRadius: 22, background: '#262626', borderLeft: `6px solid ${ORO}`, opacity: resp}}>
              <div style={{color: ORO, fontWeight: 700, fontSize: 30}}>Respuesta del propietario</div>
              <div style={{color: '#E0E0E0', fontSize: 36, marginTop: 6}}>{texto.slice(0, escribe)}</div>
            </div>
          ) : null}
        </Tarjeta>
      </div>
      {queda > 0 && t < T.lo2 + 0.3 ? <div style={{position: 'absolute', left: 490, top: 1080, transform: `translate(-50%, -50%) scale(${queda})`, background: VERDE, color: COLOR.negro, borderRadius: 24, padding: '10px 34px', ...LETRA, fontSize: 70}}>✓ SE QUEDA</div> : null}
      {ojos > 0
        ? Array.from({length: 8}, (_, k) => (
            <div key={k} style={{position: 'absolute', left: 120 + k * 105, top: 1260 + (k % 2) * 50, fontSize: 80, transform: `scale(${resorte(t, T.mundo - 0.4 + k * 0.05, 11, 240)})`}}>👀</div>
          ))
        : null}
      {/* las buenas que la tapan */}
      {BUENAS.map((b, k) => {
        const cae = resorte(t, T.tapa - 0.5 + k * 0.1, 14, 200);
        if (cae <= 0) return null;
        return (
          <div key={k} style={{position: 'absolute', left: 70 + ((k * 37) % 30) - 15, top: 560 + k * 26 - (1 - cae) * 1500, transform: `rotate(${((k * 53) % 9) - 4}deg)`}}>
            <Tarjeta nombre={b.nombre} color={b.color} estrellas={5} texto={b.texto} borde={ORO} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 8. Con 240 buenas, una mala casi no se ve.
const UnaEntreMuchas: React.FC<{t: number}> = ({t}) => {
  const p = rampa(t, T.con - 0.05, T.con + 0.25, frena);
  const sale = rampa(t, T.yo - 0.1, T.yo + 0.15);
  if (p <= 0 || sale >= 1) return null;
  const busca = rampa(t, T.nota - 0.5, T.nota, suave);
  const roja = 157;
  return (
    <AbsoluteFill style={{opacity: p * (1 - sale)}}>
      <div style={{position: 'absolute', left: 490, top: 500, transform: 'translate(-50%, 0)', display: 'flex', alignItems: 'center', gap: 16}}>
        <span style={{...LETRA, ...contorno(12), fontSize: 110, color: '#FFFFFF'}}>4,8</span>
        <Estrellas valor={4.8} tam={56} paso={62} />
      </div>
      <div style={{position: 'absolute', left: 490, top: 690, transform: 'translate(-50%, 0)', display: 'grid', gridTemplateColumns: 'repeat(20, 34px)', gap: 5}}>
        {Array.from({length: 240}, (_, k) => {
          const e = rampa(t, T.con + k * 0.004, T.con + k * 0.004 + 0.2);
          return <div key={k} style={{width: 34, height: 34, borderRadius: 8, background: k === roja ? ROJO : ORO, opacity: e * (k === roja ? 1 : 1 - 0.55 * busca), transform: `scale(${k === roja ? 1 + 0.5 * busca : 1})`, boxShadow: k === roja && busca > 0.5 ? `0 0 20px ${ROJO}` : undefined}} />;
        })}
      </div>
      <div style={{position: 'absolute', left: 490, top: 1220, transform: 'translate(-50%, 0)', ...LETRA, ...contorno(10), fontSize: 64, color: '#FFFFFF', opacity: busca}}>
        1 mala entre <span style={{color: ORO}}>240</span> buenas
      </div>
    </AbsoluteFill>
  );
};

// 9. Las tomas reales.
const Tomas: React.FC<{t: number}> = ({t}) => {
  if (t < T.yo || t >= T.comenta) return null;
  const segunda = t >= T.cliente;
  const desde = segunda ? T.cliente : T.yo;
  const e = rampa(t, desde, desde + 0.25, frena);
  if (!segunda) {
    return (
      <AbsoluteFill style={{transform: `translateX(${900 * (1 - e)}px)`}}>
        <Img src={staticFile('crudos/45-mostrador.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${1.04 + 0.06 * rampa(t, T.yo, T.cliente, (x) => x)})`}} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{transform: `scale(${1.08 - 0.08 * e})`}}>
      <Sequence from={Math.round(T.cliente * FPS)} layout="none">
        <OffthreadVideo src={staticFile('crudos/42n-toque.mp4')} startFrom={Math.round(0.4 * FPS)} muted style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover'}} />
      </Sequence>
    </AbsoluteFill>
  );
};

// 10. El cierre.
const Cierre: React.FC<{t: number}> = ({t}) => {
  if (t < T.comenta - 0.1) return null;
  const entra = rampa(t, T.comenta - 0.1, T.comenta + 0.2, frena);
  const a = resorte(t, T.comenta - 0.05, 10, 230);
  const b = resorte(t, T.comenta + 0.4, 11, 220);
  return (
    <AbsoluteFill style={{transform: `translateX(${1000 * (1 - entra)}px)`}}>
      <Fondo t={t} tono="dorado" />
      <div style={{position: 'absolute', left: 490, top: 740, transform: `translate(-50%, -50%) scale(${a}) rotate(${Math.sin(t * 4) * 4}deg)`, fontSize: 220}}>💬</div>
      <div style={{position: 'absolute', left: 490, top: 990, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * a})`, ...LETRA, ...contorno(14), fontSize: 124, color: '#FFFFFF'}}>COMENTÁ</div>
      {b > 0 ? (
        <div style={{position: 'absolute', left: 490, top: 1150, transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * b})`, opacity: Math.min(1, b * 2), ...LETRA, ...contorno(11), fontSize: 58, color: ORO, textAlign: 'center', lineHeight: 1.15}}>
          si alguna vez te
          <br />borraron una reseña
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
const SONIDOS: Sonido[] = [
  {en: 0.02, sfx: 'whoosh', vol: 0.28},
  {en: T.borrar1 - 0.05, sfx: 'tun', vol: 0.3},
  {en: T.no1 - 0.06, sfx: 'punch', vol: 0.45}, // NO
  {en: T.no1 + 0.2, sfx: 'mouse-click', vol: 0.3},
  {en: T.borrar2 - 0.1, sfx: 'price-is-right-fail', vol: 0.22}, // no se puede
  {en: T.lo1, sfx: 'whip', vol: 0.28},
  {en: T.denunciarla - 0.15, sfx: 'chasquido', vol: 0.34},
  {en: T.google1 - 0.1, sfx: 'woosh-grave', vol: 0.28},
  {en: T.reglas - 0.2, sfx: 'page-turn', vol: 0.36},
  {en: T.insulto - 0.05, sfx: 'record-scratch', vol: 0.2},
  {en: T.insulto + 0.15, sfx: 'mouse-click', vol: 0.36},
  {en: T.falsa + 0.15, sfx: 'mouse-click', vol: 0.36},
  {en: T.nunca + 0.15, sfx: 'mouse-click', vol: 0.36},
  {en: T.saca - 0.1, sfx: 'whoosh', vol: 0.28},
  {en: T.saca + 0.3, sfx: 'tun', vol: 0.32},
  {en: T.opinion, sfx: 'whoosh', vol: 0.24},
  {en: T.queda - 0.1, sfx: 'ding', vol: 0.3},
  {en: T.contestarte - 0.2, sfx: 'transicion', vol: 0.22},
  ...Array.from({length: 6}, (_, k): Sonido => ({en: T.contestarte + k * 0.22, sfx: 'mouse-click', vol: 0.16})),
  {en: T.mundo - 0.4, sfx: 'zoom', vol: 0.22},
  {en: T.tapa - 0.5, sfx: 'whoosh', vol: 0.26},
  {en: T.tapa - 0.1, sfx: 'tun', vol: 0.34},
  {en: T.con, sfx: 'zoom', vol: 0.24}, // la grilla
  {en: T.nota - 0.3, sfx: 'ding', vol: 0.28},
  {en: T.yo, sfx: 'whip', vol: 0.28}, // las tomas
  {en: T.cliente, sfx: 'chasquido', vol: 0.3},
  {en: T.comenta - 0.1, sfx: 'whoosh', vol: 0.26},
];

// Sin subtítulo: el título y el cierre.
const SUBS = PALABRAS.filter((w) => {
  const s = w.startMs / 1000;
  return s >= T.no1 - 0.05 && s < T.comenta - 0.05;
});

export const V62: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const golpe = pulso(t, T.no1, 0.35) + pulso(t, T.tapa, 0.35);
  const sacude = Math.sin(t * 90) * 12 * golpe;
  return (
    <AbsoluteFill style={{backgroundColor: COLOR.negro}}>
      <AbsoluteFill style={{transform: `translate(${sacude}px, ${sacude * 0.4}px)`}}>
        {t < T.yo + 0.3 ? <Fondo t={t} tono={t < T.lo1 ? 'rojo' : 'azul'} /> : null}
        <NoBorra t={t} />
        <Denuncia t={t} />
        <SeBorran t={t} />
        <Opinion t={t} />
        <UnaEntreMuchas t={t} />
        <Tomas t={t} />
        <Cierre t={t} />
        {t < T.no1 + 0.3 ? (
          <TituloGancho
            t={t}
            renglones={[
              {texto: '¿EL DUEÑO PUEDE', tam: 96},
              {texto: 'BORRAR TU RESEÑA?', tam: 84, dorado: true},
            ]}
            sale={T.no1 - 0.05}
            late={T.borrar1}
          />
        ) : null}
      </AbsoluteFill>
      <Subtitulos
        palabras={SUBS}
        doradas={['No.', 'odie,', 'denunciarla,', 'Google', 'reglas.', 'saca.', 'opinión,', 'queda.', 'contestarte.', 'mundo.', 'tapa.', 'nota.', 'placas']}
        alturas={[
          {desde: 0, hasta: T.yo, y: 1620},
          {desde: T.yo, hasta: 999, y: 330},
        ]}
      />
      <Audio src={staticFile('crudos/62-voz.wav')} />
      <Sonidos sonidos={SONIDOS} />
      <GuiaTikTok />
    </AbsoluteFill>
  );
};
