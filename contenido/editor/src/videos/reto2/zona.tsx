// "El trato · Día 2": lo que se suma a la casa. La cuadra de negocios de la zona (a la derecha de la casa, del otro
// lado de los árboles), las pantallas nuevas del monitor (el diseño, la web, el anuncio) y el video del globo.
import React from 'react';
import * as THREE from 'three';
import {Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CAJA, mat, type V3} from '../sa1/gente';
import {Brillo, TX, Tarjeta, lienzo} from '../sa1/mundo';
import {sp} from '../reto/capas';

const NEGRO = '#0E0E0C';
export const SUELO = -0.2;
export const VEREDA_Z = 2.7; // por donde camina Pedro
// Nombres inventados (nunca uno de una cadena real)
export const NEGOCIOS = [
  {x: 6.6, nombre: 'PIZZERÍA', emoji: '🍕', pared: '#B5533F', toldo: '#E8E1D0', cartel: '#7A2E22'},
  {x: 10.4, nombre: 'BARBERÍA', emoji: '✂️', pared: '#3F5F8A', toldo: '#C8372D', cartel: '#1F3552'},
  {x: 14.2, nombre: 'CAFÉ', emoji: '☕', pared: '#6B4A33', toldo: '#3E8E5A', cartel: '#3A261A'},
  {x: 18.0, nombre: 'GIMNASIO', emoji: '💪', pared: '#4A4A52', toldo: '#E3A93F', cartel: '#232327'},
];
// arriba de la puerta de cada negocio, para pegarle lo 2D
export const sobre = (k: number, y = 3.05, dx = 1.2): V3 => [NEGOCIOS[k].x + dx, SUELO + y, 1.3];

export type Negocio = (typeof NEGOCIOS)[number];
// los carteles de una cuadra (el Día 3 usa otros rubros con su propio prefijo, así no pisa los del Día 2)
export const pintarCarteles = (lista: Negocio[], prefijo: string) =>
  lista.forEach((n, k) => {
    TX[`${prefijo}${k}`] = lienzo(1024, 256, (c) => {
      c.fillStyle = n.cartel;
      c.fillRect(0, 0, 1024, 256);
      c.strokeStyle = '#F4E7C6';
      c.lineWidth = 10;
      c.strokeRect(14, 14, 996, 228);
      c.fillStyle = '#FFF4D6';
      c.textBaseline = 'middle';
      c.textAlign = 'center';
      let t = 132;
      c.font = `900 ${t}px 'Inter Tight'`;
      while (c.measureText(n.nombre).width > 720 && t > 70) {
        t -= 4;
        c.font = `900 ${t}px 'Inter Tight'`;
      }
      const ancho = c.measureText(n.nombre).width;
      c.fillText(n.nombre, 512 + 80, 136);
      c.font = '128px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      c.fillText(n.emoji, 512 + 80 - ancho / 2 - 96, 134);
    });
  });

