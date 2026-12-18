// Los dos restaurantes de "Dos restaurantes" (4/11/2026), la gente y los autos. Todo lo que se mueve sale del frame
// (useCurrentFrame), nada de useFrame: así sale igual en el render.
import React, {useMemo} from 'react';
import {continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {CORDON, GRIS, PISO, R1, R2, RESTO, PX, azar, mate, texToldo, type Grupo} from './mundo';

// ---------- La gente: muñequitos como los de la maqueta ----------
const ROPA = ['#D9A441', '#5B7BB8', '#C9533F', '#EDE7DA', '#4E8F6D', '#8A5FA8', '#E07B39', '#3E4A5E', '#D96C8C', '#2F6F8F'];
const PELO = ['#2B1D14', '#5A3A22', '#C99B56', '#141414', '#7A4B2A'];
const PIEL = ['#E3B48F', '#B98563', '#F0C8A4', '#8D5B3D'];
const PANTALON = ['#2A2C33', '#3D4E6B', '#4A4036', '#22252B'];

type PersonaProps = {x: number; z: number; y?: number; rumbo: number; paso?: number; k: number; grupo?: Grupo; sentado?: boolean; escala?: number; brazo?: number; ropa?: string};
export const Persona: React.FC<PersonaProps> = ({x, z, y = CORDON, rumbo, paso = 0, k, grupo = 'ciudad', sentado, escala = 1, brazo = 0, ropa}) => {
  const camina = sentado ? 0 : 1;
  const piernas = Math.sin(paso) * 0.55 * camina;
  const rebote = Math.abs(Math.sin(paso)) * 0.035 * camina;
  const color = ropa ?? ROPA[k % ROPA.length];
  const baja = sentado ? -0.32 : 0;
  return (
    <group position={[x, y + rebote + baja, z]} scale={escala} rotation={[0, rumbo, 0]}>
      <mesh position={[0, 0.66, 0]} castShadow material={mate(color, grupo)}>
        <capsuleGeometry args={[0.17, 0.38, 4, 10]} />
      </mesh>
      <mesh position={[0, 1.08, 0]} castShadow material={mate(PIEL[k % PIEL.length], grupo)}>
        <sphereGeometry args={[0.15, 14, 12]} />
      </mesh>
      <mesh position={[0, 1.13, -0.02]} scale={[1.07, 0.74, 1.07]} material={mate(PELO[(k * 3) % PELO.length], grupo)}>
        <sphereGeometry args={[0.15, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={'p' + s} position={sentado ? [s * 0.08, 0.42, 0.16] : [s * 0.08, 0.38, 0]} rotation={sentado ? [Math.PI / 2, 0, 0] : [s * piernas, 0, 0]} material={mate(PANTALON[k % PANTALON.length], grupo)}>
          <boxGeometry args={[0.1, 0.38, 0.11]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <group key={'b' + s} position={[s * 0.21, 0.84, 0]} rotation={[s === 1 && brazo ? -1.3 * brazo : -s * piernas * 0.8, 0, s * 0.08]}>
          <mesh position={[0, -0.16, 0]} castShadow material={mate(color, grupo)}>
            <capsuleGeometry args={[0.05, 0.22, 3, 8]} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// ---------- Texto pintado (el cartel del local) y la foto del exhibidor: se cargan una vez, fuera de React ----------
const carteles = new Map<string, THREE.CanvasTexture>();
export const cartelTex = (texto: string, fondo = '#2D2C30') => {
  const clave = texto + fondo;
  if (carteles.has(clave)) return carteles.get(clave)!;
  const cv = document.createElement('canvas');
  cv.width = 768;
  cv.height = 128;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  carteles.set(clave, tex);
  const dibujar = () => {
    const c = cv.getContext('2d')!;
    c.fillStyle = fondo;
    c.fillRect(0, 0, 768, 128);
    c.fillStyle = '#F4EEDF';
    c.font = '600 64px Poppins';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    (c as CanvasRenderingContext2D & {letterSpacing: string}).letterSpacing = '14px';
    c.fillText(texto, 384, 70);
    tex.needsUpdate = true;
  };
  if (document.fonts.check('600 64px Poppins')) dibujar();
  else {
    const espera = delayRender('cartel ' + texto);
    document.fonts.load('600 64px Poppins').then(() => {
      dibujar();
      continueRender(espera);
    });
  }
  return tex;
};
// la foto se carga antes de armar la escena (prepararFotos); la textura sale de la imagen ya cargada, así está en
// el primer cuadro de cada tanda del render
let fotoExhibidor: THREE.Texture | null = null;
let imagenExhibidor: HTMLImageElement | null = null;
export const prepararFotos = () =>
  new Promise<void>((ok) => {
    const im = new Image();
    im.onload = () => {
      imagenExhibidor = im;
      ok();
    };
    im.onerror = () => ok();
    im.src = staticFile('dosresto/placa-negra.jpg');
  });
const exhibidorTex = () => {
  if (fotoExhibidor) return fotoExhibidor;
  fotoExhibidor = new THREE.Texture(imagenExhibidor ?? undefined);
  fotoExhibidor.colorSpace = THREE.SRGBColorSpace;
  fotoExhibidor.anisotropy = 8;
  fotoExhibidor.needsUpdate = true;
  return fotoExhibidor;
};

const madera = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 256;
    const c = cv.getContext('2d')!;
    c.fillStyle = '#E59A52';
    c.fillRect(0, 0, 256, 256);
    const r = azar(5);
    for (let y = 0; y < 256; y += 32) {
      c.fillStyle = 'rgba(120,60,20,.18)';
      c.fillRect(0, y, 256, 2);
      for (let x = (y / 32) % 2 ? 0 : 64; x < 256; x += 128) c.fillRect(x, y, 2, 32);
      c.fillStyle = `rgba(255,220,170,${0.05 + r() * 0.08})`;
      c.fillRect(0, y + 3, 256, 26);
    }
    t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 4);
    return t;
  };
})();

const vidrioCalido = new Map<Grupo, THREE.MeshLambertMaterial>();
const vidrio = (grupo: Grupo) => {
  if (!vidrioCalido.has(grupo)) {
    const m = mate('#56606A', grupo, {emissive: '#FFC978'}) as THREE.MeshLambertMaterial;
    vidrioCalido.set(grupo, m);
  }
  return vidrioCalido.get(grupo)!;
};

// cuánto se desarma un material transparente del corte (se comparte entre las piezas del corte)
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

const CREMA = '#E9D7B2';
// un plano con la textura repetida nu veces a lo ancho (las rayas del toldo)
const planos = new Map<string, THREE.PlaneGeometry>();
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
const ALTO_PB = 3.4;
const ALTO = ALTO_PB + PISO;

type RestoProps = {
  cx: number; nombre: string; grupo: Grupo; lado: 1 | -1;
  luz: number; // 0 a 1: las vidrieras prendidas (el lleno)
  corte?: number; // 0 a 1: se abre como una maqueta (solo el 2)
  apagado?: number; // 0 a 1: el otro, más triste
  mostrador?: Mostrador;
  children?: React.ReactNode;
};
// lo que pasa en el mostrador: la clienta paga (brazo) y la placa brilla
export type Mostrador = {paga: number; brillo: number};
// un restaurante en la esquina: cx es el centro de su frente; el frente da a la avenida (z = RESTO.frente)
export const Resto: React.FC<RestoProps> = ({cx, nombre, grupo, lado, luz, corte = 0, mostrador, children}) => {
  const cartel = cartelTex(nombre);
  const w = RESTO.ancho / 2, d = RESTO.fondo;
  const toldo = texToldo('#CF3F33');
  const v = vidrio(grupo);
  v.emissiveIntensity = 0.15 + luz * 0.85;
  // las partes que se van con el corte
  const op = 1 - Math.min(1, corte * 1.6);
  opCorte[grupo] = op;
  const sube = corte * corte * 9;
  const paredCorte = deCorte(CREMA, grupo);
  const vidrioCorte = deCorte('#56606A', grupo);
  const vidrioArriba = deCorte('#7D8995', grupo);
  vidrioCorte.emissive.set('#FFC978');
  vidrioCorte.emissiveIntensity = 0.15 + luz * 0.85;
  const toldoCorte = deCorte('#ffffff', grupo, toldo);
  toldoCorte.side = THREE.DoubleSide;
  const cartelMat = useMemo(() => (cartel ? (mate('#ffffff', grupo, {map: cartel, transparent: true}) as THREE.MeshLambertMaterial) : null), [cartel, grupo]);
  if (cartelMat) cartelMat.opacity = op;
  const abierto = corte > 0.001;
  const arriba = mate(CREMA, grupo);
  const techo = mate('#E9E6E0', grupo);
  const xs = lado; // la pared que da a la calle de costado
  return (
    <group position={[cx, CORDON, RESTO.frente]}>
      {/* planta baja: el fondo y la pared medianera siempre; el frente y el costado se van con el corte */}
      <mesh position={[0, ALTO_PB / 2, -d + 0.12]} material={arriba} receiveShadow castShadow>
        <boxGeometry args={[w * 2, ALTO_PB, 0.24]} />
      </mesh>
      <mesh position={[-xs * (w - 0.12), ALTO_PB / 2, -d / 2]} material={arriba} receiveShadow castShadow>
        <boxGeometry args={[0.24, ALTO_PB, d]} />
      </mesh>
      {op > 0.01 && (
        <>
          {/* el frente: banda oscura con el cartel, vidrieras y la puerta */}
          <mesh position={[0, ALTO_PB - 0.45, -0.12]} material={deCorte('#2D2C30', grupo)} castShadow>
            <boxGeometry args={[w * 2, 0.9, 0.24]} />
          </mesh>
          {cartelMat && (
            <mesh position={[0, ALTO_PB - 0.45, 0.03]} material={cartelMat}>
              <planeGeometry args={[5.1, 0.85]} />
            </mesh>
          )}
          <mesh position={[0, (ALTO_PB - 0.9) / 2, -0.12]} material={vidrioCorte}>
            <boxGeometry args={[w * 2 - 0.3, ALTO_PB - 0.9, 0.2]} />
          </mesh>
          {[-w + 0.08, -w / 3, w / 3, w - 0.08].map((x, k) => (
            <mesh key={k} position={[x, (ALTO_PB - 0.9) / 2, -0.02]} material={paredCorte}>
              <boxGeometry args={[0.16, ALTO_PB - 0.9, 0.12]} />
            </mesh>
          ))}
          {/* la pared de la calle de costado, con ventanas */}
          <mesh position={[xs * (w - 0.12), ALTO_PB / 2, -d / 2]} material={paredCorte} castShadow>
            <boxGeometry args={[0.24, ALTO_PB, d]} />
          </mesh>
          {[-2.2, -5.2, -8.2].map((z, k) => (
            <mesh key={k} position={[xs * (w + 0.01), 1.55, z]} rotation={[0, xs * Math.PI / 2, 0]} material={vidrioCorte}>
              <planeGeometry args={[1.8, 1.7]} />
            </mesh>
          ))}
          {/* el toldo a rayas */}
          <group position={[0, 0, 0]}>
            <mesh position={[0, ALTO_PB - 1.25, 0.8]} rotation={[-1.21, 0, 0]} material={toldoCorte} geometry={plano(w * 2 - 0.2, 1.71, 13)} castShadow />
            <mesh position={[0, ALTO_PB - 1.7, 1.6]} material={toldoCorte} geometry={plano(w * 2 - 0.2, 0.3, 13)} />
          </group>
        </>
      )}
      {/* el piso de arriba y el techo: suben y se borran con el corte */}
      {op > 0.01 && (
        <group position={[0, sube, 0]}>
          <mesh position={[0, ALTO_PB + PISO / 2, -d / 2]} material={paredCorte} castShadow receiveShadow>
            <boxGeometry args={[w * 2, PISO, d]} />
          </mesh>
          {[-w + 1.3, 0, w - 1.3].map((x, k) => (
            <mesh key={k} position={[x, ALTO_PB + 1.35, 0.01]} material={vidrioArriba}>
              <planeGeometry args={[1.25, 1.35]} />
            </mesh>
          ))}
          {[-1.8, -4.4, -7, -9.4].map((z, k) => (
            <mesh key={k} position={[xs * (w + 0.01), ALTO_PB + 1.35, z]} rotation={[0, xs * Math.PI / 2, 0]} material={vidrioArriba}>
              <planeGeometry args={[1.25, 1.35]} />
            </mesh>
          ))}
          <mesh position={[0, ALTO + 0.25, -d / 2]} material={deCorte('#F1E6CE', grupo)} castShadow>
            <boxGeometry args={[w * 2 + 0.1, 0.5, d + 0.1]} />
          </mesh>
          <mesh position={[0, ALTO + 0.52, -d / 2]} material={deCorte('#E9E6E0', grupo)}>
            <boxGeometry args={[w * 2 - 0.5, 0.06, d - 0.5]} />
          </mesh>
          {[[-1.5, -3], [1.2, -6.5]].map(([x, z], k) => (
            <mesh key={k} position={[x, ALTO + 0.9, z]} material={deCorte('#D9D9D6', grupo)} castShadow>
              <boxGeometry args={[1.4, 0.7, 1.0]} />
            </mesh>
          ))}
        </group>
      )}
      {/* el techo de la planta baja se ve cuando está cerrado (por si la cámara mira de arriba) */}
      {!abierto && (
        <mesh position={[0, ALTO + 0.01, -d / 2]} rotation={[-Math.PI / 2, 0, 0]} material={techo}>
          <planeGeometry args={[w * 2, d]} />
        </mesh>
      )}
      {/* las mesitas de la vereda */}
      {[[-w + 1.1, 1.35, '#E58AA6'], [-w + 3.0, 1.35, '#E8C04A']].map(([x, z, silla], k) => (
        <group key={k} position={[x as number, 0, z as number]}>
          <mesh position={[0, 0.38, 0]} material={mate('#F4F2EC', grupo)} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.06, 16]} />
          </mesh>
          <mesh position={[0, 0.19, 0]} material={mate('#3A3A40', grupo)}>
            <cylinderGeometry args={[0.04, 0.04, 0.38, 6]} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.55, 0.24, 0]} material={mate(silla as string, grupo)} castShadow>
              <boxGeometry args={[0.32, 0.48, 0.32]} />
            </mesh>
          ))}
        </group>
      ))}
      {abierto && <Interior grupo={grupo} m={mostrador ?? {paga: 0, brillo: 0}} />}
      {children}
    </group>
  );
};

