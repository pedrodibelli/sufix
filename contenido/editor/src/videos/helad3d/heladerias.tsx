// Las dos heladerías de "Dos heladerías 3D" (7/11/2026), en la ciudad de "Dos restaurantes" (../dosresto/mundo.ts), en
// los mismos lugares que los restaurantes: Monteluna (la 1, helado artesanal, vacía) a la izquierda y Brisamar (la 2,
// helado normal, llena) a la derecha. Cada una con su toldo, su cartel, un cucurucho gigante en el techo (se reconoce
// de lejos) y, adentro, la vitrina con los sabores, el heladero, las mesitas y el mostrador donde va la placa.
// Todo lo que se mueve sale del frame (useCurrentFrame), así sale igual en el render.
import React, {useMemo} from 'react';
import {staticFile, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {Correa, Perro} from '../kit3d/perro';
import {CORDON, PISO, RESTO, azar, mate, texToldo, type Grupo} from '../dosresto/mundo';
import {Persona, cartelTex} from '../dosresto/restos';

export const W = RESTO.ancho / 2; // 3,75: media fachada
export const D = RESTO.fondo; // 10,5: el fondo
const ALTO_PB = 3.4;
const ALTO = ALTO_PB + PISO;

// ---------- Cada heladería ----------
export type Estilo = {nombre: string; toldo: string; banda: string; bolas: [string, string]};
export const MONTELUNA: Estilo = {nombre: 'MONTELUNA', toldo: '#3FA585', banda: '#2E5F55', bolas: ['#B9DE9E', '#F4A6B8']};
export const BRISAMAR: Estilo = {nombre: 'BRISAMAR', toldo: '#E0779A', banda: '#7A3550', bolas: ['#7B4A2E', '#F6E7C1']};

// los sabores de la vitrina (y de las fotos de las fichas)
export const SABORES = ['#F6E7C1', '#7B4A2E', '#F4A6B8', '#B9DE9E', '#C98A4B', '#FFE37A', '#A994D8', '#E86A55', '#F7F3EA', '#5A3420', '#FFB36B', '#8FD3E8'];

// ---------- La foto de la placa (la de American Cotton, negra con NFC y QR), cargada antes de armar la escena ----------
let imagenPlaca: HTMLImageElement | null = null;
let texPlaca: THREE.Texture | null = null;
export const prepararPlaca = () =>
  new Promise<void>((ok) => {
    const im = new Image();
    im.onload = () => {
      imagenPlaca = im;
      ok();
    };
    im.onerror = () => ok();
    im.src = staticFile('dosresto/placa-negra.jpg');
  });
const placaTex = () => {
  if (texPlaca) return texPlaca;
  texPlaca = new THREE.Texture(imagenPlaca ?? undefined);
  texPlaca.colorSpace = THREE.SRGBColorSpace;
  texPlaca.anisotropy = 8;
  texPlaca.needsUpdate = true;
  return texPlaca;
};

// ---------- Texturas dibujadas ----------
const lienzo = (w: number, h: number, dibujar: (c: CanvasRenderingContext2D) => void, repetir?: [number, number]) => {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  dibujar(cv.getContext('2d')!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repetir) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repetir);
  }
  return t;
};
const pisos = new Map<string, THREE.Texture>();
// el piso: baldosas en damero, del color de la casa
const texPiso = (color: string) => {
  if (!pisos.has(color))
    pisos.set(
      color,
      lienzo(
        128,
        128,
        (c) => {
          c.fillStyle = '#F7F3EA';
          c.fillRect(0, 0, 128, 128);
          c.fillStyle = color;
          c.globalAlpha = 0.55;
          c.fillRect(0, 0, 64, 64);
          c.fillRect(64, 64, 64, 64);
          c.globalAlpha = 1;
          c.fillStyle = 'rgba(0,0,0,.06)';
          for (const k of [0, 64]) {
            c.fillRect(k, 0, 1.5, 128);
            c.fillRect(0, k, 128, 1.5);
          }
        },
        [10, 14],
      ),
    );
  return pisos.get(color)!;
};
const pizarras = new Map<string, THREE.Texture>();
// la pizarra de los sabores, en la pared del fondo
const texPizarra = (titulo: string) => {
  if (!pizarras.has(titulo))
    pizarras.set(
      titulo,
      lienzo(512, 160, (c) => {
        c.fillStyle = '#2B2D30';
        c.fillRect(0, 0, 512, 160);
        c.strokeStyle = '#C8A46A';
        c.lineWidth = 6;
        c.strokeRect(6, 6, 500, 148);
        c.fillStyle = '#F4EEDF';
        c.font = '700 38px Poppins';
        c.textAlign = 'center';
        c.fillText(titulo, 256, 52);
        for (let k = 0; k < 12; k++) {
          const x = 46 + (k % 6) * 84, y = 86 + Math.floor(k / 6) * 40;
          c.fillStyle = SABORES[k];
          c.beginPath();
          c.arc(x, y, 11, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = 'rgba(244,238,223,.55)';
          c.fillRect(x + 17, y - 3, 40, 6);
        }
      }),
    );
  return pizarras.get(titulo)!;
};

// ---------- Los materiales que se borran con el corte (se comparten entre las piezas del corte) ----------
const corteMats = new Map<string, THREE.MeshLambertMaterial>();
const opCorte: Partial<Record<Grupo, number>> = {};
const deCorte = (color: string, grupo: Grupo, map?: THREE.Texture) => {
  const clave = color + grupo + (map?.uuid ?? '');
  if (!corteMats.has(clave)) {
    const m = mate(color, grupo, {map, transparent: true}) as THREE.MeshLambertMaterial;
    m.depthWrite = true;
    corteMats.set(clave, m);
  }
  const m = corteMats.get(clave)!;
  m.opacity = opCorte[grupo] ?? 1;
  return m;
};
const vidrios = new Map<Grupo, THREE.MeshLambertMaterial>();
const vidrio = (grupo: Grupo) => {
  if (!vidrios.has(grupo)) vidrios.set(grupo, mate('#56606A', grupo, {emissive: '#FFD9A0'}) as THREE.MeshLambertMaterial);
  return vidrios.get(grupo)!;
};
const planos = new Map<string, THREE.PlaneGeometry>();
// un plano con la textura repetida nu veces a lo ancho (las rayas del toldo)
const plano = (w: number, h: number, nu: number) => {
  const k = [w, h, nu].join('|');
  if (!planos.has(k)) {
    const g = new THREE.PlaneGeometry(w, h);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * nu);
    planos.set(k, g);
  }
  return planos.get(k)!;
};
const CREMA = '#F1E4CC';

