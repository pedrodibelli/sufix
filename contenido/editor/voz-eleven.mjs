// Voz con ElevenLabs (3/11/2026, plan Starter de Pedro: tiene licencia comercial, sirve para anuncios).
// La clave se lee de contenido/editor/.env (renglón ELEVENLABS_API_KEY=...) y nunca se muestra.
// Uso:
//   node voz-eleven.mjs agregar                      agrega a la cuenta las voces de VOCES (de la biblioteca)
//   node voz-eleven.mjs decir <voz> <salida.mp3> "texto"   genera una frase con la voz (mario | antonio)
//   node voz-eleven.mjs creditos                     cuántos créditos quedan
// Los números se escriben con letras en el texto ("veintinueve mil pesos"): con cifras la voz a veces los lee mal.
import fs from 'node:fs';

const VOCES = {
  mario: {id: 'tomkxGQGz4b1kE0EM722', duenio: '027c973dc3f5795166a060701677e1a8542f48d44104dc42fc0325deae59bf17', nombre: 'Mario - Animated and chatty'},
  antonio: {id: 'htFfPSZGJwjBv1CL0aMD', duenio: 'b8cf26021a2ac6dc9844a696dd285d45cf08a600b354a29300f25de0ee898f4d', nombre: 'Antonio - Confident, Gentle and Clear'},
  // la voz de Pedro clonada por él (3/11/2026): más estable y más parecida, sin "estilo", para que narre tranquila
  colo: {id: 'UUVhmHVx5UBJiAjFU2ds', nombre: 'Colo', ajustes: {stability: 0.6, similarity_boost: 0.9, style: 0.05, use_speaker_boost: true}},
  // voces activas para anuncios (4/11/2026, Pedro: "Antonio es muy lenta, de suspenso; para estos, una voz más activa")
  tomas: {id: 'QK4xDwo9ESPHA4JNUpX3', duenio: 'c6f68092886bf0a8789a060049e645ea8b1fedd862cc9bc81a674a717a91eb92', nombre: 'Tomas - Argentina & Uruguaya', ajustes: {stability: 0.35, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.1}},
  agustin: {id: 'KqSsYz0buWgkvSbaGn1n', duenio: 'e253e52a632b386b49fda49ef1543d4a1edef7b60e70acd7b2933778d354399d', nombre: 'Agustín - Fast and Energetic', ajustes: {stability: 0.35, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.1}},
  maxi: {id: 'D7fO4LMKxU3UYXGDpTnA', duenio: 'af2ecc51f2bbbec884b9d4f9dd0db2d8371afc8579f3664d7974f28dbd545875', nombre: 'Maxi Argames - Engaging and Friendly', ajustes: {stability: 0.35, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.1}},
  david: {id: 'id7LQ3n0ft94moeTT1ER', duenio: 'e340aad478e652ffe83f8412e6960d222773590b4d0638d4dbd31242460eed39', nombre: 'David - Intense, Rapid, and Expressive', ajustes: {stability: 0.4, similarity_boost: 0.8, style: 0.4, use_speaker_boost: true}},
  juancarlos: {id: 'G4IAP30yc6c1gK0csDfu', duenio: 'd67c04d27a8b0f0d4306ead8f1972306427550583063483ad191c85f9ccfe561', nombre: 'Juan Carlos - Confident and Upbeat', ajustes: {stability: 0.4, similarity_boost: 0.8, style: 0.4, use_speaker_boost: true}},
  zabra: {id: '9XaoraKgpXhItOQktYsV', duenio: '3ca42ae51f51da2690fa17099a9cd13fdb5ff94c88414052db43c741c3fdd47f', nombre: 'Zabra - Energetic and Engaging Announcer', ajustes: {stability: 0.4, similarity_boost: 0.8, style: 0.4, use_speaker_boost: true}},
  samadam: {id: '18GZPpJvaVG53Nt3H52N', duenio: '30c84624b754ac8717d16594475d77ca16b503227b70e44c6aae42309e4e86d3', nombre: 'Sam Adam - Captivating and Energetic', ajustes: {stability: 0.35, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true, speed: 1.1}},
  // "Dos restaurantes" (4/11/2026): Martín Álvarez (le gustó a Pedro) y las cinco más parecidas según ElevenLabs
  martin: {id: 'Wl3O9lmFSMgGFTTwuS6f', duenio: '615d2b8bda021af8e423fe2ac2467be802ba8efda45b0afe6d49c32e299ee9c3', nombre: 'Martin Alvarez - Soothing and Hopeful'},
  oscar: {id: '3mmJ2Z5SLZ9OkeZZcv5p', duenio: '615d2b8bda021af8e423fe2ac2467be802ba8efda45b0afe6d49c32e299ee9c3', nombre: 'Oscar - Fluid pitch, easy to listen'},
  julio: {id: 'PHKlYg202ODwQRa3Fxuo', duenio: '7bc0a029a3367b325b55ae78d5d1ac6c17c73d4db23797822acb4a2ba5c4a6a0', nombre: 'Julio - Resonate and Commanding'},
  luis: {id: 'KuCuu213C5LmCbAvbEb8', duenio: '615d2b8bda021af8e423fe2ac2467be802ba8efda45b0afe6d49c32e299ee9c3', nombre: 'Luis - Full, Clear, Mellow'},
  alberto: {id: 'l1zE9xgNpUTaQCZzpNJa', duenio: '7bc0a029a3367b325b55ae78d5d1ac6c17c73d4db23797822acb4a2ba5c4a6a0', nombre: 'Alberto Rodriguez - Serious, Narrative'},
  roberto: {id: 'hqEPCg9GXahfwPfWiK84', duenio: '7bc0a029a3367b325b55ae78d5d1ac6c17c73d4db23797822acb4a2ba5c4a6a0', nombre: 'Roberto - Rich, Clear and Enunciated'},
};
const AJUSTES = {stability: 0.45, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true};
// el modelo: MODELO=eleven_v4 node voz-eleven.mjs ... (4/11/2026: Pedro probó v4 y "funciona re bien"). v4 solo acepta
// estabilidad y parecido; el tono se da con etiquetas en el texto ([excited]).
const MODELO = process.env.MODELO || 'eleven_multilingual_v2';
const ajustesPara = (v) => {
  const a = v.ajustes ?? AJUSTES;
  return MODELO.startsWith('eleven_v4') || MODELO.startsWith('eleven_v3') ? {stability: a.stability, similarity_boost: a.similarity_boost} : a;
};

