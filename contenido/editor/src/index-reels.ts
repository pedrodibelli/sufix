// Entrada aparte con los anuncios en versión reel (4/11/2026). Uso:
// npx remotion render src/index-reels.ts r3-reel "../material/reels/R3 - Antes de revender NFC (reel).mp4" --gl=angle
import {registerRoot} from 'remotion';
import {RootReels} from './RootReels';

registerRoot(RootReels);