// ---------- El cucurucho gigante del techo ----------
export const Cucurucho: React.FC<{bolas: [string, string]; grupo: Grupo; s: number; giro?: number}> = ({bolas, grupo, s, giro = 0}) => {
  if (s <= 0.001) return null;
  return (
    <group position={[0, ALTO + 0.55, -1.7]} scale={s} rotation={[0, giro, 0]}>
      <mesh position={[0, 1.0, 0]} rotation={[Math.PI, 0, 0]} material={mate('#D9A35B', grupo)} castShadow>
        <coneGeometry args={[0.78, 2.0, 20]} />
      </mesh>
      {/* el borde de la galletita */}
      <mesh position={[0, 1.98, 0]} material={mate('#C78F45', grupo)} castShadow>
        <cylinderGeometry args={[0.84, 0.8, 0.14, 20]} />
      </mesh>
      <mesh position={[0, 2.5, 0]} material={mate(bolas[0], grupo)} castShadow>
        <sphereGeometry args={[0.8, 22, 16]} />
      </mesh>
      <mesh position={[0.05, 3.25, 0.02]} material={mate(bolas[1], grupo)} castShadow>
        <sphereGeometry args={[0.68, 22, 16]} />
      </mesh>
      <mesh position={[0.1, 3.98, 0.05]} material={mate('#D63A3A', grupo)} castShadow>
        <sphereGeometry args={[0.18, 12, 10]} />
      </mesh>
    </group>
  );
};