// En Sufix la clave va en contenido/editor/.env (no sube a GitHub), un renglón: ELEVENLABS_API_KEY=sk_...
const archivoClave = new URL('./.env', import.meta.url);
if (!fs.existsSync(archivoClave)) throw new Error('Falta contenido/editor/.env con el renglón ELEVENLABS_API_KEY=sk_...');
const txt = fs.readFileSync(archivoClave, 'utf8');
const m = txt.match(/eleven\s*labs[\s\S]{0,300}?(sk_[A-Za-z0-9]+)/i);
if (!m) throw new Error('No encontré la clave de ElevenLabs en contenido/editor/.env');
const KEY = m[1];

const pedir = async (ruta, opc = {}) => {
  const r = await fetch('https://api.elevenlabs.io' + ruta, {...opc, headers: {'xi-api-key': KEY, 'Content-Type': 'application/json', ...(opc.headers || {})}});
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 300)}`);
  return r;
};

const [accion, ...args] = process.argv.slice(2);
if (accion === 'agregar') {
  const mias = await (await pedir('/v1/voices')).json();
  for (const [clave, v] of Object.entries(VOCES)) {
    if (!v.duenio || mias.voices.some((x) => x.voice_id === v.id || x.name === v.nombre)) {
      console.log(`${clave}: ya estaba en la cuenta`);
      continue;
    }
    await pedir(`/v1/voices/add/${v.duenio}/${v.id}`, {method: 'POST', body: JSON.stringify({new_name: v.nombre})});
    console.log(`${clave}: agregada`);
  }
} else if (accion === 'decir') {
  const [voz, salida, texto] = args;
  const v = VOCES[voz];
  if (!v || !salida || !texto) throw new Error('Uso: node voz-eleven.mjs decir mario|antonio|colo salida.mp3 "texto"');
  const r = await pedir(`/v1/text-to-speech/${v.id}?output_format=mp3_44100_128`, {
    method: 'POST',
    // PREVIA="frase de antes": la voz sigue el tono de lo anterior (para rehacer una sola frase de un video)
    body: JSON.stringify({text: texto, model_id: MODELO, voice_settings: ajustesPara(v), ...(process.env.PREVIA ? {previous_text: process.env.PREVIA} : {})}),
  });
  fs.writeFileSync(salida, Buffer.from(await r.arrayBuffer()));
  console.log(`${voz}: ${salida} (${texto.length} caracteres)`);
} else if (accion === 'narrar') {
  // todo el texto de una sola vez (sale como narración, no como frases sueltas) y con el tiempo de cada letra:
  // deja <base>.mp3 y <base>.json ({characters, character_start_times_seconds, character_end_times_seconds})
  const [voz, base, texto] = args;
  const v = VOCES[voz];
  if (!v || !base || !texto) throw new Error('Uso: node voz-eleven.mjs narrar mario|antonio|colo out/base "texto"');
  const r = await pedir(`/v1/text-to-speech/${v.id}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    body: JSON.stringify({text: texto, model_id: MODELO, voice_settings: ajustesPara(v)}),
  });
  const j = await r.json();
  fs.writeFileSync(`${base}.mp3`, Buffer.from(j.audio_base64, 'base64'));
  fs.writeFileSync(`${base}.json`, JSON.stringify(j.alignment));
  console.log(`${voz}: ${base}.mp3 (${texto.length} caracteres, narrado)`);
} else if (accion === 'buscar') {
  // busca voces en la biblioteca de ElevenLabs (4/11/2026): node voz-eleven.mjs buscar "calm" male argentine
  const [texto = '', genero = '', acento = ''] = args;
  const q = new URLSearchParams({page_size: '30', language: 'es', sort: 'cloned_by_count'});
  if (texto) q.set('search', texto);
  if (genero) q.set('gender', genero);
  if (acento) q.set('accent', acento);
  const r = await (await pedir('/v1/shared-voices?' + q)).json();
  for (const v of r.voices) console.log([v.name, v.accent, v.age, v.descriptive, v.use_case, v.cloned_by_count, v.voice_id, v.public_owner_id, v.preview_url].join(' | '));
} else if (accion === 'parecidas') {
  // voces de la biblioteca que suenan parecido a un audio (4/11/2026; no gasta créditos): node voz-eleven.mjs parecidas muestra.mp3
  const [audio] = args;
  const f = new FormData();
  f.append('audio_file', new Blob([fs.readFileSync(audio)]), audio.split(/[\/]/).pop());
  f.append('top_k', '40');
  const r = await fetch('https://api.elevenlabs.io/v1/similar-voices', {method: 'POST', headers: {'xi-api-key': KEY}, body: f});
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 300)}`);
  const j = await r.json();
  for (const v of j.voices) console.log([v.name, v.language, v.accent, v.age, v.descriptive, v.use_case, v.cloned_by_count, v.voice_id, v.public_owner_id, v.preview_url].join(' | '));
} else if (accion === 'creditos') {
  const s = await (await pedir('/v1/user/subscription')).json();
  console.log(`plan ${s.tier}: usados ${s.character_count} de ${s.character_limit} · voces ${s.voice_slots_used ?? '?'} de ${s.voice_limit ?? '?'}`);
} else {
  throw new Error('Uso: node voz-eleven.mjs agregar | decir | creditos');
}
