// Los celulares de "Dos heladerías 3D": la búsqueda "heladería" en Google (Brisamar primera, Monteluna recién en el
// puesto 9) y la reseña que se abre al apoyar el celu en la placa. Todo inventado y con "EJEMPLO" a la vista.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {FUENTE} from '../../coloz/marca';
import {Estrellas, GEO, ORO, sp, tramo} from '../dosresto/capas';
import {Cono} from './capas';
import {BRISAMAR, MONTELUNA, SABORES} from './heladerias';

const G = {azul: '#1A73E8', gris: '#5F6368', linea: '#DADCE0', verde: '#188038', rojo: '#D93025'};

const LogoGoogle: React.FC<{tam?: number}> = ({tam = 64}) => (
  <div style={{fontFamily: GEO, fontWeight: 600, fontSize: tam, letterSpacing: '-0.02em', textAlign: 'center'}}>
    {[['G', '#4285F4'], ['o', '#EA4335'], ['o', '#FBBC05'], ['g', '#4285F4'], ['l', '#34A853'], ['e', '#EA4335']].map(([l, c], k) => (
      <span key={k} style={{color: c}}>{l}</span>
    ))}
  </div>
);
const Lupa: React.FC = () => (
  <svg width="30" height="30" viewBox="0 0 24 24">
    <circle cx="10" cy="10" r="6.5" stroke="#5F6368" strokeWidth="2.4" fill="none" />
    <path d="M15 15l5.5 5.5" stroke="#5F6368" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export type Item = {nombre: string; nota: number; cuantas: number; bolas: [string, string]; distancia: string};
// el dibujito de cada resultado (el cucurucho en las heladerías, un pez en los acuarios), con los dos colores del local
export type Icono = React.FC<{bolas: [string, string]; tam?: number}>;
// la lista de resultados: la del helado normal y 600 reseñas, primera; la del mejor helado, novena
export const LISTA: Item[] = [
  {nombre: 'Brisamar', nota: 4.3, cuantas: 600, bolas: BRISAMAR.bolas, distancia: '150 m'},
  {nombre: 'Frioletto', nota: 4.4, cuantas: 412, bolas: [SABORES[4], SABORES[0]], distancia: '600 m'},
  {nombre: 'Nevadito', nota: 4.5, cuantas: 356, bolas: [SABORES[2], SABORES[8]], distancia: '900 m'},
  {nombre: 'Cremolina', nota: 4.2, cuantas: 298, bolas: [SABORES[1], SABORES[5]], distancia: '1,1 km'},
  {nombre: 'Gelatuco', nota: 4.1, cuantas: 251, bolas: [SABORES[6], SABORES[3]], distancia: '1,3 km'},
  {nombre: 'Dulcenube', nota: 4.6, cuantas: 204, bolas: [SABORES[10], SABORES[2]], distancia: '1,6 km'},
  {nombre: 'Polarcito', nota: 4.0, cuantas: 177, bolas: [SABORES[11], SABORES[0]], distancia: '1,8 km'},
  {nombre: 'Copito', nota: 4.3, cuantas: 139, bolas: [SABORES[7], SABORES[8]], distancia: '2 km'},
  {nombre: 'Monteluna', nota: 4.9, cuantas: 23, bolas: MONTELUNA.bolas, distancia: '150 m'},
  {nombre: 'Glaciar', nota: 4.2, cuantas: 98, bolas: [SABORES[5], SABORES[1]], distancia: '2,4 km'},
];
const ALTO_ITEM = 152;

const Fila: React.FC<{it: Item; puesto: number; marca?: number; toque?: number; categoria?: string; Dibujo?: Icono}> = ({it, puesto, marca = 0, toque = 0, categoria = 'Heladería', Dibujo = Cono}) => (
  <div style={{position: 'relative', height: ALTO_ITEM, padding: '16px 24px 0 26px', borderBottom: `1px solid ${G.linea}`, display: 'flex', gap: 16, background: marca > 0 ? `rgba(217,48,37,${0.07 * marca})` : '#FFFFFF'}}>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 10}}>
        <span style={{fontFamily: GEO, fontWeight: 700, fontSize: 22, color: marca > 0.5 ? G.rojo : '#9AA0A6'}}>{puesto}.</span>
        <span style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 30, color: '#1F1F1F'}}>{it.nombre}</span>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 7, fontFamily: FUENTE, fontSize: 22, color: G.gris, marginTop: 4}}>
        <span style={{color: '#1F1F1F', fontWeight: 600}}>{it.nota.toFixed(1).replace('.', ',')}</span>
        <Estrellas llenas={it.nota} tam={21} />
        <span>({it.cuantas.toLocaleString('es-AR')})</span>
      </div>
      <div style={{fontFamily: FUENTE, fontSize: 21, color: G.gris, marginTop: 4}}>{categoria} · {it.distancia}</div>
      <div style={{fontFamily: FUENTE, fontSize: 21, marginTop: 2}}>
        <span style={{color: G.verde, fontWeight: 600}}>Abierto</span>
        <span style={{color: G.gris}}> · Cierra a las 0:00</span>
      </div>
    </div>
    <div style={{width: 112, height: 112, borderRadius: 16, background: `linear-gradient(160deg, ${it.bolas[1]}55, ${it.bolas[0]}AA)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Dibujo bolas={it.bolas} tam={62} />
    </div>
    {marca > 0 && <div style={{position: 'absolute', inset: 0, border: `5px solid ${G.rojo}`, borderRadius: 14, opacity: marca}} />}
    {toque > 0 && toque < 1 && (
      <div style={{position: 'absolute', left: 280, top: 70, width: 160, height: 160, marginLeft: -80, marginTop: -80, borderRadius: 160, background: `rgba(60,64,67,${0.28 * (1 - toque)})`, transform: `scale(${0.3 + toque})`}} />
    )}
  </div>
);

// ---------- La búsqueda en Google ----------
// escribe: cuándo empieza y termina de escribir "heladería"; resultados: aparecen el mapa y la lista; ovalo: el
// óvalo dorado en la primera ("¿cuál le aparece primero?"); toque: el dedo la toca ("¿cuál le da más confianza?");
// baja: la lista baja hasta Monteluna (el spoiler) y llega en `nueve`; burbuja: lo que dicen de su helado.
export type Busqueda = {texto: string; lista: Item[]; categoria: string; Dibujo: Icono; opinion: string};
const HELADERIAS: Busqueda = {texto: 'heladería', lista: LISTA, categoria: 'Heladería', Dibujo: Cono, opinion: '“El mejor helado que probé.”'};
export const PantallaBusqueda: React.FC<{escribe: [number, number]; resultados: number; ovalo: number; toque: number; baja: number; nueve: number; burbuja: number; b?: Busqueda}> = ({escribe, resultados, ovalo, toque, baja, nueve, burbuja, b = HELADERIAS}) => {
  const frame = useCurrentFrame();
  const texto = b.texto;
  const n = Math.round(tramo(frame, escribe[0], escribe[1]) * texto.length);
  const cursor = frame < resultados && Math.floor(frame / 8) % 2 === 0;
  const eR = sp(frame, resultados, 16, 140);
  const lista = sp(frame, resultados + 5, 16, 140);
  const sube = tramo(frame, resultados, resultados + 12);
  const dib = tramo(frame, ovalo, ovalo + 12) * (1 - tramo(frame, baja, baja + 4));
  const tq = tramo(frame, toque, toque + 12);
  // el scroll del spoiler: rápido, con un rebote al llegar a la novena
  const e = Math.min(1, Math.max(0, (frame - baja) / (nueve - baja)));
  const curva = 1 - Math.pow(1 - e, 3);
  const rebote = frame >= nueve ? Math.sin(Math.min(1, (frame - nueve) / 9) * Math.PI) * 14 : 0;
  const scroll = curva * (ALTO_ITEM * 8 - 120) - rebote;
  const mapa = 1 - tramo(frame, baja, baja + 8);
  const veloz = frame > baja && frame < nueve ? 5 * Math.sin(e * Math.PI) : 0;
  const marca = tramo(frame, nueve - 2, nueve + 4);
  const eB = sp(frame, burbuja, 12, 210);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#FFFFFF', overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: 92 - sube * 30, left: 0, right: 0, transform: `scale(${1 - sube * 0.25})`, transformOrigin: '50% 0%'}}>
        <LogoGoogle />
      </div>
      <div style={{position: 'absolute', top: 186 - sube * 66, left: 26, right: 26, height: 72, borderRadius: 999, border: `1.5px solid ${G.linea}`, boxShadow: '0 2px 8px rgba(32,33,36,.12)', display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', fontFamily: FUENTE, fontSize: 29, color: '#1F1F1F', background: '#FFFFFF', zIndex: 2}}>
        <Lupa />
        <span>
          {texto.slice(0, n)}
          <span style={{display: 'inline-block', width: 2.5, height: 30, marginLeft: 2, background: cursor ? G.azul : 'transparent', verticalAlign: 'middle'}} />
        </span>
      </div>
      {frame >= resultados - 1 && (
        <div style={{position: 'absolute', top: 214, left: 0, right: 0, bottom: 0, opacity: Math.min(1, eR * 1.5), overflow: 'hidden'}}>
          {/* el mapa: se achica cuando baja la lista */}
          <div style={{position: 'relative', height: 212 * mapa, overflow: 'hidden', background: '#EEF1EA'}}>
            <svg width="612" height="212" style={{position: 'absolute', inset: 0}}>
              <rect x="0" y="0" width="612" height="212" fill="#EEF1EA" />
              <rect x="310" y="36" width="180" height="110" rx="8" fill="#CFE6C1" />
              <path d="M0 110 L612 92" stroke="#FFFFFF" strokeWidth="18" />
              <path d="M170 0 L200 212" stroke="#FFFFFF" strokeWidth="14" />
              <path d="M450 0 L430 212" stroke="#FFFFFF" strokeWidth="12" />
              <path d="M0 36 L612 26" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M520 150 Q560 190 612 180 L612 212 L470 212 Z" fill="#AECBFA" />
            </svg>
            {[[300, 100, '#EA4335'], [120, 128, '#EA4335'], [400, 60, '#EA4335'], [520, 120, '#EA4335'], [240, 170, '#9AA0A6'], [60, 70, '#EA4335']].map(([x, y, c], k) => {
              const ep = sp(frame, resultados + 3 + k * 2, 10, 220);
              return (
                <svg key={k} width="40" height="52" viewBox="0 0 24 32" style={{position: 'absolute', left: (x as number) - 20, top: (y as number) - 50, transform: `scale(${ep})`, transformOrigin: '50% 100%'}}>
                  <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill={c as string} />
                  <circle cx="12" cy="12" r="4.6" fill="#FFFFFF" />
                </svg>
              );
            })}
            <div style={{position: 'absolute', right: 14, top: 10, fontFamily: FUENTE, fontSize: 16, fontWeight: 700, color: '#80868B', letterSpacing: '.1em'}}>EJEMPLO</div>
          </div>
          <div style={{position: 'relative', opacity: Math.min(1, lista * 1.4), transform: `translateY(${(1 - lista) * 50 - scroll}px)`, filter: veloz > 0.3 ? `blur(${veloz}px)` : undefined}}>
            {b.lista.map((it, k) => (
              <Fila key={it.nombre} it={it} puesto={k + 1} marca={k === 8 ? marca : 0} toque={k === 0 ? tq : 0} categoria={b.categoria} Dibujo={b.Dibujo} />
            ))}
            {dib > 0 && (
              <svg width="596" height="190" style={{position: 'absolute', left: 0, top: -12, overflow: 'visible'}}>
                <path d="M300 10 C 470 2, 590 20, 588 90 C 586 160, 460 176, 300 175 C 120 174, 10 160, 12 92 C 14 26, 140 8, 330 12" stroke={ORO} strokeWidth="7" strokeLinecap="round" fill="none" pathLength={1} strokeDasharray={`${dib} 1`} />
              </svg>
            )}
          </div>
          {/* lo que dicen de Monteluna, arriba de su fila */}
          {frame >= burbuja - 1 && (
            <div style={{position: 'absolute', left: 40, right: 40, top: 300, display: 'flex', justifyContent: 'center', opacity: Math.min(1, eB * 1.5), transform: `scale(${0.6 + eB * 0.4})`, transformOrigin: '50% 0%'}}>
              <div style={{background: '#FFFFFF', borderRadius: 18, padding: '12px 18px', boxShadow: '0 10px 28px rgba(0,0,0,.22)', fontFamily: FUENTE, fontSize: 26, fontWeight: 600, color: '#202124'}}>
                <div style={{marginBottom: 4}}>
                  <Estrellas tam={24} />
                </div>
                {b.opinion}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ---------- La reseña que se abre al apoyar el celu: cinco estrellas, el texto y "Publicar" ----------
export type Resena = {local: string; autor: string; inicial: string; color: string; texto: string};
const RESENA_HELADO: Resena = {local: 'Monteluna', autor: 'Lucía', inicial: 'L', color: '#2F8F6B', texto: '¡El mejor helado de la zona! Volvemos seguro.'};
export const PantallaResena: React.FC<{estrellas: number; escribe: [number, number]; publica: number; listo: number; r?: Resena}> = ({estrellas, escribe, publica, listo, r = RESENA_HELADO}) => {
  const frame = useCurrentFrame();
  const texto = r.texto;
  const n = Math.round(tramo(frame, escribe[0], escribe[1]) * texto.length);
  const toque = sp(frame, publica, 10, 300);
  const eL = sp(frame, listo, 13, 170);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#FFFFFF', fontFamily: FUENTE}}>
      <div style={{position: 'absolute', top: 96, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{position: 'absolute', left: 34, fontSize: 40, color: G.gris}}>×</div>
        <div style={{fontWeight: 600, fontSize: 32, color: '#1F1F1F'}}>{r.local}</div>
      </div>
      <div style={{position: 'absolute', top: 186, left: 34, right: 34, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 64, height: 64, borderRadius: 64, background: r.color, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.inicial}</div>
        <div>
          <div style={{fontWeight: 600, fontSize: 25, color: '#1F1F1F'}}>{r.autor}</div>
          <div style={{fontSize: 20, color: G.gris}}>Publicación pública</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14}}>
        {[0, 1, 2, 3, 4].map((k) => {
          const ek = sp(frame, estrellas + k * 3, 9, 260);
          const llena = frame >= estrellas + k * 3;
          return (
            <svg key={k} width="84" height="84" viewBox="0 0 24 24" style={{transform: `scale(${llena ? 0.85 + ek * 0.15 + Math.sin(Math.min(1, ek) * Math.PI) * 0.18 : 1})`}}>
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" fill={llena ? '#FBBC04' : 'none'} stroke={llena ? '#FBBC04' : '#9AA0A6'} strokeWidth="1.2" />
            </svg>
          );
        })}
      </div>
      <div style={{position: 'absolute', top: 430, left: 34, right: 34, height: 230, borderRadius: 14, border: `1.5px solid ${G.linea}`, padding: '20px 22px', fontSize: 27, color: n ? '#1F1F1F' : '#80868B', lineHeight: 1.35}}>
        {n ? texto.slice(0, n) : 'Compartí detalles de tu experiencia'}
      </div>
      <div style={{position: 'absolute', top: 700, right: 34, background: G.azul, color: '#fff', fontWeight: 600, fontSize: 27, borderRadius: 999, padding: '14px 38px', transform: `scale(${frame >= publica ? 1 - Math.sin(Math.min(1, toque) * Math.PI) * 0.08 : 1})`}}>Publicar</div>
      {frame >= listo - 1 && (
        <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${Math.min(1, eL * 1.3)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          <div style={{width: 150, height: 150, borderRadius: 150, background: G.verde, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${eL})`}}>
            <svg width="86" height="86" viewBox="0 0 24 24">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${tramo(frame, listo + 3, listo + 11)} 1`} />
            </svg>
          </div>
          <div style={{fontWeight: 700, fontSize: 36, color: '#1F1F1F', opacity: eL}}>¡Reseña publicada!</div>
          <div style={{opacity: eL}}>
            <Estrellas tam={44} />
          </div>
        </div>
      )}
    </div>
  );
};