// la placa de Coloz (11 × 11 cm, a escala), acostada sobre una mesa o el mostrador, con las letras hacia el cliente
export const PlacaChica: React.FC<{x: number; y: number; z: number; giro?: number; s?: number; brillo?: number}> = ({x, y, z, giro = 0, s = 1, brillo = 0}) => {
  if (s <= 0.001) return null;
  const tex = placaTex();
  const lado = 0.11;
  return (
    <group position={[x, y, z]} rotation={[0, giro, 0]} scale={s}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0, 0.0015]}>
          <boxGeometry args={[lado, lado, 0.003]} />
          <meshBasicMaterial attach="material-0" color="#0B0B0C" />
          <meshBasicMaterial attach="material-1" color="#0B0B0C" />
          <meshBasicMaterial attach="material-2" color="#0B0B0C" />
          <meshBasicMaterial attach="material-3" color="#0B0B0C" />
          <meshBasicMaterial attach="material-4" map={tex} toneMapped={false} />
          <meshBasicMaterial attach="material-5" color="#0B0B0C" />
        </mesh>
        {brillo > 0 && (
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[lado * 1.7, lado * 1.7]} />
            <meshBasicMaterial color="#FFD27A" transparent opacity={brillo * 0.45} depthWrite={false} />
          </mesh>
        )}
      </group>
    </group>
  );
};

// ---------- Adentro ----------
export const VITRINA = {x: -0.7, z: -6.55, largo: 4.2};
export const MOSTRADOR = {x: 2.32, y: 0.872, z: -6.32}; // la placa sobre el mostrador, del lado del cliente
export const MESAS: [number, number][] = [[-2.25, -2.4], [0.35, -2.1], [2.45, -2.7]];
export const PLACA_MESA = (k: number): [number, number, number] => [MESAS[k][0] + 0.12, 0.775, MESAS[k][1] + 0.16];

export type Adentro = {
  llena: boolean; // Brisamar: gente en la vitrina y en todas las mesas
  placas: number; // 0 a 1: las placas que aparecen en las mesas ("o en las mesas")
  mostrador: number; // 0 a 1: la placa del mostrador
  brillo: number;
  cliente: number; // 0 a 1: la clienta del mostrador levanta el celu
};

