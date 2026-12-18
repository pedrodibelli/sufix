// RM1 "Lo que me preguntan antes de comprar" (17/11/2026): el anuncio de REMARKETING de la guía. Le habla al que ya vio
// un anuncio y entró a /fabricar o empezó a pagar y no compró (público "Remarketing guía", 30 días, sin compradores).
// No explica de nuevo qué es la guía: contesta las tres dudas, cada una con una prueba real (Pedro, 17/11: "bien
// animado, bien persuasivo"). Para el comprador que mostró Meta (hombre de 35 a 54): "sin dejar tu trabajo".
// Rehecho el mismo día (Pedro: "podría estar mejor", eligió los tres cambios): sin "te entiendo", el precio y el regalo
// escritos desde el cuadro 0 (lo que tenía el G3, el que más vendió) y la prueba con el número de verdad.
//   las placas nítidas desde el cuadro 0 (3 clips) con "¿Viste mi video y no compraste la guía?" y "USD 27 · 10 tarjetas
//   de regalo" · "3 preguntas" · el globo con los 6 países y 21 que sube (las guías de las dos tiendas de Impultienda al
//   17/11: 19 afuera y 2 en Argentina) · activar y la ficha desde el celu, grabados · la cuenta (hasta USD 7 y la vendés
//   a 25, de /fabricar) · "mientras estudio" · el cierre de los GH (USD 27, 10 QR, +USD 200 y el botón).
// Sin mostrar cómo se fabrica. Sin música (la pone Pedro).
// Voz: MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs rm1 colo
//      node empalmar.mjs public/rm1/anuncio/colo public/rm1/colo:0-6 public/gh/fin-anuncio/colo:0-1
// Render: npx remotion render src/index-reels.ts rm1-anuncio "../Videos/Anuncios/Guía/RM1 · Lo que me preguntan antes de comprar.mp4" --gl=angle
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {FUENTE, cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, Corte, letra, Sonidos, sp, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Globo, Titulo} from '../ganuncios/escenas';
import {Pizarra} from '../ganuncios/nuevas';
import {CierreGuia} from '../gh/escenas';
import {Estampa, Grabacion, Insignia, ORO} from '../gl/escenas';
import datos from '../../../public/rm1/anuncio/colo/datos.json';

const V = armarVoz(datos as Datos, 6);
const N = (n: number) => V.nota(n) - 2; // cada escena entra 2 cuadros antes de su frase
const T = {
  video: V.dice(0, 'video') - 2,
  compraste: V.dice(0, 'compraste') - 2,
  preguntas: V.dice(1, 'preguntas') - 2,
  compraron: V.dice(2, 'compraron'),
  veintiuno: V.dice(2, '21'),
  seis: V.dice(2, '6'),
  no: V.dice(3, 'No') - 2,
  todo: V.dice(3, 'todo') - 2,
  cada: V.dice(4, 'Cada') - 2,
  siete: V.dice(4, '7'),
  veinticinco: V.dice(4, '25'),
  dejar: V.dice(5, 'dejar') - 2,
  yoEstudio: V.dice(5, 'Yo') - 2,
};
// donde ya la compraron (Impultienda al 17/11/2026); Argentina va dorada (el Globo la pinta así)
const PAISES_COMPRA = ['us', 'mx', 'co', 'pe', 'clNorte', 'ar'] as const;
const CLAVES = ['video', 'guía', 'país', 'países', '21', 'tecnología', 'celular', '7', '25', 'trabajo', 'estudio', '27', 'QR', 'regalo', '200', 'botón'];
// el gancho va como título (sin subtítulos encima de las placas)
const PALABRAS = V.subtitulos([0]);
const SONIDOS: [number, string, number][] = [
  [T.video, 'whip', 0.12],
  [T.compraste, 'whoosh', 0.12],
  [N(1), 'woosh-grave', 0.14],
  [V.dice(1, '3'), 'punch', 0.09],
  [T.preguntas, 'whip', 0.1],
  [N(2), 'woosh-grave', 0.14],
  ...PAISES_COMPRA.map((_, k): [number, string, number] => [T.compraron + k * 4, 'pop', 0.07]),
  [T.veintiuno + 14, 'punch', 0.09],
  [T.seis, 'pop', 0.09],
  [N(3), 'whip', 0.12],
  [T.no, 'punch', 0.08],
  [T.todo, 'zoom', 0.1],
  [N(4), 'woosh-grave', 0.14],
  [T.siete, 'pop', 0.1],
  [T.veinticinco, 'cha-ching', 0.12],
  [N(5), 'whip', 0.12],
  [T.dejar, 'whoosh', 0.1],
  [T.yoEstudio, 'whoosh', 0.12],
  [N(6), 'woosh-grave', 0.14],
];

