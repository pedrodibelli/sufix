// El kit de "dos locales en la misma cuadra" (7/11/2026): el local genérico. Es la fachada de las heladerías y los
// acuarios (planta baja con el cartel, la vidriera y el toldo, el piso de arriba, el corte que lo abre como una maqueta
// y las mesitas de la vereda) con lo que cambia de un rubro a otro enchufado: lo de adentro (`Interior`), el ícono
// gigante del techo (`Icono`) y el color de la vidriera. Va en los mismos lugares que los restaurantes de
// "Dos restaurantes" (R1 y R2 de ../dosresto/mundo.ts).
import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {CORDON, PISO, RESTO, azar, mate, texToldo, type Grupo} from '../dosresto/mundo';
import {Persona, cartelTex} from '../dosresto/restos';
import {D, W, type Adentro} from '../helad3d/heladerias';

export const ALTO_PB = 3.4;
export const ALTO = ALTO_PB + PISO;

// cada local: el nombre del cartel, el color del toldo y de la banda, y dos colores propios (los del ícono del techo)
export type EstiloLocal = {nombre: string; toldo: string; banda: string; colores: [string, string]};
export type InteriorProps = {e: EstiloLocal; grupo: Grupo; a: Adentro};
export type IconoProps = {e: EstiloLocal; grupo: Grupo};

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
const CREMA = '#F1EDE4';

export type LocalProps = {
  cx: number; e: EstiloLocal; grupo: Grupo; lado: 1 | -1;
  luz: number; // 0 a 1: la vidriera prendida
  corte: number; // 0 a 1: se abre como una maqueta
  cono: number; // 0 a 1: el ícono del techo
  adentro: Adentro;
  cola?: 1 | -1; // para qué lado de la puerta sale la cola (las mesitas de la vereda van del otro)
};
type Config = {
  Interior: React.FC<InteriorProps>;
  Icono: React.FC<IconoProps>;
  vidrio: [string, string]; // color del vidrio y de la luz de adentro
  vereda?: boolean; // mesitas en la vereda (con gente cuando está llena)
  casa?: boolean; // una casa, no un local: sin toldo ni cartel
};