const Interior: React.FC<{e: Estilo; grupo: Grupo; a: Adentro}> = ({e, grupo, a}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: texPiso(e.toldo)}), [grupo, e.toldo]);
  const pizarra = useMemo(() => mate('#ffffff', grupo, {map: texPizarra('HELADOS')}), [grupo]);
  const vidrioVitrina = useMemo(() => {
    const m = new THREE.MeshLambertMaterial({color: '#D8F0F4', transparent: true, opacity: 0.32, depthWrite: false});
    return m;
  }, []);
  const tachos = useMemo(() => {
    const r = azar(e.nombre.length * 13);
    const lista: [number, number, string][] = [];
    for (const z of [-0.18, 0.18]) for (let k = 0; k < 8; k++) lista.push([VITRINA.x - VITRINA.largo / 2 + 0.3 + k * 0.51, VITRINA.z + z, SABORES[Math.floor(r() * SABORES.length)]]);
    return lista;
  }, [e.nombre]);
  const baja = (k: number) => (((frame + k * 23) % 80) < 14 ? 0.45 : 0);
  return (
    <group>
      <mesh position={[0, 0.02, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[W * 2 - 0.3, D - 0.3]} />
      </mesh>
      {/* la vitrina: base clara, el vidrio y los tachos con cada sabor */}
      <mesh position={[VITRINA.x, 0.3, VITRINA.z]} material={mate('#F7F5F0', grupo)} castShadow receiveShadow>
        <boxGeometry args={[VITRINA.largo, 0.6, 0.9]} />
      </mesh>
      <mesh position={[VITRINA.x, 0.62, VITRINA.z + 0.43]} material={mate(e.toldo, grupo)}>
        <boxGeometry args={[VITRINA.largo + 0.02, 0.08, 0.06]} />
      </mesh>
      {tachos.map(([x, z, c], k) => (
        <group key={k} position={[x, 0.6, z]}>
          <mesh position={[0, 0.03, 0]} material={mate('#B9BEC4', grupo)}>
            <boxGeometry args={[0.46, 0.06, 0.32]} />
          </mesh>
          <mesh position={[0, 0.07, 0]} scale={[1.1, 0.42, 0.72]} material={mate(c, grupo)}>
            <sphereGeometry args={[0.21, 12, 8]} />
          </mesh>
        </group>
      ))}
      <mesh position={[VITRINA.x, 0.84, VITRINA.z + 0.05]} rotation={[-0.35, 0, 0]} material={vidrioVitrina}>
        <boxGeometry args={[VITRINA.largo, 0.34, 0.03]} />
      </mesh>
      {/* el mostrador con la caja */}
      <mesh position={[2.62, 0.4, MOSTRADOR.z - 0.24]} material={mate(e.toldo, grupo)} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.8, 0.9]} />
      </mesh>
      <mesh position={[2.62, 0.835, MOSTRADOR.z - 0.24]} material={mate('#EDE6D6', grupo)} receiveShadow>
        <boxGeometry args={[1.6, 0.07, 1.0]} />
      </mesh>
      <mesh position={[2.95, 0.99, MOSTRADOR.z - 0.38]} rotation={[-0.3, 0, 0]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.46, 0.24, 0.34]} />
      </mesh>
      {/* la pizarra de sabores y un estante con cucuruchos apilados */}
      <mesh position={[-0.6, 2.35, -D + 0.14]} material={pizarra}>
        <planeGeometry args={[3.8, 1.19]} />
      </mesh>
      <mesh position={[2.3, 1.75, -D + 0.3]} material={mate('#B98A5E', grupo)}>
        <boxGeometry args={[1.6, 0.06, 0.34]} />
      </mesh>
      {[0, 1, 2, 3, 4].map((k) => (
        <mesh key={k} position={[1.7 + k * 0.3, 1.98, -D + 0.3]} rotation={[Math.PI, 0, 0]} material={mate('#D9A35B', grupo)}>
          <coneGeometry args={[0.09, 0.4, 10]} />
        </mesh>
      ))}
      {/* el heladero (dos en la llena) */}
      <Heladero x={VITRINA.x - 0.4} z={VITRINA.z - 0.85} grupo={grupo} k={2} mira={Math.sin(frame / 28) * 0.25} />
      {a.llena && <Heladero x={VITRINA.x + 1.2} z={VITRINA.z - 0.85} grupo={grupo} k={6} mira={Math.sin(frame / 22 + 1) * 0.3} />}
      {/* las mesitas */}
      {MESAS.map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh position={[0, 0.74, 0]} material={mate('#FFFFFF', grupo)} castShadow receiveShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.06, 18]} />
          </mesh>
          <mesh position={[0, 0.37, 0]} material={mate('#3A3A40', grupo)}>
            <cylinderGeometry args={[0.05, 0.05, 0.74, 6]} />
          </mesh>
          {[0, 1].map((s) => {
            const ang = s * Math.PI + 0.5 + k * 0.4;
            const px = Math.sin(ang) * 0.62, pz = Math.cos(ang) * 0.62;
            const sentado = a.llena || (k === 0 && s === 0);
            return (
              <group key={s}>
                <mesh position={[px * 1.05, 0.24, pz * 1.05]} material={mate(e.toldo, grupo)} castShadow>
                  <boxGeometry args={[0.32, 0.48, 0.32]} />
                </mesh>
                {sentado && <Persona x={px} z={pz} y={0.1} rumbo={ang + Math.PI} k={k * 2 + s + (a.llena ? 3 : 0)} grupo={grupo} sentado brazo={baja(k * 2 + s)} />}
              </group>
            );
          })}
          {/* un vasito de helado en la mesa */}
          {(a.llena || k === 0) && (
            <mesh position={[-0.12, 0.83, -0.05]} material={mate(SABORES[(k * 5 + 2) % SABORES.length], grupo)}>
              <sphereGeometry args={[0.07, 10, 8]} />
            </mesh>
          )}
          <PlacaChica x={PLACA_MESA(k)[0] - x} y={0.775} z={PLACA_MESA(k)[2] - z} giro={0.3 - k * 0.25} s={Math.min(1, Math.max(0, a.placas * 3 - k))} brillo={a.brillo} />
        </group>
      ))}
      {/* los clientes frente a la vitrina */}
      {(a.llena ? [[-2.1, -5.55], [-1.2, -5.4], [-0.2, -5.6], [0.7, -5.45], [-1.7, -4.7], [-0.6, -4.6]] : [[-1.3, -5.5]]).map(([x, z], k) => (
        <Persona key={k} x={x} z={z} y={0.02} rumbo={Math.PI + Math.sin((frame + k * 19) / 30) * 0.15} k={k + (a.llena ? 9 : 4)} grupo={grupo} />
      ))}
      {/* la clienta del mostrador (la que deja la reseña en Monteluna) */}
      {!a.llena && <Persona x={MOSTRADOR.x - 0.75} z={MOSTRADOR.z + 0.62} y={0.02} rumbo={Math.PI - 0.6} k={5} ropa="#8A5FA8" grupo={grupo} brazo={a.cliente} />}
      <PlacaChica x={MOSTRADOR.x} y={MOSTRADOR.y} z={MOSTRADOR.z} giro={-0.12} s={a.mostrador} brillo={a.brillo} />
    </group>
  );
};

