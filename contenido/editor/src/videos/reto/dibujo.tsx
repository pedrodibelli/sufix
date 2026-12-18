// "El trato" (14/11/2026): los personajes. Dibujos planos con contorno negro grueso (como recortes de papel) parados
// adentro del 3D. Cada uno se pinta en un lienzo por cuadro, con su pose y su cara, y va en un plano que mira a la cámara.
// Unidades del dibujo: centímetros, con el origen en los pies y la y para arriba.
import React from 'react';
import * as THREE from 'three';

export type V3 = [number, number, number];
export type LookD = {
  piel: string;
  pelo: string;
  peinado: 'jopo' | 'corto' | 'entradas' | 'pelado' | 'raya' | 'largo';
  ropa: string;
  prenda: 'buzo' | 'camisa' | 'traje';
  pantalon: string;
  zapato: string;
  bigote?: boolean;
  anteojos?: boolean;
  corbata?: string;
  logo?: boolean;
  ancho?: number; // 1 = normal; el jefe, más ancho
};
export type Boca = 'sonrisa' | 'seria' | 'triste' | 'o' | 'habla' | 'grande' | 'mueca';
export type PoseD = {
  brazoI?: [number, number]; // el de la izquierda de la pantalla: [hombro, codo]; 0 = colgando, positivo = se abre hacia afuera
  brazoD?: [number, number];
  cruzados?: boolean;
  giro?: number; // -1..1: la cara mira a la izquierda o a la derecha de la pantalla
  sube?: number; // -1..1: la cara mira abajo o arriba
  inclina?: number; // la cabeza se ladea (radianes)
  cejas?: number; // -1 decidido o enojado · +1 preocupado
  boca?: Boca;
  abre?: number; // 0..1, para 'habla'
  ojos?: 'normal' | 'cerrados' | 'medio' | 'grandes';
  mira?: [number, number]; // las pupilas, -1..1
  sentado?: boolean;
  espalda?: boolean;
  paso?: number; // la fase de la caminata
  cuerpo?: number; // se inclina entero (radianes)
  salto?: number; // cm
  dedo?: 'I' | 'D'; // señala con el índice
  sudor?: boolean;
  estira?: number; // 0..1: aplasta y estira (rebote)
};
export type Region = 'cuerpo' | 'busto' | 'cara';
const REG: {[k in Region]: [number, number, number, number]} = {
  cuerpo: [-72, -8, 144, 216],
  busto: [-46, 76, 92, 138],
  cara: [-36, 98, 72, 108],
};
const NEGRO = '#0d0c0b';
const B = 1.7; // el grosor del contorno, en cm

