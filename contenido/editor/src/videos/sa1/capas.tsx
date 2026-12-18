// "Si abriera un restaurante": todo lo 2D que va arriba de la escena (títulos, globos, fichas, estrellas, cierre).
import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {COLOR, FUENTE} from '../../coloz/marca';

export const ORO = COLOR.dorado;
const FPS = 30;
export const sp = (frame: number, desde: number, damping = 13, stiffness = 190) => spring({frame: frame - desde, fps: FPS, config: {damping, stiffness}});
export const tramo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const letra = (tam: number, oro = false): React.CSSProperties => ({
  fontFamily: FUENTE, fontWeight: 800, fontSize: tam, lineHeight: 1.02, letterSpacing: '-0.01em', textTransform: 'uppercase',
  color: oro ? ORO : '#FFFFFF', WebkitTextStroke: `${Math.round(tam * 0.13)}px ${COLOR.negro}`, paintOrder: 'stroke fill', textShadow: '0 8px 24px rgba(0,0,0,0.6)',
});

// ---------- el título del gancho: cada renglón cae con su palabra ----------
export const Titulo: React.FC<{desde: number; hasta: number; renglones: [string, number, boolean?, number?][]; top?: number}> = ({desde, hasta, renglones, top = 330}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  return (
    <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center'}}>
      {renglones.map(([texto, tam, oro, en], k) => {
        const d = en ?? desde;
        const e = d <= 0 ? 1 : sp(frame, d, 12, 260);
        return (
          <div key={k} style={{...letra(tam, oro), opacity: frame < d ? 0 : 1, scale: 1.25 - e * 0.25, translate: `0px ${(1 - e) * -18}px`}}>
            {texto}
          </div>
        );
      })}
    </div>
  );
};

// oscurece arriba y abajo para que se lean los textos
export const Velo: React.FC<{fuerza?: number}> = ({fuerza = 1}) => (
  <>
    <AbsoluteFill style={{background: `linear-gradient(rgba(6,5,4,${0.62 * fuerza}) 0%, rgba(6,5,4,${0.3 * fuerza}) 22%, rgba(6,5,4,0) 36%)`}} />
    <AbsoluteFill style={{background: `linear-gradient(rgba(6,5,4,0) 62%, rgba(6,5,4,${0.42 * fuerza}) 78%, rgba(6,5,4,${0.2 * fuerza}) 100%)`}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.38) 100%)'}} />
  </>
);

// ---------- pegado a un punto de la escena ----------
export const En: React.FC<{p: [number, number]; children: React.ReactNode; z?: number}> = ({p, children, z}) => (
  <div style={{position: 'absolute', left: p[0], top: p[1], width: 0, height: 0, zIndex: z}}>{children}</div>
);

// la tarjeta chiquita que flota arriba de cada mesa, con un anillo dorado en la de verdad
export const Marcador: React.FC<{desde: number; hasta: number; p: [number, number]; tam?: number}> = ({desde, hasta, p, tam = 120}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 9, 240);
  const onda = tramo(frame, desde, desde + 16);
  const flota = Math.sin((frame + p[0]) * 0.12) * 4;
  return (
    <En p={p}>
      <div style={{position: 'absolute', left: -60, top: -34, width: 120, height: 68, borderRadius: '50%', border: `5px solid ${ORO}`, opacity: 0.9 * (1 - onda), scale: 0.3 + onda * 1.5}} />
      <div style={{position: 'absolute', left: -44, top: -24, width: 88, height: 48, borderRadius: '50%', border: `4px solid ${ORO}`, boxShadow: `0 0 26px ${ORO}`, opacity: 0.95}} />
      <div style={{position: 'absolute', left: -tam / 2, top: -tam - 66 + flota, width: tam, scale: e, transformOrigin: '50% 130%'}}>
        <Img src={staticFile('gh/disenos/bn.jpg')} style={{width: tam, height: tam, borderRadius: tam * 0.1, border: '4px solid #fff', boxShadow: `0 10px 26px rgba(0,0,0,.6), 0 0 30px ${ORO}aa`, display: 'block'}} />
        <div style={{margin: '0 auto', width: 0, height: 0, borderLeft: '13px solid transparent', borderRight: '13px solid transparent', borderTop: '18px solid #fff'}} />
      </div>
    </En>
  );
};