// el heladero: delantal blanco y gorrito
const Heladero: React.FC<{x: number; z: number; grupo: Grupo; k: number; mira: number}> = ({x, z, grupo, k, mira}) => (
  <group>
    <Persona x={x} z={z} y={0.02} rumbo={mira} k={k} ropa="#F4F2EC" grupo={grupo} />
    <mesh position={[x, 0.02 + 1.27, z]} material={mate('#FFFFFF', grupo)}>
      <cylinderGeometry args={[0.13, 0.15, 0.13, 12]} />
    </mesh>
  </group>
);

// ---------- Una heladería en la esquina: cx es el centro de su frente; el frente da a la avenida ----------
type Props = {
  cx: number; e: Estilo; grupo: Grupo; lado: 1 | -1;
  luz: number; // 0 a 1: la vidriera prendida
  corte: number; // 0 a 1: se abre como una maqueta
  cono: number; // 0 a 1: el cucurucho del techo
  adentro: Adentro;
  cola?: 1 | -1; // para qué lado de la puerta sale la cola (las mesitas de la vereda van del otro); si no, hacia la esquina
};
export const Heladeria: React.FC<Props> = ({cx, e, grupo, lado, luz, corte, cono, adentro, cola = lado}) => {
  const frame = useCurrentFrame();
  const cartel = cartelTex(e.nombre, e.banda);
  const toldo = texToldo(e.toldo);
  const v = vidrio(grupo);
  v.emissiveIntensity = 0.12 + luz * 0.8;
  const op = 1 - Math.min(1, corte * 1.6);
  opCorte[grupo] = op;
  const sube = corte * corte * 9;
  const paredCorte = deCorte(CREMA, grupo);
  const vidrioCorte = deCorte('#56606A', grupo);
  const vidrioArriba = deCorte('#7D8995', grupo);
  vidrioCorte.emissive.set('#FFD9A0');
  vidrioCorte.emissiveIntensity = 0.12 + luz * 0.8;
  const toldoCorte = deCorte('#ffffff', grupo, toldo);
  toldoCorte.side = THREE.DoubleSide;
  const cartelMat = useMemo(() => mate('#ffffff', grupo, {map: cartel, transparent: true}) as THREE.MeshLambertMaterial, [cartel, grupo]);
  cartelMat.opacity = op;
  const abierto = corte > 0.001;
  const fija = mate(CREMA, grupo);
  const xs = lado;
  const r = useMemo(() => azar(e.nombre.charCodeAt(0)), [e.nombre]);
  const sillas = useMemo(() => [r() * 6, r() * 6], [r]);
  return (
    <group position={[cx, CORDON, RESTO.frente]}>
      {/* la pared del fondo y la medianera, siempre */}
      <mesh position={[0, ALTO_PB / 2, -D + 0.12]} material={fija} receiveShadow castShadow>
        <boxGeometry args={[W * 2, ALTO_PB, 0.24]} />
      </mesh>
      <mesh position={[-xs * (W - 0.12), ALTO_PB / 2, -D / 2]} material={fija} receiveShadow castShadow>
        <boxGeometry args={[0.24, ALTO_PB, D]} />
      </mesh>
      {op > 0.01 && (
        <>
          {/* el frente: la banda con el cartel, las vidrieras y la puerta */}
          <mesh position={[0, ALTO_PB - 0.45, -0.12]} material={deCorte(e.banda, grupo)} castShadow>
            <boxGeometry args={[W * 2, 0.9, 0.24]} />
          </mesh>
          <mesh position={[0, ALTO_PB - 0.45, 0.03]} material={cartelMat}>
            <planeGeometry args={[5.1, 0.85]} />
          </mesh>
          <mesh position={[0, (ALTO_PB - 0.9) / 2, -0.12]} material={vidrioCorte}>
            <boxGeometry args={[W * 2 - 0.3, ALTO_PB - 0.9, 0.2]} />
          </mesh>
          {[-W + 0.08, -W / 3, W / 3, W - 0.08].map((x, k) => (
            <mesh key={k} position={[x, (ALTO_PB - 0.9) / 2, -0.02]} material={paredCorte}>
              <boxGeometry args={[0.16, ALTO_PB - 0.9, 0.12]} />
            </mesh>
          ))}
          {/* la pared de la calle de costado */}
          <mesh position={[xs * (W - 0.12), ALTO_PB / 2, -D / 2]} material={paredCorte} castShadow>
            <boxGeometry args={[0.24, ALTO_PB, D]} />
          </mesh>
          {[-2.2, -5.2, -8.2].map((z, k) => (
            <mesh key={k} position={[xs * (W + 0.01), 1.55, z]} rotation={[0, (xs * Math.PI) / 2, 0]} material={vidrioCorte}>
              <planeGeometry args={[1.8, 1.7]} />
            </mesh>
          ))}
          {/* el toldo a rayas del color de la casa */}
          <mesh position={[0, ALTO_PB - 1.25, 0.8]} rotation={[-1.21, 0, 0]} material={toldoCorte} geometry={plano(W * 2 - 0.2, 1.71, 13)} castShadow />
          <mesh position={[0, ALTO_PB - 1.7, 1.6]} material={toldoCorte} geometry={plano(W * 2 - 0.2, 0.3, 13)} />
        </>
      )}
      {/* el piso de arriba y el techo: suben y se borran con el corte; el cucurucho va arriba */}
      <group position={[0, sube, 0]}>
        {op > 0.01 && (
          <>
            <mesh position={[0, ALTO_PB + PISO / 2, -D / 2]} material={paredCorte} castShadow receiveShadow>
              <boxGeometry args={[W * 2, PISO, D]} />
            </mesh>
            {[-W + 1.3, 0, W - 1.3].map((x, k) => (
              <mesh key={k} position={[x, ALTO_PB + 1.35, 0.01]} material={vidrioArriba}>
                <planeGeometry args={[1.25, 1.35]} />
              </mesh>
            ))}
            {[-1.8, -4.4, -7, -9.4].map((z, k) => (
              <mesh key={k} position={[xs * (W + 0.01), ALTO_PB + 1.35, z]} rotation={[0, (xs * Math.PI) / 2, 0]} material={vidrioArriba}>
                <planeGeometry args={[1.25, 1.35]} />
              </mesh>
            ))}
            <mesh position={[0, ALTO + 0.25, -D / 2]} material={deCorte('#F6EEDC', grupo)} castShadow>
              <boxGeometry args={[W * 2 + 0.1, 0.5, D + 0.1]} />
            </mesh>
            <mesh position={[0, ALTO + 0.52, -D / 2]} material={deCorte('#E9E6E0', grupo)}>
              <boxGeometry args={[W * 2 - 0.5, 0.06, D - 0.5]} />
            </mesh>
          </>
        )}
        {/* el cucurucho: con el corte sube y se va con el techo */}
        <Cucurucho bolas={e.bolas} grupo={grupo} s={cono * op} giro={Math.sin(frame / 40) * 0.5} />
      </group>
      {!abierto && (
        <mesh position={[0, ALTO + 0.01, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={mate('#E9E6E0', grupo)}>
          <planeGeometry args={[W * 2, D]} />
        </mesh>
      )}
      {/* las mesitas de la vereda (en la llena, con gente tomando helado) */}
      {[[-cola * (W - 1.1), 1.35], [-cola * (W - 3.0), 1.35]].map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh position={[0, 0.38, 0]} material={mate('#F4F2EC', grupo)} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.06, 16]} />
          </mesh>
          <mesh position={[0, 0.19, 0]} material={mate('#3A3A40', grupo)}>
            <cylinderGeometry args={[0.04, 0.04, 0.38, 6]} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh position={[s * 0.55, 0.24, 0]} material={mate(e.toldo, grupo)} castShadow>
                <boxGeometry args={[0.32, 0.48, 0.32]} />
              </mesh>
              {adentro.llena && <Persona x={s * 0.62} z={0} y={-0.06} rumbo={-s * (Math.PI / 2)} k={k * 2 + s + 5 + Math.floor(sillas[k])} grupo={grupo} sentado brazo={((frame + k * 31 + s * 11) % 70) < 15 ? 0.5 : 0} />}
            </group>
          ))}
        </group>
      ))}
      {abierto && <Interior e={e} grupo={grupo} a={adentro} />}
    </group>
  );
};

