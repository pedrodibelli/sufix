// Entrada aparte de la serie "Si abriera un…" (12/11/2026). Uso:
// npx remotion render src/index-sa.ts sa1-reel "../Videos/Por subir/Instagram/Si abriera un restaurante (reel).mp4" --gl=angle
import {registerRoot} from 'remotion';
import {RootSA} from './videos/sa1/Root';

registerRoot(RootSA);