// un anillo que late (la tarjeta, el toque)
export const Anillos: React.FC<{desde: number; hasta: number; p: [number, number]; cada?: number; tam?: number; color?: string}> = ({desde, hasta, p, cada = 14, tam = 300, color = ORO}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  return (
    <En p={p}>
      {[0, 1, 2].map((k) => {
        const u = (((frame - desde) / cada + k / 3) % 1 + 1) % 1;
        if (frame - desde < (k / 3) * cada) return null;
        return <div key={k} style={{position: 'absolute', left: -tam / 2, top: -tam / 4, width: tam, height: tam / 2, borderRadius: '50%', border: `9px solid ${color}`, boxShadow: `0 0 22px ${color}`, opacity: (1 - u) * 0.95, scale: 0.2 + u * 0.9}} />;
      })}
    </En>
  );
};

// la marca de enojo que late arriba de la cabeza
export const Enojo: React.FC<{p: [number, number]; tam?: number}> = ({p, tam = 110}) => {
  const frame = useCurrentFrame();
  return (
    <En p={p}>
      <div style={{position: 'absolute', left: -tam / 2, top: -tam / 2, fontSize: tam, lineHeight: 1, scale: 0.9 + Math.abs(Math.sin(frame * 0.45)) * 0.3, rotate: `${Math.sin(frame * 0.3) * 8}deg`, filter: 'drop-shadow(0 6px 14px rgba(0,0,0,.5))'}}>💢</div>
    </En>
  );
};

// ---------- globos de diálogo ----------
export const Globo: React.FC<{desde: number; hasta: number; p: [number, number]; children: React.ReactNode; tam?: number; ancho?: number; lado?: number; margen?: number}> = ({desde, hasta, p, children, tam = 44, ancho, lado = 0, margen = 400}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 10, 230);
  const sale = tramo(frame, hasta - 4, hasta);
  return (
    <En p={[Math.min(1080 - margen, Math.max(margen, p[0])), p[1]]}>
      <div style={{position: 'absolute', bottom: 22, left: lado, translate: '-50% 0', scale: e * (1 - sale * 0.4), opacity: 1 - sale, transformOrigin: '50% 110%'}}>
        <div style={{background: '#fff', borderRadius: 34, padding: '16px 30px 18px', fontFamily: FUENTE, fontWeight: 800, fontSize: tam, lineHeight: 1.12, color: '#15151a', whiteSpace: ancho ? 'normal' : 'nowrap', width: ancho, textAlign: 'center', boxShadow: '0 14px 36px rgba(0,0,0,.5)'}}>{children}</div>
        <div style={{margin: '-2px auto 0', width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: '22px solid #fff', translate: `${-lado * 0.6}px 0`}} />
      </div>
    </En>
  );
};

export const Estrellas: React.FC<{llenas: number; tam?: number; n?: number; color?: string; gris?: string}> = ({llenas, tam = 44, n = 5, color = '#FBBC04', gris = '#D5D7DB'}) => (
  <span style={{display: 'inline-flex', gap: tam * 0.08, verticalAlign: 'middle'}}>
    {Array.from({length: n}, (_, k) => (
      <svg key={k} width={tam} height={tam} viewBox="0 0 24 24">
        <path d="M12 1.8l3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9 5.7 21.4 7 14.3l-5.2-5 7.1-.9z" fill={k < llenas ? color : gris} />
      </svg>
    ))}
  </span>
);