const pintar = (c: CanvasRenderingContext2D, L: LookD, P: PoseD) => {
  const an = L.ancho ?? 1;
  c.lineJoin = 'round';
  c.lineCap = 'round';
  // una forma cerrada con su contorno
  const forma = (camino: () => void, color: string, borde = B) => {
    c.beginPath();
    camino();
    c.lineWidth = borde * 2;
    c.strokeStyle = NEGRO;
    c.stroke();
    c.beginPath();
    camino();
    c.fillStyle = color;
    c.fill();
  };
  // un tubo (brazo, pierna) por sus puntos
  const tubo = (pts: [number, number][], ancho: number, color: string) => {
    const camino = () => {
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      pts.slice(1).forEach(([x, y]) => c.lineTo(x, y));
    };
    camino();
    c.lineWidth = ancho + B * 2;
    c.strokeStyle = NEGRO;
    c.stroke();
    camino();
    c.lineWidth = ancho;
    c.strokeStyle = color;
    c.stroke();
  };
  const raya = (pts: [number, number][], ancho = 1.3, color = NEGRO) => {
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 3) c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
    else pts.slice(1).forEach(([x, y]) => c.lineTo(x, y));
    c.lineWidth = ancho;
    c.strokeStyle = color;
    c.stroke();
  };
  const elipse = (x: number, y: number, rx: number, ry: number) => c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);

  const camina = P.paso !== undefined;
  const sw = camina ? Math.sin(P.paso!) : 0;
  const bob = camina ? Math.abs(Math.cos(P.paso!)) * 1.6 : 0;
  const est = P.estira ?? 0;
  c.save();
  c.translate(0, (P.salto ?? 0) + bob);
  c.scale(1 - est * 0.08, 1 + est * 0.1);
  if (P.cuerpo) {
    c.translate(0, 60);
    c.rotate(P.cuerpo);
    c.translate(0, -60);
  }

  // ----- piernas -----
  if (!P.sentado) {
    const pie = (lado: number, sube: number) => {
      const x0 = lado * 9.5 * an;
      const x1 = lado * 11 * an;
      tubo([[x0, 60], [x1, 12 + sube]], 15.5 * an, L.pantalon);
      forma(() => elipse(x1 + lado * 2, 5.5 + sube, 11, 6), L.zapato);
      raya([[x1 + lado * 2 - 10, 3 + sube], [x1 + lado * 2 + 10, 3 + sube]], 1.6, '#ffffff');
    };
    pie(-1, Math.max(0, sw) * 7);
    pie(1, Math.max(0, -sw) * 7);
  }

  // ----- brazos: se calculan antes, se pintan después del torso -----
  const hombroY = 103;
  const brazo = (lado: number, a?: [number, number]) => {
    const [a0, a1] = a ?? [0.12 + (camina ? sw * lado * 0.3 : 0), 0.1];
    const hx = lado * 22 * an;
    const l1 = 21;
    const l2 = 21;
    const ex = hx + Math.sin(a0) * lado * l1;
    const ey = hombroY - Math.cos(a0) * l1;
    const mx = ex + Math.sin(a0 + a1) * lado * l2;
    const my = ey - Math.cos(a0 + a1) * l2;
    return {pts: [[hx, hombroY - 1], [ex, ey], [mx, my]] as [number, number][], mano: [mx, my] as [number, number], dir: [Math.sin(a0 + a1) * lado, -Math.cos(a0 + a1)] as [number, number]};
  };
  const bI = brazo(-1, P.cruzados ? [0.2, -1.78] : P.brazoI);
  const bD = brazo(1, P.cruzados ? [0.2, -1.78] : P.brazoD);
  const pintaBrazo = (b: ReturnType<typeof brazo>, dedo: boolean) => {
    tubo(b.pts, 11.5 * an, L.prenda === 'camisa' ? L.ropa : L.ropa);
    if (dedo) tubo([b.mano, [b.mano[0] + b.dir[0] * 13, b.mano[1] + b.dir[1] * 13]], 4.4, L.piel);
    forma(() => elipse(b.mano[0] + b.dir[0] * 2, b.mano[1] + b.dir[1] * 2, 7.2, 7.2), L.piel);
  };

  // ----- torso -----
  const torso = () => {
    c.moveTo(-23 * an, 102);
    c.quadraticCurveTo(-22 * an, 111, -13 * an, 111);
    c.lineTo(13 * an, 111);
    c.quadraticCurveTo(22 * an, 111, 23 * an, 102);
    c.lineTo(19.5 * an, 62);
    c.quadraticCurveTo(19.5 * an, 56, 14 * an, 56);
    c.lineTo(-14 * an, 56);
    c.quadraticCurveTo(-19.5 * an, 56, -19.5 * an, 62);
    c.closePath();
  };
  // de espaldas sentado, los brazos van por delante del cuerpo: se pintan primero
  if (P.espalda) {
    pintaBrazo(bI, false);
    pintaBrazo(bD, false);
  }
  forma(torso, L.ropa);
  if (!P.espalda) {
    if (L.prenda === 'buzo') {
      // bolsillo, cordones y el logo
      raya([[-11, 70], [0, 75], [11, 70]], 1.3);
      raya([[-11, 70], [-12, 60]], 1.3);
      raya([[11, 70], [12, 60]], 1.3);
      raya([[-4, 106], [-5, 94]], 1.5, '#fff8e8');
      raya([[4, 106], [5, 94]], 1.5, '#fff8e8');
      if (L.logo) {
        c.save();
        c.translate(0, 84);
        c.scale(1, -1);
        c.font = "900 11px 'Inter Tight', sans-serif";
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = NEGRO;
        c.fillText('CZ', 0, 0);
        c.restore();
      }
    }
    if (L.prenda === 'camisa') {
      raya([[0, 106], [0, 58]], 1.1);
      for (const y of [96, 84, 72]) {
        c.beginPath();
        elipse(0, y, 1.1, 1.1);
        c.fillStyle = NEGRO;
        c.fill();
      }
      forma(() => {
        c.moveTo(-9, 112);
        c.lineTo(-1, 104);
        c.lineTo(-11, 100);
        c.closePath();
      }, '#ffffff', 1);
      forma(() => {
        c.moveTo(9, 112);
        c.lineTo(1, 104);
        c.lineTo(11, 100);
        c.closePath();
      }, '#ffffff', 1);
    }
    if (L.prenda === 'traje') {
      // la camisa en V, la corbata y las solapas
      forma(() => {
        c.moveTo(-8, 111);
        c.lineTo(8, 111);
        c.lineTo(0, 84);
        c.closePath();
      }, '#f4f4f1', 1);
      forma(() => {
        c.moveTo(0, 109);
        c.lineTo(3.2, 104);
        c.lineTo(2.4, 88);
        c.lineTo(0, 83);
        c.lineTo(-2.4, 88);
        c.lineTo(-3.2, 104);
        c.closePath();
      }, L.corbata ?? '#B23A3A', 0.9);
      raya([[-8, 111], [-13, 96], [0, 84]], 1.3);
      raya([[8, 111], [13, 96], [0, 84]], 1.3);
      raya([[0, 84], [0, 58]], 1.2);
    }
  } else if (L.prenda === 'buzo') {
    // la capucha sobre la espalda
    forma(() => {
      c.moveTo(-15, 110);
      c.quadraticCurveTo(0, 82, 15, 110);
      c.closePath();
    }, L.ropa, 1.1);
  }
  if (!P.espalda) {
    pintaBrazo(bI, P.dedo === 'I');
    pintaBrazo(bD, P.dedo === 'D');
  }

  // ----- cabeza -----
  const hy = 136;
  c.save();
  c.translate(0, 112);
  c.rotate(P.inclina ?? 0);
  c.translate(0, -112);
  // el cuello y la capucha
  forma(() => c.rect(-6.5, 106, 13, 10), L.piel, 1.2);
  if (L.prenda === 'buzo' && !P.espalda) forma(() => elipse(0, 111, 21, 7.5), L.ropa, 1.2);
  const g = P.espalda ? 0 : (P.giro ?? 0);
  const su = P.espalda ? 0 : (P.sube ?? 0);
  // orejas
  forma(() => elipse(-24.5 - g * 2, hy - 2, 5, 6.5), L.piel, 1.3);
  forma(() => elipse(24.5 - g * 2, hy - 2, 5, 6.5), L.piel, 1.3);
  forma(() => elipse(0, hy, 24.5, 26), L.piel);
  if (P.espalda) {
    if (L.peinado === 'pelado') raya([[-10, hy - 16], [0, hy - 19], [10, hy - 16]], 1.3);
    else {
      forma(() => {
        c.moveTo(-25.8, hy - 7);
        c.quadraticCurveTo(-30, hy + 30, -6, hy + 31);
        c.quadraticCurveTo(10, hy + 37, 21, hy + 27);
        c.quadraticCurveTo(30, hy + 18, 25.8, hy - 7);
        c.quadraticCurveTo(14, hy - 19, 0, hy - 15);
        c.quadraticCurveTo(-14, hy - 19, -25.8, hy - 7);
        c.closePath();
      }, L.pelo, 1.4);
      raya([[4, hy + 30], [-6, hy + 18], [-2, hy + 6]], 1.2);
      raya([[-12, hy + 22], [-15, hy + 10], [-11, hy]], 1.2);
      raya([[13, hy + 20], [15, hy + 8], [11, hy - 2]], 1.2);
    }
  } else {
    const gx = g * 6.5;
    const gy = su * 4;
    // ---- el pelo ----
    if (L.peinado === 'jopo') {
      forma(() => {
        c.moveTo(-25.5, hy + 3);
        c.quadraticCurveTo(-30, hy + 28, -8, hy + 31);
        c.quadraticCurveTo(8, hy + 38, 20, hy + 27);
        c.quadraticCurveTo(29, hy + 19, 25.5, hy + 3);
        c.quadraticCurveTo(22, hy + 15, 12 + gx * 0.4, hy + 13);
        c.quadraticCurveTo(-2 + gx * 0.4, hy + 22, -14 + gx * 0.4, hy + 13);
        c.quadraticCurveTo(-22, hy + 12, -25.5, hy + 3);
        c.closePath();
      }, L.pelo, 1.4);
      raya([[2, hy + 30], [10, hy + 24], [13, hy + 15]], 1.1);
    } else if (L.peinado === 'corto' || L.peinado === 'raya' || L.peinado === 'largo') {
      forma(() => {
        const bajo = L.peinado === 'largo' ? -16 : 2;
        c.moveTo(-25.5, hy + bajo);
        c.quadraticCurveTo(-29, hy + 30, 0, hy + 31);
        c.quadraticCurveTo(29, hy + 30, 25.5, hy + bajo);
        c.quadraticCurveTo(24, hy + 12, 14 + gx * 0.4, hy + (L.peinado === 'raya' ? 17 : 14));
        c.quadraticCurveTo(0 + gx * 0.4, hy + (L.peinado === 'raya' ? 10 : 17), -15 + gx * 0.4, hy + 14);
        c.quadraticCurveTo(-23, hy + 12, -25.5, hy + bajo);
        c.closePath();
      }, L.pelo, 1.4);
    } else if (L.peinado === 'entradas') {
      forma(() => {
        c.moveTo(-25.5, hy + 0);
        c.quadraticCurveTo(-29, hy + 29, 0, hy + 29.5);
        c.quadraticCurveTo(29, hy + 29, 25.5, hy + 0);
        c.quadraticCurveTo(24, hy + 14, 17, hy + 19);
        c.quadraticCurveTo(8, hy + 24.5, 0, hy + 20.5);
        c.quadraticCurveTo(-8, hy + 24.5, -17, hy + 19);
        c.quadraticCurveTo(-24, hy + 14, -25.5, hy + 0);
        c.closePath();
      }, L.pelo, 1.4);
    }
    // ---- la cara ----
    const grande = P.ojos === 'grandes';
    const cej = P.cejas ?? 0;
    for (const lado of [-1, 1]) {
      const ex = lado * 9.2 + gx;
      const ey = hy + 1.5 + gy;
      const rx = grande ? 6.2 : 5.3;
      const ry = grande ? 7.6 : 6.4;
      if (P.ojos === 'cerrados') raya([[ex - 5, ey], [ex, ey - 3.4], [ex + 5, ey]], 1.6);
      else {
        forma(() => elipse(ex, ey, rx, ry), '#ffffff', 0.95);
        const [mx, my] = P.mira ?? [0, 0];
        c.beginPath();
        elipse(ex + mx * 2 + g * 1.2, ey + my * 2.4 + su * 1.2, grande ? 2.3 : 2.9, grande ? 2.5 : 3.2);
        c.fillStyle = NEGRO;
        c.fill();
        c.beginPath();
        elipse(ex + mx * 2 + g * 1.2 + 1, ey + my * 2.4 + su * 1.2 + 1.2, 0.95, 0.95);
        c.fillStyle = '#ffffff';
        c.fill();
        if (P.ojos === 'medio') {
          // el párpado a media asta
          c.save();
          c.beginPath();
          c.rect(ex - rx - 2, ey + 0.6, rx * 2 + 4, ry + 3);
          c.clip();
          forma(() => elipse(ex, ey, rx, ry), L.piel, 0.95);
          c.restore();
          raya([[ex - rx, ey + 0.6], [ex + rx, ey + 0.6]], 1.5);
        }
      }
      // la ceja: preocupado = la punta de adentro sube; decidido = baja
      const by = ey + ry + 4.2 + (grande ? 1.5 : 0);
      const t = cej * 3.2;
      raya([[ex + lado * 5.8, by - t * 0.5], [ex, by + 0.9 + t * 0.1], [ex - lado * 5.6, by + t]], 2.3);
    }
    if (L.anteojos) {
      for (const lado of [-1, 1]) {
        c.beginPath();
        c.roundRect(lado * 9.2 + gx - 7.6, hy + 1.5 + gy - 7.4, 15.2, 14.8, 4);
        c.lineWidth = 1.5;
        c.strokeStyle = NEGRO;
        c.stroke();
      }
      raya([[gx - 1.6, hy + 3 + gy], [gx + 1.6, hy + 3 + gy]], 1.5);
    }
    // nariz
    raya([[gx * 1.25 - 1, hy - 3 + gy], [gx * 1.25 + 2.6, hy - 6.4 + gy], [gx * 1.25 - 0.6, hy - 7 + gy]], 1.25);
    // boca
    const bx = gx * 0.9;
    const byy = hy - 13.5 + gy * 0.8;
    const boca = P.boca ?? 'seria';
    if (L.bigote) {
      forma(() => {
        c.moveTo(bx - 9.5, byy + 1.2);
        c.quadraticCurveTo(bx - 5, byy + 7, bx, byy + 4.6);
        c.quadraticCurveTo(bx + 5, byy + 7, bx + 9.5, byy + 1.2);
        c.quadraticCurveTo(bx + 4, byy + 3, bx, byy + 2);
        c.quadraticCurveTo(bx - 4, byy + 3, bx - 9.5, byy + 1.2);
        c.closePath();
      }, L.pelo, 0.9);
    }
    const bb = L.bigote ? byy - 2.6 : byy;
    if (boca === 'sonrisa') raya([[bx - 6.5, bb + 1.2], [bx, bb - 4.8], [bx + 6.5, bb + 1.2]], 1.7);
    else if (boca === 'seria') raya([[bx - 5, bb - 0.5], [bx + 5, bb - 0.5]], 1.7);
    else if (boca === 'triste') raya([[bx - 6, bb - 3], [bx, bb + 1.6], [bx + 6, bb - 3]], 1.7);
    else if (boca === 'mueca') raya([[bx - 6, bb - 1.6], [bx + 1, bb + 1.4], [bx + 6, bb - 2]], 1.7);
    else if (boca === 'o') forma(() => elipse(bx, bb - 1, 3, 3.6), '#5a1717', 0.9);
    else if (boca === 'habla') forma(() => elipse(bx, bb - 1, 5, 1.1 + (P.abre ?? 0.5) * 4.6), '#5a1717', 0.9);
    else if (boca === 'grande') {
      forma(() => {
        c.moveTo(bx - 9, bb + 2.4);
        c.lineTo(bx + 9, bb + 2.4);
        c.quadraticCurveTo(bx + 8, bb - 8.5, bx, bb - 8.5);
        c.quadraticCurveTo(bx - 8, bb - 8.5, bx - 9, bb + 2.4);
        c.closePath();
      }, '#5a1717', 0.95);
      c.beginPath();
      elipse(bx, bb - 6, 4.6, 2.4);
      c.fillStyle = '#E9736F';
      c.fill();
      c.beginPath();
      c.rect(bx - 7, bb + 0.2, 14, 2.1);
      c.fillStyle = '#ffffff';
      c.fill();
    }
    if (P.sudor) {
      forma(() => {
        c.moveTo(21, hy + 21);
        c.quadraticCurveTo(26.5, hy + 12, 21, hy + 10.5);
        c.quadraticCurveTo(15.5, hy + 12, 21, hy + 21);
        c.closePath();
      }, '#8FD3FF', 0.9);
    }
  }
  c.restore();
  c.restore();
};