// ---------- Adentro del Resto 2: barra, estantes con botellas, mesas llenas, el exhibidor de Coloz ----------
export const MOSTRADOR = {x: 2.66, y: 1.096, z: -8.6}; // la placa: acostada sobre la mesada, en la esquina de la caja (local al frente del resto)
const MESAS: [number, number][] = [[-2.3, -6.6], [0.1, -6.6], [2.4, -6.4], [-2.3, -4.1], [0.1, -4.0], [2.5, -3.9], [-2.2, -1.6], [0.2, -1.6], [2.5, -1.5]];
const Interior: React.FC<{grupo: Grupo; m: Mostrador}> = ({grupo, m}) => {
  const frame = useCurrentFrame();
  const piso = useMemo(() => mate('#ffffff', grupo, {map: madera()}), [grupo]);
  const w = RESTO.ancho / 2, d = RESTO.fondo;
  const r = useMemo(() => azar(31), []);
  const botellas = useMemo(() => {
    const lista: [number, number, string][] = [];
    const cols = ['#3F7D4E', '#8C2F39', '#C99A3E', '#2F4A6E', '#D9D2C0'];
    for (const y of [1.62, 2.12, 2.62]) for (let x = -w + 0.5; x < w - 1.2; x += 0.24) lista.push([x, y, cols[Math.floor(r() * cols.length)]]);
    return lista;
  }, [r, w]);
  return (
    <group>
      <mesh position={[0, 0.02, -d / 2]} rotation={[-Math.PI / 2, 0, 0]} material={piso} receiveShadow>
        <planeGeometry args={[w * 2 - 0.3, d - 0.3]} />
      </mesh>
      {/* la barra */}
      <mesh position={[-0.3, 0.52, -8.95]} material={mate('#EFE3CB', grupo)} castShadow receiveShadow>
        <boxGeometry args={[w * 2 - 1.5, 1.04, 0.75]} />
      </mesh>
      <mesh position={[-0.3, 1.06, -8.95]} material={mate('#8B5A3C', grupo)} receiveShadow>
        <boxGeometry args={[w * 2 - 1.4, 0.07, 0.85]} />
      </mesh>
      {/* estantes y botellas en la pared del fondo */}
      {[1.5, 2.0, 2.5].map((y) => (
        <mesh key={y} position={[-0.4, y, -d + 0.36]} material={mate('#8B5A3C', grupo)}>
          <boxGeometry args={[w * 2 - 1.6, 0.06, 0.3]} />
        </mesh>
      ))}
      {botellas.map(([x, y, c], k) => (
        <mesh key={k} position={[x, y + 0.17, -d + 0.36]} material={mate(c, grupo)}>
          <cylinderGeometry args={[0.055, 0.06, 0.3, 6]} />
        </mesh>
      ))}
      {/* la caja registradora */}
      <mesh position={[2.0, 1.22, -9.0]} rotation={[-0.3, 0, 0]} material={mate('#2D2C30', grupo)}>
        <boxGeometry args={[0.5, 0.26, 0.36]} />
      </mesh>
      {/* mesas con gente */}
      {MESAS.map(([x, z], k) => (
        <group key={k} position={[x, 0, z]}>
          <mesh position={[0, 0.74, 0]} material={mate('#F6F4EE', grupo)} castShadow receiveShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.06, 18]} />
          </mesh>
          <mesh position={[0, 0.37, 0]} material={mate('#3A3A40', grupo)}>
            <cylinderGeometry args={[0.05, 0.05, 0.74, 6]} />
          </mesh>
          {[0, 1].map((s) => {
            const ang = s * Math.PI + (k % 2) * 0.6;
            const px = Math.sin(ang) * 0.62, pz = Math.cos(ang) * 0.62;
            return (
              <group key={s}>
                <mesh position={[px * 1.05, 0.24, pz * 1.05]} material={mate(k % 3 === 0 ? '#C9653A' : '#E07B39', grupo)} castShadow>
                  <boxGeometry args={[0.34, 0.48, 0.34]} />
                </mesh>
                {(k + s) % 5 !== 4 && <Persona x={px} z={pz} y={0.1} rumbo={ang + Math.PI} k={k * 2 + s} grupo={grupo} sentado brazo={((frame + k * 17 + s * 9) % 90) < 20 ? 0.5 : 0} />}
              </group>
            );
          })}
          {/* los platos */}
          {[0.18, -0.18].map((o) => (
            <mesh key={o} position={[o, 0.78, o * 0.5]} material={mate('#FFFFFF', grupo)}>
              <cylinderGeometry args={[0.12, 0.1, 0.02, 12]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* los mozos */}
      <Persona x={-1.2} z={-5.3} y={0.02} rumbo={0.4 + Math.sin(frame / 25) * 0.3} k={3} ropa="#1F2024" grupo={grupo} />
      <Persona x={1.3} z={-2.8} y={0.02} rumbo={-2.2 + Math.sin(frame / 31) * 0.4} k={7} ropa="#1F2024" grupo={grupo} />
      {/* la cajera detrás de la barra y la clienta que paga (Martina) */}
      <Persona x={2.05} z={-9.75} y={0.02} rumbo={0.15} k={8} ropa="#1F2024" grupo={grupo} />
      <Persona x={2.2} z={-8.0} y={0.02} rumbo={Math.PI - 0.35} k={5} ropa="#D96C8C" grupo={grupo} brazo={m.paga} />
      <Placa brillo={m.brillo} />
    </group>
  );
};

// la placa de Coloz (11 × 11 cm, a escala) pegada sobre la mesada, en la esquina de la caja, con las letras hacia el
// cliente (Pedro, 6/11). Negra, con NFC y QR, la de American Cotton; brilla cuando el texto la nombra
export const Placa: React.FC<{brillo?: number}> = ({brillo = 0}) => {
  const tex = exhibidorTex();
  const lado = 0.11;
  return (
    <group position={[MOSTRADOR.x, MOSTRADOR.y, MOSTRADOR.z]} rotation={[-Math.PI / 2, 0, 0]}>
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
          <planeGeometry args={[lado * 1.5, lado * 1.5]} />
          <meshBasicMaterial color="#FFD27A" transparent opacity={brillo * 0.4} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
};

// ---------- Los que caminan por las veredas ----------
type Caminante = {x0: number; z: number; v: number; k: number; eje: 'x' | 'z'};
const CAMINANTES: Caminante[] = (() => {
  const r = azar(77);
  const lista: Caminante[] = [];
  for (let k = 0; k < 34; k++) {
    const eje = r() < 0.7 ? 'x' : 'z';
    if (eje === 'x') {
      const z = [-9.0, -9.9, 9.0, 9.9, -45.3, -38, 45.3, 38][Math.floor(r() * 8)];
      lista.push({x0: (r() - 0.5) * 200, z, v: (r() < 0.5 ? -1 : 1) * (0.9 + r() * 0.5), k, eje});
    } else {
      const i = Math.floor(r() * 6) - 3;
      const x = i * PX + 22.5 + (r() < 0.5 ? -6.6 : 6.6);
      lista.push({x0: x, z: (r() - 0.5) * 160, v: (r() < 0.5 ? -1 : 1) * (0.9 + r() * 0.5), k, eje});
    }
  }
  return lista;
})();
const envolver = (v: number, a: number, b: number) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));
export const Caminantes: React.FC<{cerca?: [number, number]; radio?: number}> = ({cerca = [0, 0], radio = 999}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return (
    <>
      {CAMINANTES.map((c, k) => {
        const x = c.eje === 'x' ? envolver(c.x0 + c.v * t * 1.3, -110, 110) : c.x0;
        const z = c.eje === 'z' ? envolver(c.z + c.v * t * 1.3, -90, 80) : c.z;
        // que no caminen por adentro de los restaurantes ni de las mesitas
        if (Math.abs(z - RESTO.frente) < 1.2 && (Math.abs(x - R1.x) < 4.5 || Math.abs(x - R2.x) < 4.5)) return null;
        if (Math.hypot(x - cerca[0], z - cerca[1]) > radio) return null;
        const rumbo = c.eje === 'x' ? (c.v > 0 ? Math.PI / 2 : -Math.PI / 2) : c.v > 0 ? 0 : Math.PI;
        return <Persona key={k} x={x} z={z} rumbo={rumbo} paso={t * 7 + k} k={c.k} />;
      })}
    </>
  );
};

// ---------- Los autos ----------
type Auto = {carril: number; x0: number; v: number; color: string; eje: 'x' | 'z'};
const AUTOS: Auto[] = (() => {
  const r = azar(91);
  const colores = ['#F2F2EE', '#2A2D33', '#2F4A6E', '#B8403A', '#8E959C', '#5D6B4A', '#E8E3D6', '#3B3F46'];
  const lista: Auto[] = [];
  for (let k = 0; k < 16; k++) lista.push({carril: [-6, -2, 2, 6][k % 4], x0: (r() - 0.5) * 220, v: (k % 4 < 2 ? -1 : 1) * (5 + r() * 3), color: colores[Math.floor(r() * colores.length)], eje: 'x'});
  for (let k = 0; k < 8; k++) {
    const i = (k % 4) - 2;
    lista.push({carril: i * PX + 22.5 + (k < 4 ? -2.4 : 2.4), x0: (r() - 0.5) * 160, v: (k < 4 ? 1 : -1) * (4 + r() * 3), color: colores[Math.floor(r() * colores.length)], eje: 'z'});
  }
  return lista;
})();
export const Autos: React.FC<{velocidad?: number}> = ({velocidad = 1}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return (
    <>
      {AUTOS.map((a, k) => {
        const p = envolver(a.x0 + a.v * t * velocidad, -130, 130);
        const pos: [number, number, number] = a.eje === 'x' ? [p, 0, a.carril] : [a.carril, 0, envolver(a.x0 + a.v * t * velocidad, -100, 90)];
        // en la avenida no cruzan la esquina mientras pasa otro: simple, los de las calles frenan antes de la avenida
        if (a.eje === 'z' && Math.abs(pos[2]) < 10) return null;
        const rot = a.eje === 'x' ? (a.v > 0 ? Math.PI / 2 : -Math.PI / 2) : a.v > 0 ? 0 : Math.PI;
        return (
          <group key={k} position={pos} rotation={[0, rot, 0]}>
            <mesh position={[0, 0.42, 0]} material={mate(a.color)} castShadow>
              <boxGeometry args={[1.45, 0.55, 3.0]} />
            </mesh>
            <mesh position={[0, 0.88, -0.15]} material={mate(a.color)} castShadow>
              <boxGeometry args={[1.25, 0.42, 1.55]} />
            </mesh>
            <mesh position={[0, 0.88, -0.15]} material={mate('#59626C')}>
              <boxGeometry args={[1.27, 0.3, 1.4]} />
            </mesh>
            {[[-0.62, 1], [0.62, 1], [-0.62, -1], [0.62, -1]].map(([x, z], j) => (
              <mesh key={j} position={[x, 0.2, z * 0.95]} rotation={[0, 0, Math.PI / 2]} material={mate('#1E1F23')}>
                <cylinderGeometry args={[0.22, 0.22, 0.2, 10]} />
              </mesh>
            ))}
          </group>
        );
      })}
    </>
  );
};

// ---------- La cola en la puerta del Resto 2 (cuando "está siempre lleno") ----------
export const Cola: React.FC<{cx: number; aparece: number; grupo: Grupo; cuantos?: number}> = ({cx, aparece, grupo, cuantos = 9}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({length: cuantos}).map((_, k) => {
        const llega = aparece + k * 2;
        const e = Math.min(1, Math.max(0, (frame - llega) / 10));
        if (e <= 0) return null;
        const x = cx + 0.9 + (k % 3) * 0.55 - (k > 5 ? 1.4 : 0);
        const z = RESTO.frente + 0.9 + Math.floor(k / 3) * 0.55 + (k % 2) * 0.2;
        return <Persona key={k} x={x} z={z} rumbo={Math.PI + 0.3 * Math.sin(k) + Math.sin((frame + k * 13) / 20) * 0.1} k={k + 4} grupo={grupo} escala={e} />;
      })}
    </>
  );
};

export {GRIS};

// ---------- Los que salen contentos del Resto 1 ("¿Y el otro?") ----------
// la misma cuenta la usan los globitos en 2D para seguirles la cabeza
export const posSale = (k: number, frame: number, desde: number) => {
  const t = (frame - desde - k * 9) / 30;
  if (t < 0) return null;
  const x0 = R1.x + (k - 1) * 1.7;
  const z0 = RESTO.frente - 0.4;
  const salida = 1.0; // segundos hasta la vereda
  if (t < salida) return {x: x0, z: z0 + (t / salida) * 2.3, rumbo: 0, paso: t * 7};
  const dir = k === 0 ? -1 : 1;
  return {x: x0 + dir * (t - salida) * 1.3, z: z0 + 2.3, rumbo: (dir * Math.PI) / 2, paso: t * 7};
};
export const Salen: React.FC<{desde: number}> = ({desde}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((k) => {
        const p = posSale(k, frame, desde);
        if (!p) return null;
        return <Persona key={k} x={p.x} z={p.z} rumbo={p.rumbo} paso={p.paso} k={k * 3 + 1} grupo="r1" />;
      })}
    </>
  );
};
