// G2 "+700 personas me pidieron esto" (4/11/2026), anuncio de la guía para otros países: la tendencia. Voz de Juan Carlos
// (latina, Eleven v4) leída de corrido (MODELO=eleven_v4 node crudo-narrado.mjs g2 juancarlos).
//   los comentarios "QR" reales (grabación de Pedro del 3/11) · el toque real y los clientes · el globo: EE. UU.,
//   México, Perú, Chile, Colombia y España · el barrio, casi nadie la tiene · el escritorio · mandarlas no conviene ·
//   la guía · cierre
// Render: npx remotion render g2 ../material/guia/G2.mp4 --gl=angle
import React from 'react';
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from 'remotion';
import {cargarFuente} from '../../coloz/marca';
import {Subtitulos} from '../../coloz/Subtitulos';
import {SUBS_CELULAR} from '../r2/celular';
import {armarVoz, CELESTE, Corte, entre, s, Sonidos, sp, Toma, Velo, Voz, type Datos} from '../rev/comun';
import {Cierre10, Comentarios, Envio, EscenaCiudad, FotoPlena, Globo, PuntosNegocios, Texto} from '../ganuncios/escenas';
import {GuiaWeb} from '../ganuncios/guiaweb';
import datosJC from '../../../public/g2/juancarlos/datos.json';
import datosColo from '../../../public/g2/colo/datos.json';

