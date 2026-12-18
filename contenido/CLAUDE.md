# Sufix · Contenido (videos para TikTok, Instagram y anuncios)

Carpeta de videos de Sufix. **No es la web**: la web es todo lo demás de este repo (ver `../CLAUDE.md`). Armada el
19/11/2026 copiando la forma de trabajar y el editor de Coloz NFC, el otro negocio de Pedro, donde ya está probada.

**Al abrir una sesión de contenido:** leer este archivo y `registro.md`. `editor/CLAUDE.md` se lee al editar.
`aprendido-de-coloz.md` (las reglas de TikTok, lo que funcionó en cada video y cómo se prueban los anuncios) se lee
buscando lo que haga falta, no entero. Del `../CLAUDE.md` de la web alcanza con §1 (qué es), §8.0 (lo que está vivo)
y §9.1 (el contacto gratis): es largo y es de código.

Al terminar algo importante, anotarlo en `registro.md`.

---

## Qué es Sufix (para los videos)

Directorio de técnicos para el hogar en Buenos Aires, en `sufix.com.ar`. La persona con un problema en casa entra,
ve técnicos **verificados** de cada oficio (foto, zona, reseñas, el puntaje de Google Maps) y les escribe directo por
WhatsApp. **Hoy es gratis para los dos lados, sin comisión** (es una prueba para generar movimiento). Al que contacta
le llega un mail "¿cómo te fue?" para dejar la reseña. Un técnico no aparece hasta que lo aprueban.

**Dos públicos posibles:** la gente que necesita un técnico y los técnicos que se suman. **Falta que Pedro diga a cuál
le habla cada video** (y si hay meta de vistas, de contactos o de técnicos nuevos).

## Cómo trabajar con Pedro

- **Pedro Di Belli**, 22 años, estudia en la Di Tella. **Escribe por audio transcripto** en rioplatense: interpretar
  la intención aunque la frase venga desordenada.
- **Tiene pocos tokens.** Respuestas cortas, una recomendación clara con el porqué. Si pide un cambio, hacerlo y
  contestar en una o dos líneas. Si pregunta "¿qué opinás?" o "contame", responder sin tocar archivos.
- **Sin dos puntos** en todo lo que va con su voz (guiones, textos del video, descripciones): se corta con punto o
  coma. En las respuestas a él, evitarlo también.
- **Quiere videos, no carruseles ni diseño gráfico.** Tampoco estrategia abstracta: guiones listos para grabar.
  Un guion pedido va **súper detallado** (escenas con segundos, plano, qué se ve, qué dice, texto en pantalla, voz,
  subtítulos, portada, descripción y primer comentario).
- Para grabar, **páginas cortas para el celu** (artefacto, con casillas para tildar), no archivos largos.
- En diseño es muy detallista y rechaza lo genérico o repetido. **Si manda un video de referencia, mirarlo entero** y
  copiar la composición, no solo la letra.
- **Él verifica todo.** Nada de capturas ni resúmenes largos. Chequeos gratis sí (`npx tsc -p .`, una hoja de cuadros).
- **Mostrarle cada video antes de que se suba.** Para Meta, un "dale" general no alcanza.

## Cómo se trabaja un video

1. Pedro graba (o dice la idea y Claude arma el guion con la voz clonada).
2. Deja lo grabado en `material/`. Si grabó la voz por WhatsApp, preguntarle dónde la bajó.
3. Claude edita con `editor/` y deja el terminado en `Videos/Por subir/TikTok/` y `Videos/Por subir/Instagram/` (el
   mismo video, el de Instagram con un detalle mínimo para que sean dos archivos, `editor/instagram.mjs`).
4. Pedro lo mira, manda los cambios juntos y lo sube él. Cuando sube, pasa a `Videos/Subidos/` con la fecha adelante.
5. Al otro día y a los 3 días, cómo le fue → `registro.md`. Si a las 48 horas no pasó de 1.000 vistas, se resube con
   otro gancho (cambian los 3 primeros segundos).