let lista = false;
// después de prepararReto(): usa la letra y el diseño de la tarjeta que ya están cargados
export const prepararZona = () => {
  if (lista) return;
  lista = true;
  pintarCarteles(NEGOCIOS, 'cartel');
  const img = TX.bn.image as CanvasImageSource;
  const base = (c: CanvasRenderingContext2D, titulo: string) => {
    c.fillStyle = '#0E0E0C';
    c.fillRect(0, 0, 1024, 600);
    c.fillStyle = '#17171a';
    c.fillRect(0, 0, 1024, 84);
    c.fillStyle = '#DDA850';
    c.font = "900 54px 'Inter Tight'";
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('CZ', 30, 44);
    c.fillStyle = '#F2F0EA';
    c.font = "800 34px 'Inter Tight'";
    c.fillText(titulo, 120, 45);
  };
  // "no voy a hacer trading": un gráfico de velas (sin nombre de ninguna moneda ni de ninguna app)
  TX.trading = lienzo(1024, 600, (c) => {
    c.fillStyle = '#0B0F17';
    c.fillRect(0, 0, 1024, 600);
    c.strokeStyle = '#1C2533';
    c.lineWidth = 2;
    for (let y = 60; y < 600; y += 90) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(1024, y);
      c.stroke();
    }
    for (let x = 80; x < 1024; x += 118) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, 600);
      c.stroke();
    }
    let y0 = 330;
    const velas = [40, -70, 55, 90, -120, 60, -40, 110, -150, 70, 95, -60, -130, 80, 50, -170, 60, -90];
    velas.forEach((d, i) => {
      const x = 50 + i * 54;
      const y1 = y0 - d;
      const sube = d > 0;
      c.fillStyle = sube ? '#2FD27F' : '#F0564A';
      c.fillRect(x + 15, Math.min(y0, y1) - 26, 5, Math.abs(d) + 52);
      c.fillRect(x, Math.min(y0, y1), 35, Math.max(8, Math.abs(d)));
      y0 = y1;
    });
    c.fillStyle = '#F0564A';
    c.font = "900 76px 'Inter Tight'";
    c.textAlign = 'right';
    c.textBaseline = 'middle';
    c.fillText('-38,2 %', 990, 70);
    c.fillStyle = '#8E8C84';
    c.font = "700 34px 'Inter Tight'";
    c.textAlign = 'left';
    c.fillText('1 min', 40, 560);
  });
  // "tampoco dropshipping": una tienda genérica de cajas que vienen de lejos
  TX.drop = lienzo(1024, 600, (c) => {
    c.fillStyle = '#F4F1EA';
    c.fillRect(0, 0, 1024, 600);
    c.fillStyle = '#22232B';
    c.fillRect(0, 0, 1024, 84);
    c.fillStyle = '#F4F1EA';
    c.font = "900 44px 'Inter Tight'";
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    c.fillText('Tienda', 30, 44);
    c.font = '40px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    c.fillText('🛒', 940, 44);
    [0, 1, 2].forEach((i) => {
      const x = 44 + i * 326;
      c.fillStyle = '#FFFFFF';
      c.strokeStyle = '#22232B';
      c.lineWidth = 6;
      c.beginPath();
      c.roundRect(x, 118, 284, 330, 22);
      c.fill();
      c.stroke();
      c.font = '150px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      c.textAlign = 'center';
      c.fillText('📦', x + 142, 250);
      c.fillStyle = '#C9C2AE';
      c.beginPath();
      c.roundRect(x + 34, 356, 216, 22, 10);
      c.fill();
      c.fillStyle = '#22232B';
      c.beginPath();
      c.roundRect(x + 34, 396, 130, 28, 10);
      c.fill();
    });
    c.fillStyle = '#22232B';
    c.font = "800 40px 'Inter Tight'";
    c.textAlign = 'center';
    c.fillText('Llega en 30 a 45 días', 512, 530);
    c.font = '54px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    c.fillText('🌍', 150, 528);
    c.fillText('🚚', 880, 528);
  });
  // "la diseñé": el diseño abierto, con las guías y las herramientas (no se lee nada de cómo se fabrica)
  TX.diseno = lienzo(1024, 600, (c) => {
    base(c, 'Mi diseño');
    c.fillStyle = '#1b1b1f';
    c.fillRect(0, 84, 96, 516);
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i === 1 ? '#DDA850' : '#3a3a40';
      c.beginPath();
      c.roundRect(24, 112 + i * 76, 48, 48, 10);
      c.fill();
    }
    c.fillStyle = '#26262b';
    c.fillRect(96, 84, 928, 516);
    c.drawImage(img, 372, 124, 440, 440);
    c.strokeStyle = '#4ADE80';
    c.lineWidth = 4;
    c.setLineDash([14, 10]);
    c.strokeRect(360, 112, 464, 464);
    c.setLineDash([]);
    c.fillStyle = '#4ADE80';
    [[360, 112], [824, 112], [360, 576], [824, 576]].forEach(([x, y]) => c.fillRect(x - 9, y - 9, 18, 18));
    c.fillStyle = '#F2F0EA';
    c.beginPath();
    c.moveTo(880, 380);
    c.lineTo(880, 440);
    c.lineTo(896, 426);
    c.lineTo(908, 452);
    c.lineTo(920, 446);
    c.lineTo(908, 420);
    c.lineTo(930, 420);
    c.closePath();
    c.fill();
  });
  // "armé una web": la tienda, con la foto, el nombre y el botón de comprar
  TX.web = lienzo(1024, 600, (c) => {
    base(c, 'coloznfc.com');
    c.fillStyle = '#141416';
    c.fillRect(0, 84, 1024, 516);
    c.drawImage(img, 70, 132, 400, 400);
    c.fillStyle = '#F2F0EA';
    c.font = "900 62px 'Inter Tight'";
    c.fillText('Tarjeta NFC', 520, 190);
    c.fillStyle = '#8E8C84';
    c.font = "600 34px 'Inter Tight'";
    c.fillText('Reseñas de Google', 520, 250);
    c.fillStyle = '#DDA850';
    c.font = '44px sans-serif';
    c.fillText('★★★★★', 520, 318);
    c.beginPath();
    c.roundRect(520, 388, 400, 104, 26);
    c.fill();
    c.fillStyle = '#0E0E0C';
    c.font = "900 54px 'Inter Tight'";
    c.textAlign = 'center';
    c.fillText('COMPRAR', 720, 444);
  });
  // "empecé a hacer anuncios": el anuncio como se ve en el celular
  TX.anuncio = lienzo(1024, 600, (c) => {
    base(c, 'Mis anuncios');
    c.fillStyle = '#141416';
    c.fillRect(0, 84, 1024, 516);
    c.fillStyle = '#1f1f23';
    c.beginPath();
    c.roundRect(90, 120, 380, 448, 30);
    c.fill();
    c.drawImage(img, 130, 176, 300, 300);
    c.fillStyle = '#8E8C84';
    c.font = "700 26px 'Inter Tight'";
    c.textAlign = 'left';
    c.fillText('Publicidad', 130, 150);
    c.fillStyle = '#DDA850';
    c.beginPath();
    c.roundRect(130, 496, 300, 50, 14);
    c.fill();
    // las barras que suben
    [0.3, 0.42, 0.38, 0.6, 0.74, 0.95].forEach((h, i) => {
      c.fillStyle = i === 5 ? '#4ADE80' : '#3a3a40';
      c.beginPath();
      c.roundRect(540 + i * 72, 540 - h * 360, 48, h * 360, 10);
      c.fill();
    });
    c.fillStyle = '#F2F0EA';
    c.font = "900 44px 'Inter Tight'";
    c.fillText('Alcance', 540, 140);
  });
};

