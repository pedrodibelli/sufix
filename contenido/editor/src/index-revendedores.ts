// Entrada aparte con solo los anuncios de revendedores (4/11/2026): así se renderizan aunque otro video del Root esté a
// mitad de cambios. Uso: npx remotion render src/index-revendedores.ts r4 out/r4.mp4 --gl=angle
import {registerRoot} from 'remotion';
import {RootRevendedores} from './RootRevendedores';

registerRoot(RootRevendedores);
