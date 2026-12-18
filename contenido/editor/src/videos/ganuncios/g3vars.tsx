// G3b y G3c (4/11/2026): el mismo anuncio con dos ganchos distintos, para probarlos juntos en el conjunto (Pedro).
//   G3b: abre con "en mi primer mes vendiendo tarjetas NFC hice más de 700 dólares" y el precio va al final.
//   G3c: el ancla. Abre con "mi guía cuesta 1.000 dólares, mirá todo lo que incluye", cuenta el primer mes, y al final
//        "no, mentira, no vale 1.000 dólares, ni loco, vale 27".
// Lo del medio es igual: los negocios la quieren · el envío es carísimo · lo que trae la guía (las hojas censuradas,
// una por cosa que nombra) · en tu país todavía no explotó, salí a venderlas · el precio · una tarjeta la paga · cierre.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {armarVoz, CELESTE, Corte, entre, Foto, s, Sonidos, sp, Toma, Velo, Voz, VERDE, type Datos} from '../rev/comun';
import {Cierre10, Envio, EscenaCiudad, Globo, PinesCiudad, Precio, PuntosNegocios, Texto, Titulo, UnaPaga} from './escenas';
import {GuiaWeb} from './guiaweb';

// una foto que se acerca a lo que importa (foco: el punto que queda quieto mientras crece), para que parezca una toma
const FotoZoom: React.FC<{src: string; desde: number; hasta: number; foco: string}> = ({src, desde, hasta, foco}) => {
  const f = useCurrentFrame();
  if (f < desde || f >= hasta) return null;
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transformOrigin: foco, scale: interpolate(f, [desde, hasta], [1, 1.2], {easing: Easing.out(Easing.quad)})}} />
    </AbsoluteFill>
  );
};

// "en mi primer mes": la plata sube hasta llegar a 700 cuando la voz lo dice. En el G3b es el título (está desde el
// cuadro 0, la portada); en el G3c entra después del título de los USD 1.000 (desde)
const GanchoPlata: React.FC<{desde?: number; hasta: number; arranca: number; llega: number; abajo: string}> = ({desde = -30, hasta, arranca, llega, abajo}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < desde || f >= hasta) return null;
  const e = Math.min(1, sp(f, desde, fps, 13, 170));
  const sale = entre(f, hasta - 6, hasta);
  const n = Math.round(700 * entre(f, arranca, llega));
  const golpe = f >= llega ? 1 - sp(f, llega, fps, 8, 260) : 0;
  return (
    <div style={{position: 'absolute', top: 330, left: 70, right: 70, textAlign: 'center', opacity: e * (1 - sale), translate: `0px ${(1 - e) * 30 - sale * 30}px`}}>
      <Texto tam={62}>En mi primer mes</Texto>
      <Texto tam={160} clave color={VERDE} style={{fontVariantNumeric: 'tabular-nums', scale: 1 + golpe * 0.15}}>
        +USD {n}
      </Texto>
      <Texto tam={56}>{abajo}</Texto>
    </div>
  );
};

