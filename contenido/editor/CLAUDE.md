# Editor de videos de Sufix (Remotion)

**Es el mismo motor con el que Pedro hace los videos de Coloz NFC**, copiado el 19/11/2026 desde
`Desktop\coloz-nfc\contenido\editor` (en la compu de escritorio, `A:\Escritorio\Coloz NFC\contenido\editor`). Las
dos copias van separadas. **Desde acá nunca se escribe en la carpeta de Coloz.** Si allá aparece una pieza o un
script nuevo que sirva, se copia.

Reparto (igual que en Coloz): **Pedro elige, corta y une las tomas** y graba su voz (o se usa la clonada). **Claude
pone subtítulos, zooms, sonidos, textos, animación 3D y la estética.** La música en tendencia la pone Pedro desde
TikTok, nunca en el video.

**El manual completo de Coloz está en `CLAUDE-coloz.md`** (850 renglones, con cómo se hizo cada video). No leerlo
entero, buscar con Grep lo que haga falta ("Grabacion", "Persona", "kit3d", "empalmar", "Marcador"…). Lo que sigue es
lo que vale para cualquier video.

---

## Qué hay acá

**`src/`**
- `index.ts` → `sufix/Root.tsx`, **la entrada de Sufix** (la que abren `npm run estudio` y `npm run exportar`). Cada
  video nuevo va en `src/sufix/<id>/` y se suma como `<Composition>` en `sufix/Root.tsx`. Hoy tiene solo
  `prueba-sufix`, que sirve para ver que el motor anda en una compu nueva.
- `sufix/marca.ts`: los colores de la web de Sufix (verde `#4E7A3E`, verde oscuro `#1D2E20`, crema `#FBF8EF`) y Poppins
  para títulos.
- `coloz/`: **la plantilla**, las piezas que usa todo video. `Subtitulos`, `Camara`, `Sonidos`, `Textos`, `Gancho`,
  `Iconos`, `Imagenes`, `Clima`, `Marcador`, `Cronometro`, `GuiaTikTok` y `zonas.ts` (dónde tapa TikTok),
  `PantallaSegura`, `movimiento.ts` (curvas) y `marca.ts` (las letras, `cargarFuente()`). **Vienen con el negro y
  dorado de Coloz por defecto: en Sufix se les pasan los colores de `sufix/marca.ts`.** El color de la palabra clave
  de los subtítulos para Sufix todavía no está decidido (proponérselo a Pedro con una prueba).
- `videos/`: **los videos de Coloz, como biblioteca de piezas** (no se renderizan acá: sus tomas, voces y fotos
  quedaron en la otra compu). Las piezas más útiles para Sufix:
  - `gl/escenas.tsx` → `Grabacion`: una pantalla grabada de verdad adentro de un celular, con el dedo en cada toque,
    cámara rápida por tramos y zoom a lo que se nombra. **Para mostrar la web de Sufix funcionando.**
  - `r2/celular.tsx` → `Telefono` (la cáscara del celu) y `reto4/capas4.tsx` → `Celu`, `Compu`.
  - `sa1/gente.tsx` → `Persona` (muñecos 3D con poses, celu en la mano, enojado, feliz) y `sa1/mundo.tsx`, `sa2/mundo.tsx`
    (locales 3D armados), `sa1/capas.tsx` (lo 2D pegado al 3D: `Busqueda`, `ResenaBuena`, `Contador`, `Pin`).
  - `reto/dibujo.tsx` (personajes 2D con contorno adentro de un escenario 3D), `reto/casa.tsx` (casa cortada como casa
    de muñecas) y `reto/toma-comun.tsx` (`crearCamara`: la cámara de una sola toma que recorre todo).
  - `kit3d/motor.tsx`: "dos locales en la misma cuadra", la maqueta de ciudad.
  - `rev/comun.tsx` → `armarVoz()` y `dice(nota, palabra)` (el frame en que la voz dice una palabra).
  - Si una pieza usa `staticFile()` de algo que no está en `public/`, hay que traer ese archivo o reemplazarlo.