// ---------- las texturas: una por pose, guardadas mientras se usan ----------
const CACHE = new Map<string, THREE.CanvasTexture>();
const MAXIMO = 90;
export const texturaDe = (L: LookD, P: PoseD, region: Region, alto = 1536) => {
  const k = JSON.stringify([L, P, region, alto]);
  const ya = CACHE.get(k);
  if (ya) {
    CACHE.delete(k);
    CACHE.set(k, ya);
    return ya;
  }
  const [x0, y0, w, h] = REG[region];
  const cv = document.createElement('canvas');
  cv.height = alto;
  cv.width = Math.round((alto * w) / h);
  const c = cv.getContext('2d')!;
  const e = alto / h;
  c.setTransform(e, 0, 0, -e, -x0 * e, (y0 + h) * e);
  pintar(c, L, P);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  CACHE.set(k, t);
  if (CACHE.size > MAXIMO) {
    const [viejo, tx] = CACHE.entries().next().value!;
    tx.dispose();
    CACHE.delete(viejo);
  }
  return t;
};

let TX_SOMBRA: THREE.CanvasTexture | null = null;
const sombraTx = () => {
  if (TX_SOMBRA) return TX_SOMBRA;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const c = cv.getContext('2d')!;
  const g = c.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,0.6)');
  g.addColorStop(0.6, 'rgba(0,0,0,0.22)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  TX_SOMBRA = new THREE.CanvasTexture(cv);
  return TX_SOMBRA;
};

