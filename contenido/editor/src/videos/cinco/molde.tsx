// El molde de "¿A cuál entrarías?" para cualquier rubro del kit (8/11/2026, Pedro: "adaptar ese formato a las
// barberías, cafeterías, gimnasio… con el otro gancho, para tener más cantidad"). Es el de las pizzerías (./index.tsx)
// con los datos del rubro (el `Rubro` de su carpeta ../<rubro>3d): los nombres del 1 y el 2, la categoría, la lista de
// Google, el "10/10", la reseña que se publica y las que le llegan al final. Los números son siempre los mismos (5,0 con
// 8 contra 4,6 con 600). Lo único distinto del de las pizzerías: en "necesitás que muchos lo digan" las reseñas van en
// el centro (en las pizzerías salían de cada cliente, y cada local tiene a su gente en otro lado).
// Cada rubro: src/videos/cinco-<id>/guion.json (la voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs
// cinco-<id> colo) e index.tsx. Render: npx remotion render src/index-reels.ts cinco-<id> "<salida>.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {crearCamara, type Clave, type Pose, type V3} from '../dosresto/camara';
import {CORDON, R1, R2, RESTO} from '../dosresto/mundo';
import {Chip, Comenta, Confeti, EnLaCiudad, Estrellas, Globo, Logo, Niebla, Titulares, sp, tramo, type Grupo} from '../dosresto/capas';
import {Telefono} from '../dosresto/pantallas';
import {type EstadoEscena} from '../kit3d/escena';
import {type Rubro} from '../kit3d/motor';
import {Destello, FichaHelado, PlacaGrande, ROJO, RankingGoogle, VERDE, type Ranking} from '../helad3d/capas';
import {PantallaResena} from '../helad3d/pantallas';

cargarFuente();

const INICIO = 4;
const f = (s: number) => Math.round(INICIO + s * 30);
type Nota = {desde: number; hasta: number; palabras: [string, number][]; dichas: [string, number, number][]};
type Datos = {total: number; notas: Nota[]};
// mama: la reseña de la mamá ("“¡El mejor corte del mundo, hijo!”")
export type ExtraCinco = {mama: string};