- `index-coloz.ts`, `index-reels.ts`, `index-sa.ts`, `index-reto.ts`, `index-revendedores.ts` y los `Root*.tsx`: las
  entradas de Coloz, de consulta. `tsconfig.json` solo revisa lo de Sufix y la plantilla (los videos de Coloz no
  compilan sin sus datos y no importa).

**`public/`**: `sfx/` (todos los sonidos), `fonts/` (letras gratuitas), `guia/tierra.json` (el globo). `crudos/` y
`subs/` arrancan vacías.

**Scripts** (todos se corren desde esta carpeta):
| Script | Para qué |
|---|---|
| `voz-eleven.mjs` | Voces de ElevenLabs. `colo` es **la voz clonada de Pedro**; también `antonio`, `mario`, `agustin`, `juancarlos`. `node voz-eleven.mjs creditos` dice cuánto queda |
| `crudo-narrado.mjs <id> <voz>` | El guion de `src/sufix/<id>/guion.json` (`{igual, notas: [{mostrar, decir}]}`) leído de corrido en un solo audio, con el tiempo de cada palabra y la revisión con Whisper. Deja `public/<id>/<voz>/voz.wav` y `datos.json` |
| `empalmar.mjs` | Arma una voz nueva con pedazos de otras ya hechas, sin gastar créditos |
| `voz.mjs` | Engancha una voz grabada por Pedro (la limpia, transcribe y alinea) |
| `transcribir.mjs NN` + `alinear.mjs NN` | Subtítulos palabra por palabra de un crudo, con los tiempos ajustados a las pausas |
| `sintetizar.mjs` | Subtítulos antes de tener la voz, desde un guion |
| `previa.mjs` | El video chico y hojas de cuadros para revisarlo sin gastar |
| `medir-anuncio.mjs "<video>" [--volumen]` | Avisa si dura más de 32 s, si hay menos de 3 cortes en 3 s, tomas de más de 1,6 s o volumen fuera de -14 LUFS (y lo arregla) |
| `instagram.mjs "<video>"` | La versión de Instagram (la misma edición con 2 % de zoom y brillo, para que sean dos archivos) |
| `tapar-zonas.mjs`, `tapar-etiqueta.mjs` | Desenfocar un cartel, una patente, una cara, una pantalla con datos o un rótulo |
| `separar-voz.py` | Saca los sonidos conocidos de una mezcla |
| `ver-anuncio.mjs` | Baja anuncios de la biblioteca de Meta para estudiarlos |
| `captura-panel/sufix.mjs` | **Graba sufix.com.ar en vivo como un celular** (`node captura-panel/sufix.mjs busco`; `explorar` y `foto` para planear los toques). Corta en el navegador todo POST y todo link a WhatsApp: la grabación no suma contactos, vistas ni aperturas del pop-up. Las fotos, nombres y descripciones de los técnicos salen borrosos. El pop-up del mail dice el nombre del técnico sin desenfocar: cortar antes. En el video va con `Celu` de `src/sufix/comun.tsx` |
| `captura-panel/` (resto) | Lo de Coloz (`grabar.mjs`, `mock.mjs`), de consulta |

## La voz

**En Sufix la voz es Chatterbox, no ElevenLabs** (Pedro, 19/11/2026: los créditos son de Coloz y no se usan acá).
- `node crudo-chatterbox.mjs <id> hombre6` hace lo mismo que `crudo-narrado.mjs` (lee `src/sufix/<id>/guion.json`,
  deja `public/<id>/hombre6/voz.wav` y `datos.json`) sin gastar nada. Genera el texto entero de una vez; los tiempos
  de cada palabra salen de Whisper alineando letra por letra. Tarda ~1 min cada 10 s de voz (la notebook no tiene
  placa de video). `TEMPO=1.05` acelera un poco, `SEMILLA=8` da otra toma si una sale mal, `EXAG=0.7` más energía.
- `hombre6` es la voz 610 del banco de Google de español argentino (OpenSLR 61, licencia CC BY-SA 4.0). **Al subir un
  video con esta voz, en la descripción va:** "Voz generada a partir del banco de voces en español argentino de Google
  (CC BY-SA 4.0)". Pedro la eligió entre 6 (`../material/pruebas-voz/`).
