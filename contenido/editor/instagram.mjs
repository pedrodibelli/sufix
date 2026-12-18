// La versión de Instagram de un video (7/11/2026, Pedro: "la edición es una; solo cambiale algún detallito para que
// sean dos archivos y no sea el mismo archivo y el mismo video"). Toma el de TikTok y le da un 2 % más de zoom y un
// toque de brillo: a la vista es el mismo video, pero es otro archivo (TikTok e Instagram no detectan que es el mismo).
// Nunca otro ángulo ni otras tomas.
// Uso: node instagram.mjs "../Videos/Por subir/TikTok/Nombre.mp4"   → deja "../Videos/Por subir/Instagram/Nombre.mp4"
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const tiktok = process.argv[2];
if (!tiktok || !fs.existsSync(tiktok)) throw new Error('Uso: node instagram.mjs "../Videos/Por subir/TikTok/Nombre.mp4"');
const destino = path.join(path.dirname(path.dirname(path.resolve(tiktok))), 'Instagram', path.basename(tiktok));
fs.mkdirSync(path.dirname(destino), {recursive: true});
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tiktok, '-vf', 'scale=1102:1958:flags=lanczos,crop=1080:1920,eq=brightness=0.012:saturation=1.03',
  '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-brand', 'mp42', destino], {stdio: 'inherit'});
console.log('Instagram:', destino);