// ---------- El turista: "llega alguien que no es del barrio" (mochila, sombrero y la valija con rueditas) ----------
// perro: en vez del turista con valija, un vecino que pasea a su perro (en "Dos veterinarias": se le enferma el perro)
export const Turista: React.FC<{x: number; z: number; rumbo: number; paso: number; celu: number; valija?: boolean; perro?: boolean}> = ({x, z, rumbo, paso, celu, valija = true, perro}) => (
  <group position={[x, CORDON, z]} rotation={[0, rumbo, 0]}>
    <Persona x={0} z={0} y={0} rumbo={0} paso={paso} k={1} ropa="#E07B39" grupo="gente" brazo={celu} />
    {perro && (
      <>
        <Perro x={-0.5} z={0.14} rumbo={0} paso={paso} k={0} grupo="gente" />
        <Correa de={[-0.22, 0.62, 0.06]} a={[-0.5, 0.36, 0.3]} grupo="gente" />
      </>
    )}
    {!perro && (
    <>
    {/* la mochila */}
    <mesh position={[0, 0.74, -0.24]} material={mate('#2F6F8F', 'gente')} castShadow>
      <boxGeometry args={[0.34, 0.44, 0.2]} />
    </mesh>
    {/* el sombrero de paja */}
    <mesh position={[0, 1.215, 0]} material={mate('#E8D486', 'gente')} castShadow>
      <cylinderGeometry args={[0.27, 0.27, 0.025, 18]} />
    </mesh>
    <mesh position={[0, 1.28, 0]} material={mate('#E8D486', 'gente')}>
      <cylinderGeometry args={[0.13, 0.15, 0.12, 14]} />
    </mesh>
    <mesh position={[0, 1.24, 0]} material={mate('#C9483B', 'gente')}>
      <cylinderGeometry args={[0.152, 0.152, 0.035, 14]} />
    </mesh>
    </>
    )}
    {/* la valija que arrastra */}
    {valija && !perro && (
    <group position={[-0.34, 0, -0.32]} rotation={[0.28, 0, 0]}>
      <mesh position={[0, 0.3, 0]} material={mate('#C9483B', 'gente')} castShadow>
        <boxGeometry args={[0.22, 0.5, 0.36]} />
      </mesh>
      <mesh position={[0, 0.72, 0.1]} material={mate('#3A3A40', 'gente')}>
        <boxGeometry args={[0.03, 0.42, 0.03]} />
      </mesh>
    </group>
    )}
    {/* el celu en la mano, cuando busca */}
    {celu > 0.05 && (
      <mesh position={[0.23, 0.98 + celu * 0.18, 0.32]} rotation={[-0.6, 0, 0]} material={mate('#16171A', 'gente')}>
        <boxGeometry args={[0.09, 0.17, 0.015]} />
      </mesh>
    )}
  </group>
);