// reel (4/11/2026): termina en "Comentá GUÍA y te paso el link" (la voz de public/<id>/juancarlos-reel, hacer-reels.mjs)
// segundo: el segundo corte del gancho del G3b, [toma, inicio (s)] o [foto, foco del zoom]; la versión de Instagram lleva
// otro para que no sea el mismo video que el de TikTok (Pedro, 6/11/2026)
export const crearG3 = (datos: Datos, voz: string, variante: 'mes' | 'ancla', reel = false, segundo: [string, number | string] = ['rev/r1-caja.mp4', 0.5]) => {
  const V = armarVoz(datos, 6);
  const o = variante === 'ancla' ? 1 : 0;
  const N = {neg: 1 + o, lat: 2 + o, guia: 3 + o, nicho: 4 + o, precio: 5 + o, cierre: 6 + o};
  // El gancho (6/11/2026, Pedro: "el primer video se hace muy largo, las dos fotos que llegan son malísimas"; antes era
  // la toma del escritorio 5 s y fotos de clientes): cortes rápidos, uno por pedazo de la frase, y la plata sube a 700.
  // En el G3c, primero el título de los USD 1.000 y después lo del primer mes. [toma o foto (.jpg), hasta (frame),
  // inicio (s) o foco del zoom de la foto]
  const finGancho = variante === 'mes' ? V.nota(1) : V.nota(N.neg) - 2; // donde arranca "Los negocios las quieren"
  const primerMes = V.nota(1) - 2; // G3c: "En mi primer mes"
  const GANCHO: [string, number, number | string][] =
    variante === 'mes'
      ? [
          ['guia/img_4253.jpg', V.dice(0, 'vendiendo') - 2, 0], // la foto del escritorio lleno de placas, desde lejos (Pedro, 6/11)
          [segundo[0], V.dice(0, 'NFC') - 2, segundo[1]], // un pedido a la caja (o las placas en la mano, en Instagram)
          ['crudos/47-pega-mostrador.mp4', V.dice(0, 'más') - 2, 0], // pegada en el mostrador de un local
          ['crudos/10-plata.mp4', finGancho, 0.1], // la plata
        ]
      : [
          ['crudos/45-mesa.mp4', V.dice(0, 'vender') - 2, 0], // "Mi guía para fabricar": las filas de placas armadas
          [segundo[0], V.dice(0, 'cuesta') - 2, segundo[1]], // "y vender tarjetas NFC": un pedido a la caja (o las placas en la mano)
          ['crudos/43n-pila.mp4', V.dice(0, 'Mirá') - 2, 0], // "cuesta 1.000 dólares": la pila de placas
          ['crudos/42n-cuatro.mp4', primerMes, 0.3], // "Mirá todo lo que incluye": los cuatro diseños
          ['rev/r1-local.mp4', V.dice(1, 'estas') - 2, 1.0], // "En mi primer mes": un local con la placa
          ['crudos/47-pega-mostrador.mp4', V.dice(1, 'hice') - 2, 0], // "vendiendo estas tarjetas": pegada en un mostrador
          ['crudos/10-plata.mp4', finGancho, 0.1], // "hice más de 700 dólares": la plata
        ];
  const T = {
    mes: primerMes,
    neg: variante === 'mes' ? finGancho : V.nota(N.neg) - 2,
    nfc: variante === 'mes' ? V.dice(N.neg, 'porque') - 2 : V.nota(N.neg) - 2,
    qr: V.dice(N.neg, 'Google') - 2,
    lat: V.nota(N.lat) - 2,
    mesa: V.nota(N.guia) - 2,
    guia: V.dice(N.guia, 'guía') - 2,
    nicho: V.nota(N.nicho) - 2,
    precio: V.nota(N.precio) - 2,
    paga: V.dice(N.precio, 'Con') - 2,
    cierre: V.nota(N.cierre) - 2,
  };
  // el toque de 47-nfc (a los 2 s de la toma) cae en "dejan"
  const inicioNfc = Math.max(0, Math.min(2, 2.0 - (V.dice(N.neg, 'dejan') - T.nfc) / 30));
  // la guía web (6/11/2026, Pedro: "la guía ya no es un PDF" y nombrar tres cosas la achica): el inicio en "guía", las
  // tres opciones en "lo que hago yo" (la B dice "lo que hago yo"), pasos en "paso a paso" y "Tus pasos, de cero a tu
  // primera venta" cuando lo dice
  const WEB = ['01-inicio', '02-pvc', '03-stand', '04-laser', 'p02', 'p05', 'p07', '05-pasos'].map((n) => `guia/web/${n}.jpg`);
  const opciones = V.dice(N.guia, 'hago') - 6;
  const paso = V.dice(N.guia, 'paso') + 1;
  const cero = V.dice(N.guia, 'de') - 4;
  const CAMBIOS = [opciones, opciones + 10, opciones + 20, paso, paso + (cero - paso) / 3, paso + ((cero - paso) * 2) / 3, cero].map(Math.round);

  const CLAVES = ['700', 'dólares', 'negocios', 'clientes', 'Google', 'segundos', 'Latinoamérica', 'carísimo', 'guía', 'paso', 'cero', 'venta', 'tendencia', 'explotó', 'zona', 'explote', '27', '1.000', 'mentira', 'loco', 'país'];
  const ms = (f: number) => (f / 30) * 1000 - 20;
  // sin subtítulos en el título y en lo del primer mes (van escritos arriba), en "una tarjeta la paga" (va escrito en
  // grande) ni en el cierre
  const PALABRAS = V.subtitulos(variante === 'ancla' ? [0, 1, N.cierre] : [0, N.cierre]).filter((p) => !(p.startMs >= ms(V.dice(N.precio, 'Con')) && p.startMs < ms(V.nota(N.cierre))));

  const SONIDOS: [number, string, number][] = [
    ...GANCHO.slice(0, -1)
      .filter(([, hasta]) => variante === 'mes' || hasta !== T.mes)
      .map(([, hasta]): [number, string, number] => [hasta, 'shutter-modern', 0.08]),
    ...(variante === 'ancla'
      ? ([
          [T.mes, 'whoosh', 0.15],
          [V.dice(1, '700'), 'cha-ching', 0.1],
        ] as [number, string, number][])
      : ([
          [V.dice(0, '700'), 'cha-ching', 0.1],
          [T.neg, 'whoosh', 0.15],
        ] as [number, string, number][])),
    [T.nfc, 'chasquido', 0.15],
    [V.dice(N.neg, 'dejan'), 'tic', 0.12],
    [T.qr, 'whoosh', 0.1],
    [T.lat, 'woosh-grave', 0.15],
    [V.dice(N.lat, 'Latinoamérica'), 'tic', 0.1],
    [V.dice(N.lat, 'carísimo'), 'record-scratch', 0.08],
    [T.mesa, 'whip', 0.14],
    [T.guia, 'whoosh', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.nicho, 'woosh-grave', 0.14],
    [V.dice(N.nicho, 'Salí'), 'tic', 0.1],
    [T.precio, 'whip', 0.14],
    ...(variante === 'ancla' ? ([[V.dice(N.precio, 'mentira'), 'record-scratch', 0.1]] as [number, string, number][]) : []),
    [V.dice(N.precio, '27'), 'cha-ching', 0.12],
    [T.paga, 'whoosh', 0.12],
    [V.dice(N.precio, 'ya'), 'ding', 0.12],
    [T.cierre, 'woosh-grave', 0.15],
    ...(reel ? ([[V.dice(N.cierre, 'guía') - 3, 'tic', 0.12]] as [number, string, number][]) : []),
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        {GANCHO.map(([src, hasta, inicio], k) => {
          const desde = k ? GANCHO[k - 1][1] : 0;
          if (typeof inicio === 'string') return <FotoZoom key={src} src={src} desde={desde} hasta={hasta} foco={inicio} />;
          return src.endsWith('.jpg') ? <Foto key={src} src={src} desde={desde} hasta={hasta} /> : <Toma key={src} src={src} desde={desde} hasta={hasta} inicio={inicio} />;
        })}
        {/* "Los negocios las quieren": un local de verdad con la placa al lado del posnet */}
        {variante === 'mes' && <Toma src="rev/r1-local.mp4" desde={T.neg} hasta={T.nfc} inicio={1.2} />}
        <Toma src="crudos/47-nfc.mp4" desde={T.nfc} hasta={T.qr} inicio={inicioNfc} />
        <Toma src="crudos/47-qr.mp4" desde={T.qr} hasta={T.lat} inicio={0.3} />
        <Toma src="guia/img_4474.mp4" desde={T.mesa} hasta={T.guia + 2} inicio={0.8} />
        <Velo />
        {variante === 'mes' ? (
          <GanchoPlata hasta={finGancho - 4} arranca={V.inicio} llega={V.dice(0, '700')} abajo="vendiendo tarjetas NFC" />
        ) : (
          <>
            <Titulo hasta={V.nota(1) - 4} renglones={[['Mi guía cuesta', 62], ['USD 1.000', 160, true], ['mirá lo que incluye', 56]]} />
            <GanchoPlata desde={T.mes} hasta={finGancho - 4} arranca={T.mes} llega={V.dice(1, '700')} abajo="vendiendo estas tarjetas" />
          </>
        )}

        <Globo
          desde={T.lat}
          hasta={T.mesa + 2}
          focos={[
            {f: T.lat, lat: -4, lon: -80, zoom: 0.95},
            {f: T.mesa, lat: 2, lon: -76, zoom: 0.95},
          ]}
          pines={[
            ['mx', V.dice(N.lat, 'Latinoamérica')], ['co', V.dice(N.lat, 'Latinoamérica') + 3], ['pe', V.dice(N.lat, 'Latinoamérica') + 6], ['cl', V.dice(N.lat, 'Latinoamérica') + 9],
            ['ar', V.dice(N.lat, 'Argentina') - 4],
          ]}
          arco={{de: 'ar', a: 'mx', desde: V.dice(N.lat, 'mande'), hasta: V.dice(N.lat, 'envío') + 6}}
        >
          <Envio desde={V.dice(N.lat, 'pero')} caro={V.dice(N.lat, 'carísimo')} top={330} />
        </Globo>
        <GuiaWeb desde={T.guia} hasta={T.nicho + 2} pantallas={WEB} cambios={CAMBIOS} />
        <EscenaCiudad
          desde={T.nicho}
          hasta={T.precio + 2}
          claves={[
            {f: T.nicho, p: [-28, 72, 64], t: [0, 0, 0], fov: 40},
            {f: V.dice(N.nicho, 'Salí'), p: [-12, 62, 62], t: [0, 0, -2], fov: 40, e: Easing.inOut(Easing.cubic)},
            {f: T.precio, p: [2, 70, 60], t: [0, 0, 0], fov: 40},
          ]}
        >
          <PuntosNegocios desde={V.dice(N.nicho, 'nicho') - 4} tienen={99999} />
          <PinesCiudad desde={V.dice(N.nicho, 'Salí')} hasta={V.dice(N.nicho, 'explote')} />
        </EscenaCiudad>
        <Precio
          desde={T.precio}
          hasta={T.paga + 2}
          precio={V.dice(N.precio, '27')}
          ancla={variante === 'ancla' ? {texto: 'USD 1.000', tacha: V.dice(N.precio, 'mentira')} : undefined}
        />
        <UnaPaga desde={T.paga} hasta={T.cierre + 2} tarjeta={T.paga + 2} guia={V.dice(N.precio, 'vendas')} pagada={V.dice(N.precio, 'ya')} />
        <Cierre10 desde={T.cierre} regalo={V.dice(N.cierre, '10')} toca={V.dice(N.cierre, reel ? 'comentá' : 'tocá')} comenta={reel ? {clave: V.dice(N.cierre, 'guía'), sigue: V.dice(N.cierre, 'paso')} : undefined} />

        {[variante === 'ancla' ? T.mes : T.neg, T.nfc, T.lat, T.mesa, T.guia, T.nicho, T.precio, T.paga].map((c) => (
          <Corte key={c} en={c} />
        ))}

        {/* en la guía web, abajo del celular */}
        <Subtitulos palabras={PALABRAS} doradas={CLAVES} color={CELESTE} y={1420} alturas={[{desde: s(T.guia), hasta: s(T.nicho), y: 1490}]} />
        <Voz src={voz} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};