// ---------- la búsqueda en Google: dos restaurantes, uno con muchas reseñas ----------
export const Busqueda: React.FC<{desde: number; hasta: number; resenas: number; toca: number; top?: number; busca?: string; a?: string; b?: string; iconos?: [string, string]}> = ({desde, hasta, resenas, toca, top = 322, busca = 'dónde comer cerca', a = 'Restaurante A', b = 'Restaurante B', iconos = ['🍝', '🍽️']}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 13, 190);
  const marca = tramo(frame, resenas, resenas + 6);
  const t = sp(frame, toca, 10, 220);
  const fila = (nombre: string, nota: string, cuantas: string, llenas: number, elegido: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 22px', borderRadius: 24, background: elegido && frame >= toca ? '#FFF6DF' : '#fff', outline: elegido && frame >= toca ? `5px solid ${ORO}` : 'none', scale: elegido ? 1 + t * 0.04 : 1, opacity: !elegido && frame >= toca ? 0.45 : 1}}>
      <div style={{width: 96, height: 96, borderRadius: 20, background: elegido ? 'linear-gradient(135deg,#F6A654,#C8553D)' : 'linear-gradient(135deg,#B9BEC7,#8E949E)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52}}>{elegido ? iconos[0] : iconos[1]}</div>
      <div style={{flex: 1}}>
        <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: '#17181c'}}>{nombre}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 6, fontFamily: FUENTE, fontWeight: 700, fontSize: 34, color: '#3c4043'}}>
          {nota} <Estrellas llenas={llenas} tam={34} />
          <span style={{padding: '0 8px', borderRadius: 8, background: elegido ? `rgba(251,188,4,${marca * 0.55})` : 'transparent', fontWeight: elegido ? 800 : 600}}>({cuantas})</span>
        </div>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', top, left: 150, width: 780, opacity: Math.min(1, e * 1.5), translate: `0px ${(1 - e) * -50}px`, scale: 0.9 + e * 0.1}}>
      <div style={{background: '#F1F3F4', borderRadius: 40, padding: 20, boxShadow: '0 22px 60px rgba(0,0,0,.6)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 50, padding: '14px 26px', marginBottom: 14, fontFamily: FUENTE, fontWeight: 600, fontSize: 34, color: '#3c4043'}}>
          <span style={{fontSize: 34}}>🔍</span> {busca}
          <span style={{marginLeft: 'auto', fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', color: '#9aa0a6'}}>EJEMPLO</span>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          {fila(a, '4,8', '1.248', 5, true)}
          {fila(b, '3,9', '37', 4, false)}
        </div>
      </div>
    </div>
  );
};

// ---------- la reseña mala del que se fue enojado ----------
export const ResenaMala: React.FC<{desde: number; hasta: number; top?: number; texto?: string}> = ({desde, hasta, top = 330, texto = '“Pésimo. No vuelvo más.”'}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 9, 260);
  const tiembla = frame - desde < 10 ? Math.sin(frame * 2.4) * (10 - (frame - desde)) * 1.6 : 0;
  return (
    <div style={{position: 'absolute', top: top + 20, left: 150, width: 780, scale: 1.5 - e * 0.5, opacity: Math.min(1, e * 2), translate: `${tiembla}px 0`, rotate: '-2deg'}}>
      <div style={{background: '#fff', borderRadius: 36, padding: '26px 32px', border: `7px solid ${COLOR.rojo}`, boxShadow: `0 22px 60px rgba(0,0,0,.6), 0 0 60px ${COLOR.rojo}66`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 76, height: 76, borderRadius: '50%', background: '#6C7A89', color: '#fff', fontFamily: FUENTE, fontWeight: 800, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>😠</div>
          <Estrellas llenas={1} tam={62} color={COLOR.rojo} />
        </div>
        <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 44, color: '#17181c', marginTop: 14}}>{texto}</div>
      </div>
    </div>
  );
};

// ---------- la ficha del restaurante con sus reseñas: la mala arriba de todo, o todas buenas ----------
const BUENAS = ['¡Riquísimo todo!', 'Volvemos seguro', 'La mejor atención', '10 de 10', 'Súper recomendable', 'Excelente lugar'];
const renglon = (cara: string, color: string, llenas: number, texto: string, cuando: string, rojo: boolean, e: number) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '16px 20px', borderRadius: 24, background: '#fff', outline: rojo ? `6px solid ${COLOR.rojo}` : 'none', boxShadow: rojo ? `0 0 34px ${COLOR.rojo}77` : 'none', scale: 0.7 + e * 0.3, opacity: Math.min(1, e * 2)}}>
    <div style={{width: 78, height: 78, borderRadius: '50%', background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, flexShrink: 0}}>{cara}</div>
    <div style={{flex: 1}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <Estrellas llenas={llenas} tam={40} color={rojo ? COLOR.rojo : '#FBBC04'} />
        <span style={{fontFamily: FUENTE, fontWeight: 600, fontSize: 26, color: '#80868b'}}>{cuando}</span>
      </div>
      <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: '#17181c', marginTop: 4}}>{texto}</div>
    </div>
  </div>
);
export const FichaResenas: React.FC<{desde: number; hasta: number; mala?: boolean; golpe?: number; top?: number; nombre?: string; icono?: string; buenas?: string[]; textoMala?: string}> = ({desde, hasta, mala, golpe, top = 322, nombre = 'Mi restaurante', icono = '🍝', buenas = BUENAS, textoMala = '“Pésimo. No vuelvo más.”'}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 13, 190);
  const g = golpe ?? desde + 6;
  const tiembla = mala && frame >= g && frame - g < 10 ? Math.sin(frame * 2.4) * (10 - (frame - g)) * 1.3 : 0;
  return (
    <div style={{position: 'absolute', top, left: 150, width: 780, opacity: Math.min(1, e * 1.5), translate: `${tiembla}px ${(1 - e) * -50}px`, scale: 0.9 + e * 0.1}}>
      <div style={{background: '#F1F3F4', borderRadius: 40, padding: 20, boxShadow: '0 22px 60px rgba(0,0,0,.6)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '4px 10px 14px', fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: '#17181c'}}>
          <span style={{fontSize: 44}}>{icono}</span> {nombre}
          <span style={{marginLeft: 'auto', fontSize: 22, fontWeight: 800, letterSpacing: '0.08em', color: '#9aa0a6'}}>EJEMPLO</span>
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
          {mala ? (
            <>
              {renglon('😠', '#6C7A89', 1, textoMala, 'hace 1 hora', true, sp(frame, g, 9, 260))}
              <div style={{opacity: 0.4}}>{renglon('🙂', '#B9BEC7', 4, 'Todo bien', 'hace 3 meses', false, 1)}</div>
            </>
          ) : (
            [0, 1, 2].map((k) => <React.Fragment key={k}>{renglon(['😋', '😍', '🙂'][k], ['#E9B44C', '#E86A5C', '#4FA5A0'][k], 5, buenas[k], ['hace 1 hora', 'hace 2 horas', 'ayer'][k], false, sp(frame, g + k * 5, 10, 240))}</React.Fragment>)
          )}
        </div>
      </div>
    </div>
  );
};

// "las buenas tapan a la mala": la de 1 estrella queda enterrada debajo de las de 5
const CAEN: [number, number, number][] = [[-70, -150, -5], [60, -40, 4], [-50, 70, -3], [70, 180, 5], [-20, -90, 2], [0, 30, -1]];
export const Tapan: React.FC<{desde: number; hasta: number; buenas?: string[]; textoMala?: string}> = ({desde, hasta, buenas = BUENAS, textoMala = '“Pésimo. No vuelvo más.”'}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const velo = tramo(frame, desde, desde + 6) * 0.6;
  const cada = (hasta - desde - 16) / CAEN.length;
  return (
    <>
      <AbsoluteFill style={{backgroundColor: `rgba(8,6,4,${velo})`}} />
      <div style={{position: 'absolute', left: 170, top: 700, width: 740, rotate: '-2deg', scale: sp(frame, desde, 11, 220)}}>
        <div style={{background: '#fff', borderRadius: 36, padding: '24px 30px', border: `7px solid ${COLOR.rojo}`, boxShadow: '0 22px 60px rgba(0,0,0,.6)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 76, height: 76, borderRadius: '50%', background: '#6C7A89', fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>😠</div>
            <Estrellas llenas={1} tam={62} color={COLOR.rojo} />
          </div>
          <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 44, color: '#17181c', marginTop: 12}}>{textoMala}</div>
        </div>
      </div>
      {CAEN.map(([x, y, giro], k) => {
        const d = desde + 7 + Math.round(k * cada);
        if (frame < d) return null;
        const e = sp(frame, d, 12, 230);
        return (
          <div key={k} style={{position: 'absolute', left: 160 + x, top: 700 + y - (1 - e) * 700, width: 760, rotate: `${giro + (1 - e) * 10}deg`, opacity: Math.min(1, e * 3)}}>
            <div style={{background: '#fff', borderRadius: 36, padding: '22px 30px', boxShadow: `0 18px 44px rgba(0,0,0,.55), 0 0 30px ${ORO}55`, display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 80, height: 80, borderRadius: '50%', background: ['#E9B44C', '#E86A5C', '#4FA5A0', '#B79CE8', '#3F6FD8', '#2F9E6E'][k], fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{['😋', '😍', '🙂', '🤩', '😄', '😊'][k]}</div>
              <div>
                <Estrellas llenas={5} tam={54} />
                <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 44, color: '#17181c', marginTop: 4}}>{buenas[k]}</div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

// ---------- la reseña que deja el que apoyó el celu: 5 estrellas y publicada ----------
export const ResenaBuena: React.FC<{desde: number; hasta: number; estrellas: number; publica: number; top?: number}> = ({desde, hasta, estrellas, publica, top = 322}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 12, 200);
  const llenas = Math.max(0, Math.min(5, Math.floor((frame - estrellas) / 4) + 1));
  const ok = sp(frame, publica, 10, 240);
  const seg = Math.min(5, Math.max(0, ((frame - desde) / (publica - desde)) * 5));
  return (
    <div style={{position: 'absolute', top, left: 170, width: 740, opacity: Math.min(1, e * 1.6), translate: `0px ${(1 - e) * -40}px`, scale: 0.9 + e * 0.1}}>
      <div style={{background: '#fff', borderRadius: 40, padding: '28px 34px 30px', boxShadow: `0 22px 60px rgba(0,0,0,.6)`, textAlign: 'center', position: 'relative'}}>
        <div style={{fontFamily: FUENTE, fontWeight: 700, fontSize: 34, color: '#5f6368'}}>Calificá tu experiencia</div>
        <div style={{margin: '14px 0 16px'}}>
          <Estrellas llenas={frame < estrellas ? 0 : llenas} tam={104} />
        </div>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '14px 34px', borderRadius: 50, fontFamily: FUENTE, fontWeight: 800, fontSize: 40, color: '#fff', background: frame >= publica ? '#1E8E3E' : '#1A73E8', scale: frame >= publica ? 0.9 + ok * 0.1 : 1}}>
          {frame >= publica ? '✓ Reseña publicada' : 'Publicar'}
        </div>
        {/* el reloj: 5 segundos */}
        <div style={{position: 'absolute', right: -46, top: -46, width: 150, height: 150, borderRadius: '50%', background: COLOR.negro, border: `7px solid ${ORO}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 30px rgba(0,0,0,.55)', rotate: '8deg'}}>
          <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 64, lineHeight: 1, color: ORO}}>{Math.round(seg)}</div>
          <div style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 24, lineHeight: 1, color: '#fff', letterSpacing: '0.06em'}}>SEG</div>
        </div>
      </div>
    </div>
  );
};

// ---------- las reseñas que suben de cada mesa y el contador ----------
export const Sube: React.FC<{desde: number; p: [number, number]; alto?: number}> = ({desde, p, alto = 150}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame > desde + 34) return null;
  const e = sp(frame, desde, 10, 240);
  const u = tramo(frame, desde, desde + 34);
  return (
    <En p={p}>
      <div style={{position: 'absolute', left: 0, top: -40 - u * alto, translate: '-50% -50%', scale: e, opacity: 1 - Math.max(0, (u - 0.7) / 0.3), background: '#fff', borderRadius: 30, padding: '8px 16px 10px', boxShadow: `0 8px 22px rgba(0,0,0,.5), 0 0 26px ${ORO}`, whiteSpace: 'nowrap'}}>
        <Estrellas llenas={5} tam={40} />
      </div>
    </En>
  );
};
export const Contador: React.FC<{desde: number; hasta: number; golpes: number[]; dias: number; top?: number}> = ({desde, hasta, golpes, dias, top = 330}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 12, 200);
  const n = golpes.filter((g) => frame >= g + 8).length;
  const ult = Math.max(...golpes.filter((g) => frame >= g + 8), -99);
  const late = 1 + Math.max(0, 1 - (frame - ult - 8) / 6) * 0.14;
  const DIAS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const hoy = Math.max(0, Math.min(6, Math.floor(tramo(frame, dias, hasta - 6) * 7)));
  return (
    <div style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, opacity: Math.min(1, e * 1.5), translate: `0px ${(1 - e) * -40}px`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, background: COLOR.negro, border: `5px solid ${ORO}`, borderRadius: 60, padding: '14px 36px', boxShadow: '0 16px 40px rgba(0,0,0,.6)', scale: late}}>
        <Estrellas llenas={5} tam={46} />
        <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 64, color: ORO, minWidth: 110, textAlign: 'right'}}>+{n}</span>
        <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 38, color: '#fff', textTransform: 'uppercase'}}>reseñas</span>
      </div>
      {frame >= dias ? (
        <div style={{display: 'flex', gap: 10}}>
          {DIAS.map((d, k) => (
            <div key={k} style={{width: 74, height: 74, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FUENTE, fontWeight: 800, fontSize: 38, background: k <= hoy ? ORO : 'rgba(14,14,12,.82)', color: k <= hoy ? COLOR.negro : '#8E8C84', border: '3px solid rgba(255,255,255,.18)', scale: k === hoy ? 1.14 : 1}}>{d}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

// ---------- el pin de Google que cae sobre el local ----------
export const Pin: React.FC<{desde: number; hasta: number; p: [number, number]}> = ({desde, hasta, p}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const e = sp(frame, desde, 9, 200);
  return (
    <En p={p}>
      <div style={{position: 'absolute', left: -75, top: -190 - (1 - e) * 500, opacity: Math.min(1, e * 3)}}>
        <svg width={150} height={190} viewBox="0 0 150 190">
          <path d="M75 4C36 4 6 34 6 72c0 50 69 112 69 112s69-62 69-112C144 34 114 4 75 4z" fill="#EA4335" stroke="#fff" strokeWidth={8} />
          <circle cx={75} cy={72} r={26} fill="#fff" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 0, top: 30, translate: '-50% 0', scale: sp(frame, desde + 6, 10, 220), background: '#fff', borderRadius: 30, padding: '10px 22px 12px', boxShadow: '0 10px 28px rgba(0,0,0,.55)', whiteSpace: 'nowrap'}}>
        <Estrellas llenas={5} tam={46} />
      </div>
    </En>
  );
};

// ---------- el cierre del reel: COMENTÁ + el globo donde se escribe la palabra ----------
export const Cierre: React.FC<{comenta: number; clave: number; sigue: number; palabra: string; abajo: string}> = ({comenta, clave, sigue, palabra, abajo}) => {
  const frame = useCurrentFrame();
  if (frame < comenta - 2) return null;
  const eC = sp(frame, comenta, 12, 200);
  const eG = sp(frame, clave - 3, 10, 220);
  const eS = sp(frame, sigue, 12, 190);
  const n = Math.max(0, Math.min(palabra.length, Math.floor((frame - clave + 3) / 1.5)));
  return (
    <>
      <div style={{position: 'absolute', top: 350, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}>
        <div style={{...letra(92), opacity: eC, translate: `0px ${(1 - eC) * 30}px`}}>Comentá</div>
        <div style={{position: 'relative', opacity: frame < clave - 3 ? 0 : Math.min(1, eG * 1.6), scale: 0.55 + eG * 0.45, transformOrigin: '10% 100%', background: ORO, borderRadius: 34, padding: '10px 30px 14px', boxShadow: `0 14px 36px rgba(0,0,0,.55), 0 0 44px ${ORO}88`}}>
          <span style={{fontFamily: FUENTE, fontWeight: 800, fontSize: 92, lineHeight: 1.04, color: COLOR.negro}}>
            {palabra.slice(0, n)}
            <span style={{color: 'transparent'}}>{palabra.slice(n)}</span>
          </span>
          <div style={{position: 'absolute', left: 26, bottom: -17, width: 0, height: 0, borderRight: '22px solid transparent', borderTop: `20px solid ${ORO}`}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 1400, left: 0, right: 0, textAlign: 'center', opacity: frame < sigue ? 0 : eS, translate: `0px ${(1 - eS) * 30}px`}}>
        <div style={letra(78, true)}>{abajo}</div>
      </div>
    </>
  );
};