- Habla rápido: el guion del primer video (10 frases cortas) dio 14 s.
- Todo vive en `chatterbox/` (fuera de git, ~6 GB): Python portátil (`uv`, sin clave de administrador), el modelo y el
  banco. **Instalarlo en otra compu:** bajar `uv` (zip de GitHub) a `chatterbox/bin`, `uv venv --python 3.11
  chatterbox/venv` con `UV_PYTHON_INSTALL_DIR=chatterbox/python`, `uv pip install chatterbox-tts "setuptools<81"` (sin
  setuptools la marca de agua no carga). El modelo se baja solo la primera vez; **en la red de la facultad hay que
  poner `HF_HUB_DISABLE_XET=1`**, si no la descarga se queda en 0. Las voces del banco: `chatterbox/venv/Scripts/python.exe -I
  banco-voces.py chatterbox/banco` (baja 3 de hombre y 3 de mujer, 12 s cada una; la 610 es `male_610.wav`).

**ElevenLabs (lo de Coloz, de consulta):**
- **La clave de ElevenLabs va en `contenido/editor/.env`**, un renglón `ELEVENLABS_API_KEY=sk_...` (no sube a GitHub).
  Es la misma cuenta que Coloz: está en `sistema/CREDENCIALES.md` de la carpeta de Coloz de la compu de escritorio.
  Nunca mostrarla ni copiarla a otro lado.
- **Los créditos son los mismos que usan los anuncios de Coloz** (plan Starter, 40.000 por mes, se renuevan el 3 de
  cada mes). Avisarle a Pedro cuánto queda antes de un video largo.
- **El guion se genera entero de una vez, como narración** (frase por frase la voz clonada suena rara). Lo de Coloz:
  `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs <id> colo` para anuncios (~250 a 420 créditos) y
  `TEMPO=1.15 PAUSA=0.42` para lo que cuenta una historia. Antes, `mkdir -p out/<id>`: sin esa carpeta ElevenLabs
  cobra y el audio no se guarda.
- Lo que la voz pronuncia mal se escribe distinto en el guion (los números con letras, las siglas como suenan). Si
  Whisper oye otra cosa, se cambia la frase y se genera de nuevo.

## Las reglas de Pedro para cualquier video

**El gancho, los primeros 3 segundos, es lo más importante** (Pedro, 12/11/2026).
- **Cuadro 0:** lo que se vende nítido, grande y derecho (es la portada). Nunca una caja, un celu chiquito ni un
  fondo vacío. En Coloz lo que más vendió fue **el precio y la promesa escritos en el cuadro 0, sobre el producto**.
- **Un clip de ~1 s por pedazo de frase** (3 o 4 cortes en los primeros 3 s), cada uno mostrando lo que dice la voz.
- Nada chico ni que scrollee largo. Si el título ya dice la frase, sin subtítulos en ese rato.
- **Revisión:** render de 0 a 8 s a escala 0,5 (`--frames=0-239 --scale=0.5`) y hoja a 4 cuadros por segundo.
- Más corto vende más (en Coloz, ~30 s con una toma cada 1,4 s).

**Ritmo** (15 y 19/11/2026): nunca más de ~1,5 a 2 s de la misma toma hablando, cada frase con su imagen, y lo que ya
dice el subtítulo no se repite en un cartel. **Las cosas se muestran como son** (la web en una compu o un celu de
verdad, no un objeto inventado que la represente). Una toma real va a velocidad real o en cámara rápida, nunca lenta.
**Real antes que dibujado:** pantallas grabadas de hoy, nunca capturas viejas ni recreadas. 3D solo para lo que no
se puede filmar. Cambiar de escenario entre videos, no repetir el mismo.

**Movimiento** (`src/coloz/movimiento.ts`): nada aparece de la nada (entra desde 0,95 con opacidad y desenfoque),
`CURVA.entrada` para entrar y `CURVA.salida` para irse (70 % de lo que dura la entrada), **una sola cosa grande se
mueve a la vez**, escalonado (palabras cada ~0,12 s, tarjetas cada ~0,25 s), números con `tabular-nums`, un rebote
como mucho.