// El recorte parado en la escena. pos = donde pisa; mira = dónde está la cámara (gira sobre su eje para verla de frente).
export const Recorte: React.FC<{look: LookD; pose?: PoseD; pos: V3; mira: V3; region?: Region; escala?: number; tinte?: string; sombra?: boolean; alto?: number; giro?: number; orden?: number}> = ({look, pose = {}, pos, mira, region = 'cuerpo', escala = 1, tinte = '#ffffff', sombra = true, alto, giro, orden = 0}) => {
  const [x0, y0, w, h] = REG[region];
  const tx = texturaDe(look, pose, region, alto ?? (region === 'cuerpo' ? 1280 : 1536));
  const k = escala / 100;
  const yaw = giro ?? Math.atan2(mira[0] - pos[0], mira[2] - pos[2]);
  const baja = pose.sentado ? -15 * k : 0;
  return (
    <group position={[pos[0], pos[1], pos[2]]}>
      {sombra && !pose.sentado ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} renderOrder={1}>
          <planeGeometry args={[0.95 * escala, 0.55 * escala]} />
          <meshBasicMaterial map={sombraTx()} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      ) : null}
      <group rotation={[0, yaw, 0]}>
        <mesh position={[(x0 + w / 2) * k, (y0 + h / 2) * k + baja, 0]} renderOrder={5 + orden}>
          <planeGeometry args={[w * k, h * k]} />
          <meshBasicMaterial map={tx} color={tinte} transparent alphaTest={0.03} depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
};