export const crearCinco = (datosVoz: unknown, voz: string, R: Rubro, extra: ExtraCinco) => {
  const datos = datosVoz as Datos;
  const N = datos.notas;
  const TODAS = N.flatMap((n) => n.dichas);
  const w = (palabra: string, k = 0) => {
    const x = TODAS.filter(([p]) => p === palabra)[k];
    if (!x) throw new Error(`El guion no dice "${palabra}" (${k})`);
    return f(x[1]);
  };
  const nota = (n: number) => f(N[n].desde);
  const T = {
    entrarias: w('entrarias'),
    n1: nota(1), cinco: w('cinco'), ocho: w('ocho'),
    n2: nota(2), cuatro: w('cuatro'), seiscientas: w('seiscientas'),
    n3: nota(3), segunda: w('segunda'),
    n4: nota(4), cualquiera: w('cualquiera'),
    n5: nota(5), mama: w('mama'), amigos: w('amigos'), dueno: w('dueno'),
    n6: nota(6), inventas: w('inventas'),
    n7: nota(7), google: w('google'), arriba: w('arriba'),
    n8: nota(8), bueno: w('bueno'),
    n9: nota(9), muchos: w('muchos'), digan: w('digan'),
    n10: nota(10), esta: w('esta'),
    n11: nota(11), celular: w('celular'),
    n12: nota(12), abre: w('abre'),
    comenta: w('comenta'), y13: f(N[13].dichas.filter(([p]) => p === 'y')[0][1]),
  };
  const FIN_VOZ = f(datos.total);
  const COLA = 56;

  const UNO = {nombre: R.uno.nombre, nota: 5.0, resenas: 8};
  const DOS = {nombre: R.dos.nombre, nota: 4.6, resenas: 600};
  const RANKING: Ranking = {...R.ranking, uno: [DOS.nombre, 4.6, 600], local: [UNO.nombre, 5.0, 8]};
  const RESENA = R.resena;
  const Escena3D = R.Escena;

  // ---------- La cámara (nunca corta) ----------
  const io = Easing.inOut(Easing.cubic);
  const sale = Easing.out(Easing.cubic);
  const P = (t: V3, d: number, yaw: number, pitch: number, fov = 28): Pose => ({t, d, yaw, pitch, fov});
  const UNO_F: V3 = [R1.x + 0.4, 1.8, R1.z - 1.5];
  const DOS_F: V3 = [R2.x + 0.8, 1.5, R2.z + 0.6];
  const CLAVES: Clave[] = [
    {f: 0, pose: P([0, 0, -12], 250, 50, 60)},
    {f: T.entrarias + 14, pose: P([0, 1, -11], 136, 18, 40), e: sale},
    // "a una … con 5 estrellas y 8 reseñas": la primera
    {f: T.n1 + 10, pose: P(UNO_F, 25, 24, 24), e: io},
    {f: T.n2 - 4, pose: P(UNO_F, 22, 18, 22)},
    // "o a una con 4,6 y 600": la segunda, con su cola
    {f: T.n2 + 8, pose: P(DOS_F, 32, -24, 20), e: io},
    {f: T.n3 - 4, pose: P(DOS_F, 34, -30, 22)},
    // "yo, a la segunda": las dos de lejos
    {f: T.n3 + 8, pose: P([0, 1, -11], 112, 10, 36), e: io},
    {f: T.n4 - 4, pose: P([0, 1, -11], 106, 4, 34)},
    // "un 5 con 8 reseñas puede ser cualquiera. la mamá, los amigos, el dueño."
    {f: T.n4 + 8, pose: P(UNO_F, 24, 22, 24), e: io},
    {f: T.n6 - 4, pose: P(UNO_F, 20, 12, 22)},
    // "600 reseñas no las inventás"
    {f: T.n6 + 8, pose: P(DOS_F, 30, -22, 26), e: io},
    {f: T.n7 - 2, pose: P(DOS_F, 36, -30, 28)},
    // "no alcanza con ser bueno": adentro de la primera, lo del rubro (donde en la heladería iba la vitrina)
    {f: T.n8 + 6, pose: P([R1.x - 0.7, 1.0, R1.z - 6.3], 10, 20, 34), e: io},
    {f: T.n9 - 4, pose: P([R1.x - 0.5, 1.0, R1.z - 6.2], 8.6, 14, 32)},
    // "necesitás que muchos lo digan": el local entero
    {f: T.n9 + 6, pose: P([R1.x - 0.45, 1.0, R1.z - 3.7], 23, 8, 48), e: io},
    {f: T.n10 + 10, pose: P([R1.x - 0.45, 1.0, R1.z - 3.7], 22, 3, 50)},
    // detrás de la placa, de la toma y del celu: sube sobre la primera, que se llena
    {f: T.n12, pose: P([R1.x - 3.5, 3, R1.z + 2], 40, 16, 46), e: io},
    {f: T.comenta + 6, pose: P([R1.x - 3.5, 3, R1.z + 2], 54, 10, 54), e: io},
    {f: FIN_VOZ + COLA, pose: P([R1.x - 3, 3, R1.z + 2], 64, 6, 57), e: io},
  ];
  const camara = crearCamara(CLAVES);
  const Proyectado: React.FC<{punto: V3; dx?: number; dy?: number; children: React.ReactNode}> = (p) => <EnLaCiudad proy={camara.proyectar} {...p} />;
  const ventana = (fr: number, a: number, b: number, entra = 8, sal = 8) => tramo(fr, a - entra, a) * (1 - tramo(fr, b, b + sal));

  // ---------- Cómo está la escena ----------
  const [colaUno, colaDos] = R.cola ?? [8, 11];
  const estado = (fr: number): EstadoEscena => {
    const enFoco = tramo(fr, T.n1 - 2, T.n1 + 6) * (1 - tramo(fr, T.comenta - 2, T.comenta + 14));
    const r1Gris = Math.max(0.8 * ventana(fr, T.n2, T.n3 - 2), 0.8 * ventana(fr, T.n6, T.n7 + 4));
    const r2Gris = Math.max(0.8 * ventana(fr, T.n1, T.n2 - 2), 0.75 * ventana(fr, T.n8, T.comenta, 8, 14));
    const corte = tramo(fr, T.n8 - 14, T.n8 + 6) * (1 - tramo(fr, T.n12 - 4, T.n12 + 14));
    return {
      gris: {ciudad: 0.85 * enFoco, r1: r1Gris, r2: r2Gris},
      monteluna: {
        luz: 0.1 + 0.9 * tramo(fr, T.n8 - 6, T.n8 + 4),
        corte: Easing.inOut(Easing.quad)(corte),
        cono: sp(fr, 6, 10, 160) * (1 - tramo(fr, T.n1 - 4, T.n1 + 4)),
        cola: T.comenta - 4,
        colaCuantos: colaUno,
        adentro: {llena: false, placas: 0, mostrador: 0, brillo: ventana(fr, T.bueno - 6, T.n9), cliente: 0},
      },
      brisamar: {
        luz: 0.1 + 0.9 * tramo(fr, T.n2, T.n2 + 8),
        corte: 0,
        cono: sp(fr, 10, 10, 160) * (1 - tramo(fr, T.n1 - 4, T.n1 + 4)),
        cola: T.n2 + 4,
        colaCuantos: colaDos,
        adentro: {llena: true, placas: 0, mostrador: 0, brillo: 0, cliente: 0},
      },
      turista: null,
    };
  };

  // ---------- Lo 2D ----------
  const Aparece: React.FC<{desde: number; hasta: number; x: number; top: number; escala?: number; children: React.ReactNode; sacude?: number; op?: number}> = ({desde, hasta, x, top, escala = 1, children, sacude = -999, op = 1}) => {
    const frame = useCurrentFrame();
    if (frame < desde - 1 || frame > hasta + 7) return null;
    const e = sp(frame, desde, 13, 190) * (1 - tramo(frame, hasta, hasta + 7));
    const golpe = frame >= sacude && frame < sacude + 14 ? Math.sin((frame - sacude) * 2.2) * 16 * (1 - (frame - sacude) / 14) : 0;
    return (
      <div style={{position: 'absolute', left: x, top, transform: `translate(-50%, 0) translateX(${golpe}px) translateY(${(1 - e) * -40}px) scale(${escala * (0.7 + 0.3 * e)})`, transformOrigin: '50% 0%', opacity: Math.min(1, e * 1.5) * op}}>
        {children}
      </div>
    );
  };
  // el visto grande sobre la segunda
  const Visto: React.FC<{desde: number; hasta: number; x: number; y: number}> = ({desde, hasta, x, y}) => {
    const frame = useCurrentFrame();
    if (frame < desde - 1 || frame > hasta + 7) return null;
    const e = sp(frame, desde, 9, 230) * (1 - tramo(frame, hasta, hasta + 7));
    return <div style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: '50%', background: '#1E8E3E', color: '#FFFFFF', fontSize: 76, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${e})`, boxShadow: '0 14px 30px rgba(0,0,0,.25)'}}>✓</div>;
  };

  // las tres reseñas de la familia (el chiste: nunca se sugiere hacerlo)
  const FAMILIA: [number, string, string][] = [
    [T.mama, 'Mamá', extra.mama],
    [T.amigos, 'Mejor amigo', '“Genio total, crack.”'],
    [T.dueno, 'El dueño', '“Excelente lugar.”'],
  ];
  // las 600: una lluvia de reseñas de gente distinta
  const LLUVIA: [string, number, number][] = [
    ['Caro M.', -2.4, 1.8], ['Tomi R.', 2.1, 2.4], ['Luli G.', -0.6, 3.0], ['Nico P.', 3.2, 1.2], ['Sofi L.', -3.4, 3.2], ['Juan B.', 0.9, 1.4],
    ['Meli V.', -1.6, 4.0], ['Fede A.', 2.6, 3.6], ['Pau S.', -0.2, 4.6], ['Agus T.', 1.6, 4.8],
  ];
  // "que muchos lo digan": las opiniones del rubro, una debajo de la otra
  const MUCHOS: [string, string][] = [...R.opiniones, ['Ana S.', '“¡Lo recomiendo!”']];
  const RESENAS_FIN = R.resenas;
  const TOMA = T.n11 - 4;
  const TOMA_FIN = T.abre - 4;
  const TomaReal: React.FC = () => {
    const frame = useCurrentFrame();
    const entra = tramo(frame, T.n11 + 2, T.n11 + 8);
    const op = entra * (1 - tramo(frame, TOMA_FIN - 10, TOMA_FIN));
    if (op <= 0) return null;
    return (
      <AbsoluteFill style={{opacity: op, transform: `scale(${1.06 - 0.06 * Easing.out(Easing.cubic)(entra)})`}}>
        <Sequence from={TOMA} layout="none">
          <OffthreadVideo src={staticFile('crudos/47-nfc.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </Sequence>
      </AbsoluteFill>
    );
  };

  const CLAVES_TEXTO: string[][] = [['entrarías'], ['5', '8'], ['4,6', '600'], ['segunda'], ['cualquiera'], ['mamá', 'amigos', 'dueño'], ['600', 'inventás'], ['Google', 'arriba'], ['bueno'], ['muchos'], ['esta'], ['celular'], ['reseña']];
  const GRUPOS: Grupo[] = CLAVES_TEXTO.map((clave, k): Grupo => (k === CLAVES_TEXTO.length - 1 ? {nota: k, clave, hasta: T.comenta - 3} : {nota: k, clave}));
  const TICS = [6, 14, 22].map((d) => T.google + d);

  const Sonidos: React.FC = () => {
    const lista: [number, string, number][] = [
      [0, 'woosh-grave', 0.3], [T.entrarias, 'pop', 0.3], [T.n1 - 2, 'whip', 0.32], [T.cinco, 'ding', 0.25], [T.ocho, 'tun', 0.45],
      [T.n2 - 2, 'whip', 0.32], [T.seiscientas, 'cha-ching', 0.4], [T.n3 - 2, 'whoosh', 0.3], [T.segunda, 'ding', 0.35],
      [T.n4 - 2, 'whip', 0.3], [T.cualquiera, 'vine-boom', 0.35], ...FAMILIA.map(([en]): [number, string, number] => [en, 'pop', 0.3]), [T.dueno + 6, 'bruh', 0.35],
      [T.n6 - 2, 'whip', 0.3], ...LLUVIA.map((_, k): [number, string, number] => [T.n6 + 4 + k * 3, 'pop', 0.1]),
      [T.n7 - 4, 'whoosh', 0.28], ...TICS.map((en): [number, string, number] => [en, 'mouse-click', 0.3]), [T.arriba, 'tun', 0.4],
      [T.n8 - 4, 'woosh-grave', 0.3], [T.bueno, 'ding', 0.25], [T.n9 - 2, 'whoosh', 0.25], ...MUCHOS.map((_, k): [number, string, number] => [T.muchos + k * 4, 'pop', 0.14]),
      [T.esta - 4, 'fahhh', 0.45], [T.n11 + 2, 'chasquido', 0.3], [T.abre, 'whip', 0.25],
      [T.comenta, 'ding', 0.32], ...RESENAS_FIN.map((_, k): [number, string, number] => [T.comenta - 2 + k * 5, 'pop', 0.12]),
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

  const Celu: React.FC<{children: React.ReactNode}> = ({children}) => <AbsoluteFill style={{transform: 'scale(0.86)', transformOrigin: '540px 1745px'}}>{children}</AbsoluteFill>;

  const Video: React.FC = () => {
    const frame = useCurrentFrame();
    const tel = Math.max(tramo(frame, T.n7 - 4, T.n7 + 6) * (1 - tramo(frame, T.n8 - 6, T.n8 + 4)), tramo(frame, T.esta - 8, T.esta) * (1 - tramo(frame, T.n11 + 2, T.n11 + 8)), tramo(frame, T.abre - 6, T.abre) * (1 - tramo(frame, T.comenta - 4, T.comenta + 5)));
    const nuevas = RESENAS_FIN.filter((_, k) => frame >= T.comenta - 2 + k * 5).length;
    return (
      <AbsoluteFill style={{background: '#ECEBE6'}}>
        <AbsoluteFill style={{filter: tel > 0 ? `blur(${tel * 14}px)` : undefined}}>
          <Escena3D pose={camara.pose} estado={estado} />
        </AbsoluteFill>
        <AbsoluteFill style={{background: `rgba(244,243,239,${tel * 0.42})`}} />

        {/* "¿a cuál entrarías?": las dos, con su número */}
        <Proyectado punto={[R1.x, CORDON + 9.4, R1.z - 3]}>
          <Chip desde={T.entrarias - 2} hasta={T.n1 - 2} tam={56}>1</Chip>
        </Proyectado>
        <Proyectado punto={[R2.x, CORDON + 9.4, R2.z - 3]}>
          <Chip desde={T.entrarias + 2} hasta={T.n1 - 2} tam={56}>2</Chip>
        </Proyectado>

        {/* "la mamá, los amigos, el dueño" */}
        {FAMILIA.map(([en, autor, texto], k) => (
          <div key={autor} style={{position: 'absolute', left: 0, right: 0, top: 1130 + k * 150, display: 'flex', justifyContent: 'center'}}>
            <Globo desde={en} hasta={T.n6 - 4} cola={0} tam={34} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas tam={28} /><span style={{fontSize: 26, color: '#5F6368', fontWeight: 700}}>{autor}</span></span>}>
              {texto}
            </Globo>
          </div>
        ))}
        {/* "600 reseñas no las inventás": una lluvia de reseñas de gente distinta */}
        {LLUVIA.map(([autor, dx, dy], k) => (
          <Proyectado key={autor} punto={[R2.x + dx, CORDON + dy, RESTO.frente + 1.2]}>
            <Globo desde={T.n6 + 4 + k * 3} hasta={T.n7 - 4} cola={24} tam={24} arriba={<Estrellas tam={22} llenas={k % 4 === 3 ? 4 : 5} />}>
              {autor}
            </Globo>
          </Proyectado>
        ))}
        {/* "no alcanza con ser bueno" */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 1240, display: 'flex', justifyContent: 'center'}}>
          <Chip desde={T.bueno - 6} hasta={T.n9 - 4} color="#FFFFFF" fondo={VERDE} tam={42}>{R.bueno}</Chip>
        </div>
        {/* "necesitás que muchos lo digan": una debajo de la otra, corridas a un lado y al otro */}
        {MUCHOS.map(([autor, texto], k) => (
          <div key={autor} style={{position: 'absolute', left: 0, right: 0, top: 1060 + k * 128, display: 'flex', justifyContent: 'center', transform: `translateX(${k % 2 ? 70 : -70}px)`}}>
            <Globo desde={T.muchos + k * 4} hasta={T.n10 - 2} cola={0} tam={28} arriba={<span style={{display: 'flex', gap: 10, alignItems: 'center'}}><Estrellas tam={24} /><span style={{fontSize: 22, color: '#5F6368', fontWeight: 700}}>{autor}</span></span>}>
              {texto}
            </Globo>
          </div>
        ))}
        {/* al final, las reseñas que le llegan a la primera */}
        {RESENAS_FIN.map(([texto, dx, dz], k) => (
          <Proyectado key={'f' + k} punto={[R1.x + dx * 0.75, CORDON + 1.5, RESTO.frente + dz]}>
            <Globo desde={T.comenta - 2 + k * 5} hasta={FIN_VOZ + COLA} arriba={<Estrellas tam={26} />} cola={30} tam={30}>
              {texto}
            </Globo>
          </Proyectado>
        ))}

        <AbsoluteFill style={{zIndex: 2}}>
          <Niebla alto={1.3} />
          {/* las dos fichas */}
          <Aparece desde={T.n1 + 2} hasta={T.n2 - 3} x={540} top={540} escala={1.12} sacude={T.ocho + 1}>
            <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={R.categoria} color={ROJO} enfasis={frame >= T.ocho ? sp(frame, T.ocho, 10, 200) : 0} ancho={470} />
          </Aparece>
          <Aparece desde={T.n2 + 2} hasta={T.n3 - 3} x={540} top={540} escala={1.12}>
            <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={R.categoria} color={VERDE} enfasis={frame >= T.seiscientas ? sp(frame, T.seiscientas, 10, 200) : 0} ancho={470} />
          </Aparece>
          {/* "yo, a la segunda" */}
          <Aparece desde={T.n3} hasta={T.n4 - 3} x={290} top={525} op={1 - 0.55 * tramo(frame, T.segunda - 2, T.segunda + 6)}>
            <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={R.categoria} color={ROJO} enfasis={0} ancho={430} />
          </Aparece>
          <Aparece desde={T.n3 + 3} hasta={T.n4 - 3} x={790} top={525} escala={1 + 0.08 * tramo(frame, T.segunda - 2, T.segunda + 6)}>
            <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={R.categoria} color={VERDE} enfasis={frame >= T.segunda ? 1 : 0} ancho={430} />
          </Aparece>
          <Visto desde={T.segunda} hasta={T.n4 - 3} x={985} y={540} />
          {/* "un 5 con 8 puede ser cualquiera" */}
          <Aparece desde={T.n4 + 2} hasta={T.n6 - 3} x={540} top={540} escala={1.12} sacude={T.cualquiera}>
            <FichaHelado numero={1} nombre={UNO.nombre} nota={UNO.nota} resenas={UNO.resenas} categoria={R.categoria} color={ROJO} enfasis={frame >= T.cualquiera ? 1 : 0} ancho={470} extra={<span style={{color: ROJO, fontWeight: 700}}> · ¿de quién?</span>} />
          </Aparece>
          {/* "600 reseñas no las inventás" */}
          <Aparece desde={T.n6 + 2} hasta={T.n7 - 3} x={540} top={540} escala={1.12}>
            <FichaHelado numero={2} nombre={DOS.nombre} nota={DOS.nota} resenas={DOS.resenas} categoria={R.categoria} color={VERDE} enfasis={1} ancho={470} />
          </Aparece>
          {/* "y Google también la pone más arriba" */}
          <RankingGoogle desde={T.n7} hasta={T.n8 - 4} tics={TICS} abajo={T.arriba} top={520} r={RANKING} />
          {/* "la forma más fácil es esta" */}
          <PlacaGrande desde={T.esta - 4} hasta={T.n11 + 4} top={700} lado={560} />
          <TomaReal />
          <Celu>
            <Telefono desde={T.abre - 4} hasta={T.comenta - 4}>
              <PantallaResena estrellas={T.abre + 2} escribe={[T.abre + 10, T.abre + 30]} publica={T.abre + 33} listo={T.abre + 37} r={RESENA} />
            </Telefono>
          </Celu>

          <Titulares datos={{notas: N}} grupos={GRUPOS} f={f} top={300} />
          <Logo desde={T.comenta - 2} nfc={T.comenta + 6} top={300} escala={0.82} />
          <Comenta desde={T.comenta + 8} sigue={T.y13} top={570} pildora="Comentá NFC" bajada="y te paso los precios." />
          <Confeti desde={T.comenta + 9} y={620} />
          <Proyectado punto={[R1.x, CORDON + 2.5, -7.4]}>
            <div style={{opacity: nuevas ? 1 : 0}}>
              <Chip desde={T.comenta} hasta={FIN_VOZ + COLA} tam={34}>{UNO.nombre} ★ 5,0 · {8 + nuevas * 7}</Chip>
            </div>
          </Proyectado>

          <Destello en={T.ocho} color="#E5483B" fuerza={0.25} />
          <Destello en={T.seiscientas + 2} color="#4ADE80" fuerza={0.25} />
          <Destello en={T.esta - 4} color="#FFFFFF" fuerza={0.85} dura={12} />
        </AbsoluteFill>

        <Sequence from={INICIO} layout="none">
          <Audio src={staticFile(voz)} />
        </Sequence>
        <Sonidos />
      </AbsoluteFill>
    );
  };
  return {Video, duracion: (FIN_VOZ + COLA) / 30};
};