**Subtítulos:** una palabra por cartel, en mayúscula, solo mientras se dice; la palabra clave en el color de la marca.
Van en la franja libre más cercana al centro de cada escena, **nunca encima de lo que se muestra ni de una persona**.

**Dónde tapa TikTok** (`zonas.ts`, en px de 1080 × 1920): arriba hasta 300 (pestañas), 55 de cada costado, a la
derecha desde x 900 entre y 885 y 1895 (botones), abajo desde 1725 (usuario y descripción). **Todo centrado en x
540** ("TikTok detecta cuando está torcido"). Abajo de y 885, lo que se mueve entre x 180 y 900. Una pantalla de celu
dibujada va adentro de `PantallaSegura`. Para el feed de Instagram, lo importante entre y 285 y 1635.

**Sonidos** (`public/sfx/`, volumen 0,3 a 0,6, nunca más fuerte que la voz): uno por momento importante, no uno por
cada cosa que se mueve. Ningún corte sin sonido, **nunca el mismo sonido en dos cortes seguidos**, nunca `switch` (no le
gusta). `fahhh` (el largo) justo en el corte que revela algo, `cha-ching` para plata, `whip` y `whoosh` para cortes.
Los de meme, uno o dos por video. **Sin carteles de aclaración** (eso va en la descripción).

## Un video nuevo, paso a paso

1. Pedro deja lo grabado en `../material/` (fuera de git). Si él grabó la voz por WhatsApp, la baja a Descargas:
   preguntarle la ruta.
2. Crudo liviano: `ffmpeg -i "../material/<archivo>" -vf "scale=1080:1920,fps=30" -c:v libx264 -crf 18 -preset fast
   -pix_fmt yuv420p -c:a aac -b:a 192k public/crudos/NN.mp4`.
3. Voz: la clonada con `crudo-narrado.mjs`, o la de Pedro con `transcribir.mjs NN` y `alinear.mjs NN` (corregir a
   mano tildes y nombres en `public/subs/NN.json`).
4. Ver el material sin gastar tokens: cortes con `select='gt(scene,0.25)',showinfo` y **una sola** hoja de cuadros con
   `tile`.
5. El video en `src/sufix/<id>/`, sumado a `sufix/Root.tsx`. `npx tsc -p .`.
6. `npx remotion render src/index.ts <id> "../Videos/Por subir/TikTok/<Título>.mp4"` (3D: agregar `--gl=angle`), después
   `node instagram.mjs "<ese video>"` y, si es anuncio, `node medir-anuncio.mjs "<video>" --volumen`. Tarda ~1,5 min
   cada 25 s de video. Sale en `yuv420p` / bt709 (ya está en `remotion.config.ts`; si no, iCloud lo rechaza).
7. Pedro lo mira y manda todos los cambios juntos. Para tocar tiempos mirando, `npm run estudio`.

Antes de entregar: el gancho revisado cuadro por cuadro, los subtítulos sin tapar nada, nada en las franjas de TikTok,
y `medir-anuncio.mjs` si va a Meta.

## Instalación en otra compu

Nada de esto viaja con GitHub. En `contenido/editor/`:
1. Node (`node -v`; si falta, `winget install OpenJS.NodeJS.LTS`) y ffmpeg con ffprobe en el PATH (`winget install
   Gyan.FFmpeg`, abrir otra terminal y probar `ffmpeg -version`).
2. `npm i`. Remotion va en la 4.0.532 (los seis paquetes siempre en la misma versión). En la notebook `npm i` le borra
   los campos `libc` a `package-lock.json`: no commitearlo, `git checkout -- package-lock.json`.
3. Whisper: `node instalar-whisper.mjs` (~1,6 GB, la 1.7.6 con `large-v3-turbo`). En Windows mover los `.exe` de
   `whisper.cpp/Release` a `whisper.cpp/build/bin`. O copiar `whisper.cpp/` entera desde la otra compu.
4. El `.env` con la clave de ElevenLabs (arriba).
5. Probar: `npx remotion still src/index.ts prueba-sufix out/prueba.png --frame=30` tiene que dar "Sufix" en verde
   sobre crema.