// el precio y el regalo, ya escritos en el cuadro 0 (es la portada), debajo de la pregunta
const PrecioPortada: React.FC<{hasta: number}> = ({hasta}) => {
  const f = useCurrentFrame();
  if (f >= hasta) return null;
  const sale = interpolate(f, [hasta - 5, hasta], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', top: 668, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: sale}}>
      <span style={{fontFamily: FUENTE, fontWeight: 900, fontSize: 52, letterSpacing: 1, textTransform: 'uppercase', color: '#0E0E0C', background: ORO, padding: '12px 36px 14px', borderRadius: 40, boxShadow: '0 0 0 6px #0E0E0C, 0 18px 44px rgba(0,0,0,.6)', whiteSpace: 'nowrap'}}>
        USD 27 · 10 tarjetas de regalo
      </span>
    </div>
  );
};

// "21 personas" que sube de 0 a 21 cuando lo dice, y "en 6 países" cuando dice el 6
const Cuenta21: React.FC<{en: number; seis: number; hasta: number}> = ({en, seis, hasta}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < en - 2 || f >= hasta) return null;
  const e = sp(f, en - 2, fps, 12, 200);
  const n = Math.round(interpolate(f, [en, en + 14], [2, 21], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}));
  const golpe = f >= en + 14 ? sp(f, en + 14, fps, 8, 260) : 0;
  const p = sp(f, seis - 2, fps, 11, 220);
  return (
    <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, e * 1.4), translate: `0px ${(1 - e) * 30}px`}}>
      <div style={{...letra(118, true, ORO), fontVariantNumeric: 'tabular-nums', scale: f >= en + 14 ? 0.94 + golpe * 0.06 : 1}}>
        {n} personas
      </div>
      <div style={{...letra(76), marginTop: 6, opacity: f < seis - 2 ? 0 : Math.min(1, p * 1.3), translate: `0px ${(1 - p) * 24}px`}}>en 6 países</div>
    </div>
  );
};