const Caja: React.FC<{p: V3; s: V3; c: string; r?: number; e?: string; ei?: number; rot?: V3; sombra?: boolean}> = ({p, s, c, r = 0.8, e, ei = 1, rot, sombra = false}) => <mesh geometry={CAJA} material={mat(c, r, 0, e, ei)} position={p} scale={s} rotation={rot} castShadow={sombra} receiveShadow />;
const MATS = new Map<string, THREE.Material>();
const Cartel: React.FC<{p: V3; s: [number, number]; tx: string; brillo: number}> = ({p, s, tx, brillo}) => {
  const b = Math.round(brillo * 20) / 20;
  const k = `${tx}|${b}`;
  let m = MATS.get(k);
  if (!m) {
    m = new THREE.MeshBasicMaterial({map: TX[tx], toneMapped: false, color: new THREE.Color(b, b, b)});
    MATS.set(k, m);
  }
  return (
    <mesh position={p} material={m}>
      <planeGeometry args={s} />
    </mesh>
  );
};

// La cuadra. `oro[k]` 0..1: el negocio k se prende dorado (ya la tiene); `flota[k]` 0..1: la tarjeta gigante que le
// aparece arriba (lo que Pedro se imagina: toda la zona con la suya).
export const Negocios: React.FC<{frame: number; oro?: number[]; flota?: number[]; lista?: Negocio[]; prefijo?: string}> = ({frame, oro = [], flota = [], lista = NEGOCIOS, prefijo = 'cartel'}) => (
  <>
    {/* la vereda y la calle */}
    <Caja p={[11.6, SUELO + 0.03, 3.1]} s={[18, 0.06, 2.6]} c="#8E8676" r={1} />
    <Caja p={[11.6, SUELO + 0.012, 6.6]} s={[18, 0.02, 4.4]} c="#2A2D36" r={1} />
    {[4.5, 8.5, 12.5, 16.5, 20.5].map((x) => (
      <Caja key={x} p={[x - 1, SUELO + 0.03, 6.6]} s={[1.3, 0.012, 0.12]} c="#C9C2AE" r={1} />
    ))}
    {lista.map((n, k) => {
      const o = oro[k] ?? 0;
      const fl = flota[k] ?? 0;
      return (
        <group key={n.x} position={[n.x, SUELO, 0]}>
          <Caja p={[0, 1.5, -0.3]} s={[3.4, 3.0, 3.0]} c={n.pared} sombra />
          <Caja p={[0, 3.07, -0.3]} s={[3.6, 0.14, 3.2]} c="#22232B" />
          <Caja p={[0, 0.12, 1.215]} s={[3.4, 0.24, 0.03]} c="#22232B" />
          {/* el cartel */}
          <Caja p={[0, 2.5, 1.22]} s={[3.1, 0.86, 0.06]} c="#22232B" />
          <Cartel p={[0, 2.5, 1.26]} s={[2.95, 0.72]} tx={`${prefijo}${k}`} brillo={0.82 + o * 0.5} />
          {/* el toldo */}
          <Caja p={[0, 1.93, 1.58]} s={[3.2, 0.07, 0.8]} c={n.toldo} rot={[0.3, 0, 0]} />
          {/* la puerta y la vidriera prendida */}
          <Caja p={[-0.98, 0.98, 1.215]} s={[0.86, 1.72, 0.04]} c="#2B1E16" />
          <Caja p={[-0.98, 1.2, 1.24]} s={[0.56, 0.9, 0.02]} c="#FFE2A8" e="#FFC866" ei={0.7 + o * 0.9} />
          <Caja p={[0.62, 1.02, 1.215]} s={[1.74, 1.3, 0.03]} c="#FFE2A8" e="#FFC866" ei={0.85 + o * 0.9} />
          <Caja p={[0.62, 1.02, 1.24]} s={[0.05, 1.3, 0.03]} c="#22232B" />
          <Caja p={[0.62, 0.34, 1.26]} s={[1.86, 0.08, 0.1]} c="#22232B" />
          <pointLight position={[0, 2.1, 2.6]} color={o > 0.5 ? '#FFD98A' : '#FFC37A'} intensity={3.2 + o * 3} distance={7} decay={1.5} />
          {o > 0 ? <Brillo pos={[0, 2.5, 1.5]} tam={4.2} color="#FFC46B" fuerza={0.3 * o} /> : null}
          {fl > 0 ? (
            <>
              <Brillo pos={[0, 5.2, 1.1]} tam={4.6} color="#FFC46B" fuerza={0.55 * fl} />
              <Tarjeta pos={[0, 5.2 + Math.sin(frame * 0.12 + k) * 0.08 - (1 - fl) * 1.2, 1.3]} rot={[0, Math.sin(frame * 0.08 + k * 2) * 0.35, 0]} escala={13 * fl} mate />
            </>
          ) : null}
        </group>
      );
    })}
  </>
);