**TikTok e Instagram no son lo mismo** (lo aprendido en Coloz): TikTok, casero y gracioso para conseguir público.
Instagram, la vidriera más formal. Un mismo video puede salir dos veces, como **reel de prueba** ("el link está en mi
perfil") y como **anuncio** ("Tocá el botón de acá abajo").

## Reglas que no se rompen

1. **Los primeros 3 segundos son lo más importante.** Lo que se muestra, nítido y grande desde el cuadro 0, un clip de
   ~1 s por pedazo de frase. Detalle en `editor/CLAUDE.md` → "Las reglas de Pedro".
2. **Nada inventado:** ni técnicos, ni reseñas, ni trabajos, ni cantidad de usuarios. Un número que se muestra es real
   (publicidad engañosa, Ley 24.240).
3. **Cara, voz, nombre o teléfono de un técnico o de un cliente, solo con su permiso.** Si no, se desenfoca. En una
   pantalla de la web con datos reales, desenfocar teléfonos y apellidos (`editor/tapar-zonas.mjs`) o grabarla con
   datos de ejemplo.
4. **No revelar cómo está hecho:** nada de código, servicios, la base, claves, mails internos ni la barra del navegador.
5. **Nada de dar algo a cambio de una reseña** (Google lo prohíbe, y en Sufix las reseñas son lo que da confianza).
6. **La web de Sufix no usa emojis** (pedido de Pedro para la web): preguntarle si los videos tampoco, antes de usar
   `Iconos`.
7. Nada de "el mejor" ni promesas de resultado ("te lo arreglan en una hora"): se muestra lo que pasa.

## Lo que ya decidió Pedro (19/11/2026)

- **Los videos de Sufix los hace Claude enteros** (guion, voz, imágenes y edición). Pedro no graba.
- **Nada de créditos de ElevenLabs para Sufix** (son los de Coloz). La voz es Chatterbox, gratis, en la compu: la
  `hombre6`, una voz argentina del banco de Google, no la de Pedro. Ver `editor/CLAUDE.md` → "La voz".
- **El primer video le habla a la gente que busca un técnico** (lo que falta es demanda: hay ~490 técnicos visibles).
- La notebook es de la facultad y **no tiene clave de administrador**: nada que pida instalar con permisos. Lo que haga
  falta va portátil adentro de `editor/` (así quedó Python, en `editor/chatterbox/`).

## Lo que falta decidir con Pedro (preguntarlo cuando toque, de a uno)

- Qué se mide en cada video (vistas, contactos por WhatsApp, técnicos que se registran).
- **Las cuentas:** si Sufix tiene su propio TikTok e Instagram o sale desde las de Pedro. **Metricool gratis es una
  sola marca y ya la usa Coloz**: para que Claude lea los números de Sufix hace falta otra cuenta de Metricool o el
  plan pago. Hasta entonces, Pedro pasa los números.
- El color de la palabra clave de los subtítulos. En el primer video va un verde claro (`VERDE_CLARO` de
  `editor/src/sufix/comun.tsx`) porque el de la marca no se lee sobre fondo oscuro: que él lo confirme.
- Si hay anuncios pagos: **el portfolio de Meta y la tarjeta los comparte con Coloz**. Un problema de cuenta acá pega
  allá. Nada de anuncios sin que Pedro fije el tope.

## Carpetas

- `editor/`: el motor (Remotion, voz, subtítulos, 3D). Cómo se usa, en `editor/CLAUDE.md`.
- `material/`: el taller (lo que graba Pedro, pruebas, referencias). **No va a GitHub.**
- `Videos/`: lo terminado (`Por subir/`, `Subidos/`, `Anuncios/`). **No va a GitHub.** Es lo único que mira Pedro.
- `registro.md`: qué se hizo, qué se subió, cómo le fue y qué se aprendió.
- `aprendido-de-coloz.md`: todo lo aprendido en Coloz, de consulta.

## GitHub y la web

- Esta carpeta va en el repo de la web (`pedrodibelli/sufix`), pero **solo lo liviano**: guiones, código del editor y
  estas notas. Lo pesado (los paquetes, Whisper, `material/`, `Videos/`, `editor/out/`, los crudos y los `.mp4`) queda
  en cada compu, por `.gitignore`.
- **Un push que solo toca `contenido/` no publica la web** (`ignoreCommand` de `../vercel.json`). Si toca otra cosa,
  Vercel publica como siempre.
- Commit solo de las rutas de `contenido/`, nunca `git add -A` desde una sesión de videos.
