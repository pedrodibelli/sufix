import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLOR, FUENTE} from './marca';
import {anchoLibre} from './zonas';
import type {Texto} from './tipos';

// Lo que va entre *asteriscos* sale en dorado.
export const conDorado = (texto: string) =>
  texto.split(/\*(.+?)\*/).map((parte, k) =>
    k % 2 ? (
      <span key={k} style={{color: COLOR.dorado}}>
        {parte}
      </span>
    ) : (
      parte
    ),
  );

const Uno: React.FC<{t: Texto}> = ({t}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.round((t.hasta - t.desde) * fps);
  const entra = spring({frame, fps, config: {damping: 13, stiffness: 200}});
  const sale = interpolate(frame, [dur - 6, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  if (t.estilo === 'serie') {
    return (
      <AbsoluteFill style={{alignItems: 'center'}}>
        <div
          style={{
            position: 'absolute',
            top: 190,
            fontFamily: FUENTE,
            fontWeight: 700,
            fontSize: 34,
            letterSpacing: '0.02em',
            color: COLOR.doradoClaro,
            background: 'rgba(14,14,12,0.82)',
            border: `2px solid ${COLOR.dorado}`,
            borderRadius: 999,
            padding: '12px 28px',
            opacity: Math.min(entra, sale),
            transform: `translateY(${(1 - entra) * -30}px)`,
          }}
        >
          {conDorado(t.texto)}
        </div>
      </AbsoluteFill>
    );
  }

  if (t.estilo === 'credito') {
    return (
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            top: 300,
            left: 70,
            fontFamily: FUENTE,
            fontWeight: 600,
            fontSize: 30,
            color: COLOR.texto,
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            opacity: sale,
          }}
        >
          {t.texto}
        </div>
      </AbsoluteFill>
    );
  }

  if (t.estilo === 'titulo' || t.estilo === 'cierre') {
    const aparece = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
    const arriba = t.y ?? 270;
    const libre = anchoLibre(arriba, arriba + 240); // más angosto si queda al lado de los botones de TikTok
    return (
      <AbsoluteFill style={{alignItems: 'center'}}>
        <div
          style={{
            position: 'absolute',
            top: arriba,
            maxWidth: libre < 900 ? libre : 920,
            textWrap: 'balance',
            textAlign: 'center',
            fontFamily: FUENTE,
            fontWeight: 800,
            fontSize: 60,
            lineHeight: 1.12,
            color: COLOR.texto,
            background: 'rgba(14,14,12,0.93)',
            border: '3px solid rgba(221,168,80,0.45)',
            borderRadius: 40,
            padding: '30px 50px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            opacity: Math.min(aparece, sale),
            transform: `translateY(${(1 - entra) * 30}px)`,
          }}
        >
          {conDorado(t.texto)}
          {t.estilo === 'cierre' ? (
            <div style={{marginTop: 20, fontSize: 28, fontWeight: 700, letterSpacing: '0.3em', color: COLOR.dorado}}>
              COLOZ NFC
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{alignItems: 'center'}}>
      <div
        style={{
          position: 'absolute',
          top: 400,
          maxWidth: 900,
          textAlign: 'center',
          fontFamily: FUENTE,
          fontWeight: 800,
          fontSize: 66,
          lineHeight: 1.1,
          color: COLOR.texto,
          background: 'rgba(14,14,12,0.92)',
          border: `3px solid ${COLOR.dorado}`,
          borderRadius: 30,
          padding: '28px 44px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          opacity: sale,
          transform: `scale(${0.6 + 0.4 * entra}) rotate(${(1 - entra) * -4 - 1.5}deg)`,
        }}
      >
        {conDorado(t.texto)}
      </div>
    </AbsoluteFill>
  );
};

export const Textos: React.FC<{textos: Texto[]}> = ({textos}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {textos.map((t, k) => (
        <Sequence key={k} from={Math.round(t.desde * fps)} durationInFrames={Math.round((t.hasta - t.desde) * fps)}>
          <Uno t={t} />
        </Sequence>
      ))}
    </>
  );
};