// La cruz que tacha la pantalla (Pedro, 15/11: sin el cuadrado, solo la cruz roja, más grande, que entra y sale).
// Dos trazos que se dibujan uno atrás del otro, con el contorno negro de todo lo demás.
export const Cruz: React.FC<{desde: number; hasta: number; p: [number, number]; lado?: number}> = ({desde, hasta, p, lado = 730}) => {
  const frame = useCurrentFrame();
  if (frame < desde || frame >= hasta) return null;
  const sale = Math.max(0, Math.min(1, (hasta - frame) / 5));
  const golpe = 1.25 - 0.25 * sp(frame, desde, 10, 240);
  return (
    <div style={{position: 'absolute', left: p[0], top: p[1], width: 0, height: 0, scale: golpe * (0.6 + 0.4 * sale), opacity: sale}}>
      {[45, -45].map((g, k) => (
        <div key={g} style={{position: 'absolute', left: -lado / 2, top: -52, width: lado, height: 104, rotate: `${g}deg`}}>
          <div style={{width: '100%', height: '100%', background: '#E5352B', border: `13px solid ${NEGRO}`, borderRadius: 30, boxSizing: 'border-box', boxShadow: `0 12px 0 ${NEGRO}`, scale: `${sp(frame, desde + k * 3, 9, 260)} 1`, transformOrigin: k ? '100% 50%' : '0% 50%'}} />
        </div>
      ))}
    </div>
  );
};