// ---------- La cola en la puerta de Brisamar (y al final, en Monteluna) ----------
// en fila por la vereda, desde la puerta hacia la esquina (lado), sin bajar a la calle
// perros: uno de cada dos espera con su perro al lado (en la veterinaria)
export const Cola: React.FC<{cx: number; lado: 1 | -1; aparece: number; grupo: Grupo; cuantos?: number; perros?: boolean}> = ({cx, lado, aparece, grupo, cuantos = 10, perros}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({length: cuantos}).map((_, k) => {
        const llega = aparece + k * 2;
        const e = Math.min(1, Math.max(0, (frame - llega) / 10));
        if (e <= 0) return null;
        const x = cx + lado * (0.7 + k * 0.52);
        const z = RESTO.frente + 0.7 + (k % 2) * 0.55;
        const persona = <Persona key={k} x={x} z={z} rumbo={-lado * (Math.PI / 2) + 0.25 * Math.sin(k * 2.3) + Math.sin((frame + k * 13) / 20) * 0.1} k={k + 4} grupo={grupo} escala={e} />;
        if (!perros || k % 2) return persona;
        return (
          <React.Fragment key={k}>
            {persona}
            <Perro x={x} z={z + 0.36} rumbo={-lado * (Math.PI / 2)} k={k + 1} grupo={grupo} escala={e} echado={k % 4 === 2} />
          </React.Fragment>
        );
      })}
    </>
  );
};