export const RM1Anuncio: React.FC = () => {
  cargarFuente();
  return (
    <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
      {/* el gancho: un clip por pedazo de frase, las placas a la vista desde el cuadro 0 */}
      <Toma src="crudos/45-mesa.mp4" desde={0} hasta={T.video} inicio={0} />
      <Toma src="crudos/42n-cuatro.mp4" desde={T.video} hasta={T.compraste} inicio={2.0} />
      <Toma src="crudos/45-paradas.mp4" desde={T.compraste} hasta={N(1)} inicio={0.3} />
      {/* "las 3 preguntas": el toque, que es lo que vende */}
      <Toma src="crudos/42n-toque.mp4" desde={N(1)} hasta={T.preguntas} inicio={0.2} />
      <Toma src="crudos/45-toque.mp4" desde={T.preguntas} hasta={N(2)} inicio={0.5} />
      {/* la cuenta, sobre las pilas de placas */}
      <Toma src="crudos/45-pila.mp4" desde={N(4)} hasta={T.cada} inicio={0.3} />
      <Toma src="crudos/45-disenos.mp4" desde={T.cada} hasta={T.siete - 2} inicio={0.5} />
      <Toma src="crudos/43n-pila.mp4" desde={T.siete - 2} hasta={N(5)} inicio={0.5} />
      {/* "sin dejar tu trabajo": pegando una en un mostrador, instaladas en un local y su escritorio de noche */}
      <Toma src="crudos/45-pega-mostrador.mp4" desde={N(5)} hasta={T.dejar} inicio={0.4} />
      <Toma src="crudos/45-cierre.mp4" desde={T.dejar} hasta={T.yoEstudio} inicio={0.3} />
      <Toma src="crudos/43n-escritorio.mp4" desde={T.yoEstudio} hasta={N(6)} inicio={0.3} />
      <Velo />

      <Titulo hasta={N(1)} renglones={[['¿Viste mi video', 84], ['y no compraste', 84], ['la guía?', 130, true, ORO]]} />
      <PrecioPortada hasta={N(1)} />
      <Estampa en={V.dice(1, '3') - 2} hasta={N(2)} texto="3 PREGUNTAS" tam={110} top={760} left={null} />

      {/* 1 · ¿funciona en mi país? El globo con los 6 países y las 21 personas que ya la compraron */}
      <Globo
        desde={N(2)}
        hasta={N(3)}
        focos={[
          {f: N(2), lat: 4, lon: -80, zoom: 1.2},
          {f: T.compraron, lat: 4, lon: -80, zoom: 1.2},
          {f: T.seis + 6, lat: 2, lon: -78, zoom: 0.86},
        ]}
        pines={PAISES_COMPRA.map((p, k) => [p, T.compraron + k * 4] as [typeof p, number])}
      >
        <Cuenta21 en={T.veintiuno} seis={T.seis} hasta={N(3)} />
      </Globo>
      <Insignia desde={N(2)} hasta={T.veintiuno - 2} texto="1 · ¿Funciona en mi país?" />

      {/* 2 · ¿tecnología? Activar y la ficha con los usos, desde el celu (grabados del sistema de hoy) */}
      <Grabacion desde={N(3)} hasta={T.todo} src="gl/grab/activar.mp4" inicio={0.7} tramos={[{hasta: T.todo, fin: 4.2}]} zooms={[{en: N(3) + 4, a: 1.15, x: 195, y: 520}]} entra="der" />
      <Grabacion desde={T.todo} hasta={N(4)} src="gl/grab/ficha.mp4" inicio={0.55} tramos={[{hasta: N(4), fin: 3.5}]} zooms={[{en: T.todo + 4, a: 1.15, x: 195, y: 420}]} entra="izq" />
      <Insignia desde={N(3)} hasta={N(4)} texto="2 · ¿Necesito saber de tecnología?" />
      <Estampa en={T.no} hasta={N(4)} texto="NO" tam={150} top={1220} left={null} />

      {/* 3 · ¿cuánto pongo? La cuenta, con los números de /fabricar */}
      <Pizarra
        desde={N(4)}
        hasta={N(5)}
        renglones={[
          {en: T.siete, izq: 'Hacerla', der: 'hasta USD 7'},
          {en: T.veinticinco, izq: 'Venderla', der: 'USD 25', verde: true, grande: true},
        ]}
      />
      <Insignia desde={N(4)} hasta={N(5)} texto="3 · ¿Cuánto pongo?" top={720} />

      <Insignia desde={N(5)} hasta={N(6)} texto="Sin dejar tu trabajo" />

      {/* el cierre de los GH: USD 27, los 10 QR, +USD 200 si los vende y el botón */}
      <CierreGuia
        desde={N(6)}
        precio={V.dice(6, '27')}
        regalo={V.dice(6, '10')}
        vendes={V.dice(7, 'vendés')}
        llega={V.dice(7, '200') + 6}
        toca={V.nota(8)}
      />

      <Corte en={T.video} />
      <Corte en={T.compraste} />
      <Corte en={N(1)} />
      <Corte en={T.preguntas} />
      <Corte en={N(2)} />
      <Corte en={N(3)} />
      <Corte en={T.todo} />
      <Corte en={N(4)} />
      <Corte en={T.cada} />
      <Corte en={T.siete - 2} />
      <Corte en={N(5)} />
      <Corte en={T.dejar} />
      <Corte en={T.yoEstudio} />
      <Corte en={N(6)} />

      <Subtitulos palabras={PALABRAS} doradas={CLAVES} y={1440} />
      <Voz src="rm1/anuncio/colo/voz.wav" inicio={V.inicio} />
      <Sonidos lista={SONIDOS} />
    </AbsoluteFill>
  );
};
export const DURACION_RM1_ANUNCIO = V.duracion / 30;