// la voz de Juan Carlos (la de los anuncios del 4 al 7/11) o la clonada de Pedro (colo, desde el 7/11/2026)
const crear = (datos: Datos, voz: string) => {
  const V = armarVoz(datos, 6);

  const T = {
    comentarios: 0,
    nfc: V.nota(1),
    fotos: V.dice(1, 'y'),
    globo: V.nota(2) - 2,
    barrio: V.nota(3) - 2,
    mesa: V.nota(4),
    envio: V.dice(4, 'pero') - 2,
    guia: V.nota(5) - 2,
    cierre: V.nota(6) - 2,
  };
  const FOTOS = ['rev/clientes/la-casa-del-pueblo.webp', 'rev/clientes/american-cotton.webp', 'rev/clientes/rikos.webp', 'rev/clientes/farmacia-de-almeida.webp'];
  const corteFoto = (k: number) => Math.round(T.fotos + ((T.globo - T.fotos) * k) / FOTOS.length);
  // las cuatro hojas que se pasan, parejas entre que arranca la guía y el cierre
  // la guía web (6/11/2026, Pedro: "la guía ya no es un PDF"): las pantallas de verdad en celulares, una por pedazo de la frase
  const WEB = ['01-inicio', '05-pasos', 'p02', 'p04', 'p07', '02-pvc'].map((n) => `guia/web/${n}.jpg`);
  const CAMBIOS = [V.dice(5, 'guía'), V.dice(5, 'hagas') - 4, V.dice(5, 'hagas') + 8, V.dice(5, 'ciudad') - 6, V.dice(5, 'hago') - 8];

  // "+100 anuncios" arriba del globo, cuando lo dice
  const Cien: React.FC = () => {
    const f = useCurrentFrame();
    const {fps} = useVideoConfig();
    const en = V.dice(2, '100');
    if (f < en - 3) return null;
    const e = sp(f, en - 3, fps, 10, 200);
    const sale = entre(f, V.dice(2, 'México') - 4, V.dice(2, 'México') + 4);
    return (
      <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, e) * (1 - sale), scale: 0.7 + e * 0.3}}>
        <Texto tam={110} clave>+100 anuncios</Texto>
        <Texto tam={58}>en EE. UU.</Texto>
      </div>
    );
  };

  const CLAVES = ['700', 'tarjetas', 'NFC', 'Google', 'todos', 'lados', 'Estados', 'Unidos', '100', 'México', 'Perú', 'Chile', 'Colombia', 'España', 'nadie', 'primero', 'zona', 'Argentina', 'conviene', 'caro', 'guía', 'vos', 'ciudad'];
  const PALABRAS = V.subtitulos([6]);

  const SONIDOS: [number, string, number][] = [
    [T.nfc, 'whip', 0.14],
    [T.nfc + 30, 'tic', 0.12],
    ...FOTOS.map((_, k): [number, string, number] => [corteFoto(k), 'shutter-modern', 0.08]),
    [T.globo, 'woosh-grave', 0.15],
    [V.dice(2, 'Estados'), 'tic', 0.1],
    [V.dice(2, '100'), 'punch', 0.08],
    [V.dice(2, 'México'), 'tic', 0.1],
    [V.dice(2, 'Perú'), 'tic', 0.1],
    [V.dice(2, 'Chile'), 'tic', 0.1],
    [V.dice(2, 'Colombia'), 'tic', 0.1],
    [V.dice(2, 'España'), 'ding', 0.1],
    [T.barrio, 'whoosh', 0.14],
    [V.dice(3, 'primero'), 'ding', 0.08],
    [T.mesa, 'chasquido', 0.15],
    [T.envio, 'whip', 0.14],
    [V.dice(4, 'caro'), 'record-scratch', 0.08],
    [T.guia, 'whoosh', 0.15],
    ...CAMBIOS.map((c): [number, string, number] => [c, 'tic', 0.08]),
    [T.cierre, 'woosh-grave', 0.15],
    [V.dice(6, '10') + 16, 'cha-ching', 0.12],
  ];

  const Componente: React.FC = () => {
    cargarFuente();
    return (
      <AbsoluteFill style={{backgroundColor: '#0b0f1a'}}>
        <Comentarios desde={T.comentarios} hasta={T.nfc} />
        <Toma src="crudos/47-nfc.mp4" desde={T.nfc} hasta={T.fotos} inicio={1.0} />
        {FOTOS.map((src, k) => (
          <FotoPlena key={src} src={src} desde={corteFoto(k)} hasta={corteFoto(k + 1)} />
        ))}
        <Toma src="guia/img_4474.mp4" desde={T.mesa} hasta={T.envio + 2} inicio={0.8} />
        <Velo />

        <Globo
          desde={T.globo}
          hasta={T.barrio + 2}
          focos={[
            {f: T.globo, lat: 22, lon: -100},
            {f: V.dice(2, 'México'), lat: 14, lon: -90},
            {f: V.dice(2, 'Colombia'), lat: 4, lon: -80},
            {f: V.dice(2, 'España') + 6, lat: 20, lon: -52, zoom: 0.9},
            {f: T.barrio, lat: 20, lon: -50, zoom: 0.9},
          ]}
          pines={[['us', V.dice(2, 'Estados')], ['mx', V.dice(2, 'México')], ['pe', V.dice(2, 'Perú')], ['cl', V.dice(2, 'Chile')], ['co', V.dice(2, 'Colombia')], ['es', V.dice(2, 'España')]]}
        >
          <Cien />
        </Globo>
        <EscenaCiudad
          desde={T.barrio}
          hasta={T.mesa}
          claves={[
            {f: T.barrio, p: [30, 72, 62], t: [0, 0, 0], fov: 40},
            {f: T.mesa, p: [12, 60, 64], t: [0, 0, -2], fov: 40, e: Easing.out(Easing.quad)},
          ]}
        >
          <PuntosNegocios desde={V.dice(3, 'ciudad') - 4} tienen={V.dice(3, 'primero')} />
        </EscenaCiudad>
        <Globo
          desde={T.envio}
          hasta={T.guia + 2}
          focos={[
            {f: T.envio, lat: -6, lon: -72, zoom: 0.92},
            {f: T.guia, lat: 2, lon: -82, zoom: 0.92},
          ]}
          pines={[['ar', T.envio + 4], ['mx', V.dice(4, 'mandarlas') + 24]]}
          arco={{de: 'ar', a: 'mx', desde: V.dice(4, 'mandarlas'), hasta: V.dice(4, 'conviene') + 12}}
        >
          <Envio desde={V.dice(4, 'porque')} caro={V.dice(4, 'caro')} top={330} />
        </Globo>
        <GuiaWeb desde={T.guia} hasta={T.cierre + 6} pantallas={WEB} cambios={CAMBIOS} rotulo="Guía paso a paso" />
        <Cierre10 desde={T.cierre} regalo={V.dice(6, '10')} toca={V.dice(6, 'tocá')} />

        <Corte en={T.nfc} />
        <Corte en={T.globo} />
        <Corte en={T.barrio} />
        <Corte en={T.mesa} />
        <Corte en={T.envio} />
        <Corte en={T.guia} />

        <Subtitulos
          palabras={PALABRAS}
          doradas={CLAVES}
          color={CELESTE}
          y={1420}
          alturas={[
            {desde: s(T.comentarios), hasta: s(T.nfc), y: SUBS_CELULAR},
            {desde: s(T.guia), hasta: s(T.cierre), y: 1490},
            {desde: s(T.globo), hasta: s(T.barrio), y: 1600},
            {desde: s(T.envio), hasta: s(T.guia), y: 1600},
          ]}
        />
        <Voz src={voz} inicio={V.inicio} />
        <Sonidos lista={SONIDOS} />
      </AbsoluteFill>
    );
  };
  return {Componente, duracion: V.duracion / 30};
};
const jc = crear(datosJC as Datos, 'g2/juancarlos/voz.wav');
const colo = crear(datosColo as Datos, 'g2/colo/voz.wav');
export const G2 = jc.Componente;
export const DURACION_G2 = jc.duracion;
export const G2Colo = colo.Componente;
export const DURACION_G2_COLO = colo.duracion;