// arma el local de un rubro: const Farmacia = crearLocal({Interior, Icono, vidrio: [...]})
export const crearLocal = ({Interior, Icono, vidrio, vereda, casa}: Config): React.FC<LocalProps> => {
  const Local: React.FC<LocalProps> = ({cx, e, grupo, lado, luz, corte, cono, adentro, cola = lado}) => {
    const frame = useCurrentFrame();
    const cartel = cartelTex(e.nombre, e.banda);
    const toldo = texToldo(e.toldo);
    const op = 1 - Math.min(1, corte * 1.6);
    opCorte[grupo] = op;
    const sube = corte * corte * 9;
    const paredCorte = deCorte(CREMA, grupo);
    const vidrioCorte = deCorte(vidrio[0], grupo);
    vidrioCorte.emissive.set(vidrio[1]);
    vidrioCorte.emissiveIntensity = 0.15 + luz * 0.75;
    const vidrioArriba = deCorte('#7D8995', grupo);
    const toldoCorte = deCorte('#ffffff', grupo, toldo);
    toldoCorte.side = THREE.DoubleSide;
    const cartelMat = useMemo(() => mate('#ffffff', grupo, {map: cartel, transparent: true}) as THREE.MeshLambertMaterial, [cartel, grupo]);
    cartelMat.opacity = op;
    const abierto = corte > 0.001;
    const fija = mate(CREMA, grupo);
    const xs = lado;
    const r = useMemo(() => azar(e.nombre.charCodeAt(0)), [e.nombre]);
    const sillas = useMemo(() => [r() * 6, r() * 6], [r]);
    const s = cono * op;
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
            <mesh position={[0, ALTO_PB - 0.45, -0.12]} material={deCorte(e.banda, grupo)} castShadow>
              <boxGeometry args={[W * 2, 0.9, 0.24]} />
            </mesh>
            {!casa && (
              <mesh position={[0, ALTO_PB - 0.45, 0.03]} material={cartelMat}>
                <planeGeometry args={[5.1, 0.85]} />
              </mesh>
            )}
            <mesh position={[0, (ALTO_PB - 0.9) / 2, -0.12]} material={vidrioCorte}>
              <boxGeometry args={[W * 2 - 0.3, ALTO_PB - 0.9, 0.2]} />
            </mesh>
            {[-W + 0.08, -W / 3, W / 3, W - 0.08].map((x, k) => (
              <mesh key={k} position={[x, (ALTO_PB - 0.9) / 2, -0.02]} material={paredCorte}>
                <boxGeometry args={[0.16, ALTO_PB - 0.9, 0.12]} />
              </mesh>
            ))}
            <mesh position={[xs * (W - 0.12), ALTO_PB / 2, -D / 2]} material={paredCorte} castShadow>
              <boxGeometry args={[0.24, ALTO_PB, D]} />
            </mesh>
            {[-2.2, -5.2, -8.2].map((z, k) => (
              <mesh key={k} position={[xs * (W + 0.01), 1.55, z]} rotation={[0, (xs * Math.PI) / 2, 0]} material={vidrioCorte}>
                <planeGeometry args={[1.8, 1.7]} />
              </mesh>
            ))}
            {!casa && (
              <>
                <mesh position={[0, ALTO_PB - 1.25, 0.8]} rotation={[-1.21, 0, 0]} material={toldoCorte} geometry={plano(W * 2 - 0.2, 1.71, 13)} castShadow />
                <mesh position={[0, ALTO_PB - 1.7, 1.6]} material={toldoCorte} geometry={plano(W * 2 - 0.2, 0.3, 13)} />
              </>
            )}
          </>
        )}
        {/* el piso de arriba y el techo: suben y se borran con el corte; el ícono va arriba */}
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
              <mesh position={[0, ALTO + 0.25, -D / 2]} material={deCorte('#F2F1EC', grupo)} castShadow>
                <boxGeometry args={[W * 2 + 0.1, 0.5, D + 0.1]} />
              </mesh>
              <mesh position={[0, ALTO + 0.52, -D / 2]} material={deCorte('#E9E6E0', grupo)}>
                <boxGeometry args={[W * 2 - 0.5, 0.06, D - 0.5]} />
              </mesh>
            </>
          )}
          {s > 0.001 && (
            <group position={[0, ALTO + 0.55, -1.7]} scale={s} rotation={[0, Math.sin(frame / 40) * 0.5, 0]}>
              <Icono e={e} grupo={grupo} />
            </group>
          )}
        </group>
        {!abierto && (
          <mesh position={[0, ALTO + 0.01, -D / 2]} rotation={[-Math.PI / 2, 0, 0]} material={mate('#E9E6E0', grupo)}>
            <planeGeometry args={[W * 2, D]} />
          </mesh>
        )}
        {/* las mesitas de la vereda (en la llena, con gente) */}
        {vereda &&
          [[-cola * (W - 1.1), 1.35], [-cola * (W - 3.0), 1.35]].map(([x, z], k) => (
            <group key={k} position={[x, 0, z]}>
              <mesh position={[0, 0.38, 0]} material={mate('#F4F2EC', grupo)} castShadow>
                <cylinderGeometry args={[0.36, 0.36, 0.06, 16]} />
              </mesh>
              <mesh position={[0, 0.19, 0]} material={mate('#3A3A40', grupo)}>
                <cylinderGeometry args={[0.04, 0.04, 0.38, 6]} />
              </mesh>
              {[-1, 1].map((sd) => (
                <group key={sd}>
                  <mesh position={[sd * 0.55, 0.24, 0]} material={mate(e.toldo, grupo)} castShadow>
                    <boxGeometry args={[0.32, 0.48, 0.32]} />
                  </mesh>
                  {adentro.llena && <Persona x={sd * 0.62} z={0} y={-0.06} rumbo={-sd * (Math.PI / 2)} k={k * 2 + sd + 5 + Math.floor(sillas[k])} grupo={grupo} sentado brazo={((frame + k * 31 + sd * 11) % 70) < 15 ? 0.5 : 0} />}
                </group>
              ))}
            </group>
          ))}
        {abierto && <Interior e={e} grupo={grupo} a={adentro} />}
      </group>
    );
  };
  return Local;
};