// ---------- el video que vio Pedro, adentro del globo ----------
// Un celular con TikTok abierto y la toma real de la tarjeta negra (crudos/47-nfc: el celular se acerca, la toca y se
// abre la reseña), con las pestañas, los botones y la descripción. Pedro, 15/11: "poné el video nuestro… con la
// estética de TikTok", a velocidad real.
const ICONOS = {
  corazon: 'M12 21s-7.5-4.6-9.6-9.3C1 8.4 2.9 5 6.3 5c2 0 3.5 1 4.2 2.2h3C14.2 6 15.7 5 17.7 5 21.1 5 23 8.4 21.6 11.7 19.5 16.4 12 21 12 21z',
  globo: 'M12 3C6.5 3 2 6.8 2 11.5c0 2.3 1.1 4.4 2.9 5.9L4 21l4.2-1.7c1.2.4 2.5.6 3.8.6 5.5 0 10-3.8 10-8.4S17.5 3 12 3z',
  flecha: 'M13 5l8 7-8 7v-4.3C7.6 14.7 4.3 16.3 2 20c.6-5.6 3.8-10.6 11-11.2V5z',
};
const Boton: React.FC<{d: string; n: string; top: number; late?: number}> = ({d, n, top, late = 1}) => (
  <div style={{position: 'absolute', right: 12, top, width: 64, textAlign: 'center', scale: late}}>
    <svg viewBox="0 0 24 24" width={46} height={46} style={{filter: 'drop-shadow(0 2px 4px rgba(0,0,0,.5))'}}>
      <path d={d} fill="#FFFFFF" />
    </svg>
    <div style={{fontFamily: 'Inter Tight', fontWeight: 700, fontSize: 17, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,.7)', marginTop: -4}}>{n}</div>
  </div>
);
export const VideoTikTok: React.FC<{desde: number; toca: number}> = ({desde, toca}) => {
  const frame = useCurrentFrame();
  // A velocidad real (Pedro, 15/11: al 0,6 se veía trabado y no se apreciaba cómo funciona). En la toma el celular
  // toca la tarjeta a los 1,8 s; dura 4,6 s y después queda quieta en el último cuadro, con la reseña abierta.
  const arranca = Math.max(desde + 3, toca - 54);
  const DURA = 136;
  const W = 440;
  const H = 770;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#1B2140'}}>
      <div style={{position: 'absolute', left: '50%', top: '50%', width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, borderRadius: 50, background: '#000', border: `13px solid ${NEGRO}`, boxSizing: 'border-box', overflow: 'hidden', scale: sp(frame, desde + 2, 12, 200)}}>
        <Freeze frame={Math.min(frame, arranca + DURA)}>
          <Sequence from={arranca} layout="none">
            <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', scale: 1.5, transformOrigin: '100% 58%'}} />
          </Sequence>
        </Freeze>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,0) 16%, rgba(0,0,0,0) 68%, rgba(0,0,0,.6))'}} />
        <div style={{position: 'absolute', left: 166, top: 10, width: 82, height: 18, borderRadius: 9, background: '#000'}} />
        <div style={{position: 'absolute', top: 40, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Inter Tight', fontWeight: 700, fontSize: 19, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,.6)'}}>
          <span style={{opacity: 0.65}}>Siguiendo</span>
          <span style={{borderBottom: '3px solid #fff', paddingBottom: 3}}>Para ti</span>
        </div>
        <div style={{position: 'absolute', right: 16, top: 330, width: 54, height: 54, borderRadius: '50%', background: '#DDA850', border: '3px solid #fff', boxSizing: 'border-box'}} />
        <Boton d={ICONOS.corazon} n="48,2 K" top={406} late={1 + Math.sin(frame * 0.3) * 0.06} />
        <Boton d={ICONOS.globo} n="1.209" top={488} />
        <Boton d={ICONOS.flecha} n="3.411" top={570} />
        <div style={{position: 'absolute', left: 16, bottom: 26, right: 92, fontFamily: 'Inter Tight', color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,.7)'}}>
          <div style={{fontSize: 21, fontWeight: 800}}>Tarjeta NFC para reseñas</div>
          <div style={{fontSize: 17, opacity: 0.9, marginTop: 3}}>Tocas con el celular y listo ⭐⭐⭐⭐⭐</div>
          <div style={{fontSize: 15, opacity: 0.8, marginTop: 5}}>♪ sonido original</div>
        </div>
      </div>
    </div>
  );
};