// ---------- el elenco ----------
// El buzo dorado de la marca para que se despegue de los fondos oscuros
export const PEDRO: LookD = {piel: '#F6CFA9', pelo: '#C5622A', peinado: 'jopo', ropa: '#E3A93F', prenda: 'buzo', pantalon: '#2C3142', zapato: '#F4F1EA', logo: true};
export const PEDRO_OFICINA: LookD = {...PEDRO, ropa: '#5B6272', prenda: 'traje', corbata: '#8A8F9C', logo: false};
export const PAPA: LookD = {piel: '#EFC29C', pelo: '#9C9C9C', peinado: 'entradas', ropa: '#8FB7E0', prenda: 'camisa', pantalon: '#4F5564', zapato: '#5A3B26', bigote: true, anteojos: true};
export const JEFE: LookD = {piel: '#E9B48F', pelo: '#3A2A20', peinado: 'pelado', ropa: '#27314A', prenda: 'traje', pantalon: '#27314A', zapato: '#1b1b1f', bigote: true, corbata: '#C0392B', ancho: 1.22};
export const AMIGOS: LookD[] = [
  {piel: '#F2C9A5', pelo: '#3A2A20', peinado: 'raya', ropa: '#5B6272', prenda: 'traje', pantalon: '#3D4352', zapato: '#1b1b1f', corbata: '#3E6FB5'},
  {piel: '#D9A77E', pelo: '#1E1A18', peinado: 'corto', ropa: '#666C7A', prenda: 'traje', pantalon: '#3D4352', zapato: '#1b1b1f', corbata: '#8E3B46'},
  {piel: '#F4D3B5', pelo: '#B98A4A', peinado: 'raya', ropa: '#555B6A', prenda: 'traje', pantalon: '#3D4352', zapato: '#1b1b1f', corbata: '#3F7D5B', anteojos: true},
  {piel: '#C99670', pelo: '#2A1D15', peinado: 'corto', ropa: '#606674', prenda: 'traje', pantalon: '#3D4352', zapato: '#1b1b1f', corbata: '#6B4FA0'},
];
