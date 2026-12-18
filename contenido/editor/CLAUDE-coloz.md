# Editor de videos (Remotion)

Claude edita los videos de TikTok con código. Reparto (Pedro, 30/9/2026): **Pedro elige, corta y une las tomas**
(eso le sale bien) y graba su voz. **Claude pone subtítulos, zooms, sonidos, textos y la estética Coloz.**
La música en tendencia la pone Pedro desde TikTok, nunca en el video (derechos y alcance).

**Skills oficiales de Remotion** (instaladas el 3/11/2026 en `.claude/skills/`, con `npx skills add remotion-dev/skills
-a claude-code`; se actualizan con `npx skills update`): antes de animar, subtitular o renderizar, cargar la que
corresponda (`remotion-best-practices` las ordena; `remotion-markup` para animación y efectos, `remotion-captions`,
`remotion-multimedia`, `remotion-render`; `remotion-maps` para mapas animados, como los locales que tienen Coloz o
los países de afuera; `remotion-interactivity` para dejar el video editable en el Studio). Solo se sacó `remotion-saas`
(es para armar una app que hace videos, no para videos). Licencia gratis:
Pedro trabaja solo. La estética, el ritmo y las reglas de este archivo mandan sobre lo genérico de las skills.

**Voces de ElevenLabs** (3/11/2026, plan Starter de Pedro): `voz-eleven.mjs` (Antonio, Mario y `colo`, la voz clonada
de Pedro). **El guion se genera entero de una vez, como narración** (`voz-eleven.mjs narrar`, con el tiempo de cada
letra): frase por frase la voz clonada suena rara y Antonio repitió palabras. `crudo-r2-narrado.mjs <voz>` lo corta en
las notas por los silencios y `hacer-r2-voz.py <voz>` arma el video; revisar cada pedazo con whisper antes de renderizar.
**Qué voz (4/11/2026):** Antonio para narrar tranquilo (el R2); para anuncios que venden, una voz activa, **Agustín**
(`agustin` en `voz-eleven.mjs`; con él, NFC y QR van escritos tal cual). **Desde el R1, R3 y R4 la voz no se corta:** `crudo-narrado.mjs <id> agustin` lee `src/videos/<id>/guion.json`, deja un
solo audio (`public/<id>/antonio/voz.wav`) y el tiempo de cada palabra; el video usa `armarVoz()` de `rev/comun.tsx`
(`dice(nota, palabra)` da el frame). Lo que la voz pronuncia mal se escribe distinto en el guion ("cu erre", "ene efe ce",
los números con letras); si whisper oye otra cosa ("Maschwitz" sonó "Massachusetts"), se cambia la frase y se genera de
nuevo (borrar `out/<id>-<voz>.mp3`). Piezas compartidas: `rev/comun.tsx` (voz, textos, tomas, placa 3D, cierre con la
flecha al botón), `rev/pantallas.tsx` (cámara leyendo el QR, cambiar destino, usos, reseñas del bodegón, feed) y la
cáscara `Telefono` de `r2/celular.tsx`.

**Los anuncios de la guía (G1 a G4, 4/11/2026)** usan el mismo camino, con la voz latina de Juan Carlos en Eleven v4 (`MODELO=eleven_v4 node crudo-narrado.mjs gN
juancarlos`) y sus escenas
están en `src/videos/ganuncios/escenas.tsx`: el globo con los continentes (`public/guia/tierra.json`, de Natural Earth)
y los pines por país, Google Maps con "Tu negocio" que sube, las hojas reales del ebook que se pasan como un libro, los
pasos para dejar una reseña, el costo, la ciudad del R2 con cámara propia y gente que sale del café, y el cierre con
los 10 QR y USD 27. Lo pesado (hojas, comentarios, tomas del escritorio) no va a GitHub: `python crudo-guia.py`.
**Con la voz clonada de Pedro (7/11/2026, Pedro: "agarrá todos y los ponés con mi voz clonada"):** cada G (g2, g3,
g3b, g3c, g4) se arma con `crear(datos, voz)` y tiene su composición `gN-colo` en `Root.tsx`, con
`MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gN colo` (~250 créditos cada uno). Habla igual de rápido
que "Dos heladerías" (~22 letras por segundo hablando), pero hace menos pausas: quedan 27 a 36 s, 6 a 8 s menos que
con Juan Carlos. "Dos restaurantes" de la guía va en una sola toma con el cuerpo y el final de la guía
(`src/videos/dosresto/guia-colo/guion.json`, `crudo-narrado.mjs dosresto/guia-colo colo`), composición
`dosresto-guia-colo` en `src/index-reels.ts`. Salen en `../Videos/Anuncios/Guía/` con "· voz Pedro" en el nombre.
Whisper, en la pasada entera, se salteó "Vale veintisiete" (G3c) y "Trae diez QR de" (G3b): oídas aparte, estaban.

**G5, G6 y G7 (7/11/2026), ideas nuevas de la guía, solo con la voz de Pedro:** `src/videos/g5|g6|g7`, escenas nuevas
en `ganuncios/nuevas.tsx` (`Biblioteca`, la biblioteca de anuncios recreada con zoom al contador; `Pizarra`, la cuenta
renglón por renglón arriba de las tomas; `Avisos`, los avisos de venta de la guía) y en `escenas.tsx` el `Enjambre`
(puntos sobre la tierra de una zona, va como `extra` del `Globo`) y Ecuador en `PAISES`. `Comentarios` se dibuja desde
el cuadro 0: fuera del arranque va adentro de un `<Sequence>`. Salen en `../Videos/Por subir/Ideas de Claude/`.
Pedro (7/11): las tarjetas de la `Biblioteca` llevan fotos reales de sus placas (`public/g5/fotos`, recortes de clientes,
renders y fotos reales; vacías "aburrían"), y una foto quieta mientras se habla aburre: en el G7, `RubrosArgentina`
(polaroids que caen, la bandera estampada y un golpe por rubro con foto, nombre, estrellas e ícono) reemplazó a la grilla.

**G8 "Tu zona" (8/11/2026), idea de Pedro (la del G4 con su gancho):** `src/videos/g8`, con sus escenas en `g8/zona.tsx`
(`MapaRubros`, un mapa como el de Google Maps donde por cada rubro cae un pin y se abre su ficha con una foto real,
primero grande y después a su lugar en la grilla, y con "todos necesitan reseñas" se llenan las estrellas; `ZonaTuya`,
el remate arriba de la zona de `PuntosNegocios`). Pedro (8/11) pidió fotos reales de cada tipo de negocio en vez de
íconos: salen de bancos libres CC0 (StockSnap y rawpixel, buscadas con la API de Openverse, `license=cc0,pdm`) y la
farmacia es la de Farmacia Artiga (los bancos solo tenían grabados viejos o marcas a la vista), en `public/g8/rubros/`. El toque de `42n-toque` va
entero en cámara rápida (×1,6) hasta que se abre la reseña, y sigue con la reseña abierta de `42n-resena` (otra toma).

**G6b y G6c (10/11/2026), versiones del G6 solo para reel de prueba:** `src/videos/g6b|g6c`, hechas directo como reel
(el "Comentá GUÍA" va en el mismo pedido de voz, sin `hacer-reels.mjs`), composiciones `g6b-reel` y `g6c-reel` en
`src/index-reels.ts`. Voz `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs g6b colo`. Las tomas del local
(`45-toque`, `47-nfc`, `47-qr`, `42n-resena`) y las del mostrador blanco (`r5-local`, `45-` y `47-pega-mostrador`) son
del mismo lugar: una sola por video; para alternar, `52-cli-*`, `52-frente-*` y `52-t-*` (fotos, con `Foto`). **No usar nunca** `crudos/10-mesa`,
`rev/r4-bolsillo` ni `crudos/52-cli-rikos.jpg` (Pedro, 10/11: "malísimas"); primero las tomas del G6. **Subtítulos en
dorado** (el de `<Subtitulos>` por defecto): no pasarle `color={CELESTE}`; el celeste es para cuadros y carteles. G6d
"Depende de vos" (`src/videos/g6d`, con `Escalera` y `CierreRegalo` en `g6d/escenas.tsx`), composición `g6d-reel`.
**G6c anuncio (12/11/2026, ganó a G6b y G6d como reel):** `g6c/index.tsx` arma las dos versiones con `crear(datos,
anuncio)`, composiciones `g6c-reel` y `g6c-anuncio`. La voz del anuncio no gastó créditos: la del reel con la última
nota partida en "regalo." y el "Tocá el botón" de `gh/fin-anuncio` (`empalmar.mjs`), unida de nuevo en una sola nota 7
en `public/g6c/anuncio/colo`. El 4:5 del feed con ffmpeg (recorte de y 40 a 1560 achicado a 1350 de alto, fondo del
mismo video borroso), en `Videos/Anuncios/Guía/Feed/`.

**GH1 a GH5 (11/11/2026), la guía con la historia de Pedro, en "2 x 1":** `src/videos/gh1` … `gh5`, cada uno con
`crear(datos, version)` y dos guiones (`ghN/reel/guion.json` termina en "Comentá GUÍA", `ghN/anuncio/guion.json` en
"Tocá el botón de acá abajo"); composiciones `ghN-reel` y `ghN-anuncio` en `src/index-reels.ts`. Voz
`MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs ghN/reel colo` (~420 créditos cada una; **antes, `mkdir
-p out/ghN`**: sin esa carpeta ElevenLabs cobra y el audio no se guarda). **Desde el 11/11 (Pedro: el final del G6d en
los cinco y "más de 100") solo se genera la voz del reel**; la del anuncio es el mismo cuerpo con el "Tocá el botón"
de `gh/fin-anuncio` pegado: `node empalmar.mjs public/ghN/anuncio/colo public/ghN/reel/colo:0-<penúltima>
public/gh/fin-anuncio/colo:1-1`. El final: "Cuesta 27 dólares, y encima trae 10 QR de regalo. Si los vendés, son otros
200 dólares." y la llamada. Piezas nuevas en `gh/escenas.tsx`: `Rec`
("● REC DÍA 1"), `TomaTramos` (una toma con la velocidad atada a la voz: anclas [segundo de la toma, frame], nunca más
lenta que `min`; si no alcanza, se queda quieta), `Gris`, `Sello`, `Cuenta` (+80), `Punto` (el número de cada
consejo), `Destino` (QR → restaurante), `FeedTikTok`, `Rotulo` y `CierreGuia` (como `Cierre10`, con el USD 27 cuando
lo dice y las dos versiones). Tomas en `public/gh/`: `dia1.mp4` y `dia2.mp4` (la cámara rápida de los dos "Día", sin
sonido) y `chips.mp4` (la comparación casera del 11/10; de 0 a 6 s se ven los chips sueltos: no usar ese tramo). No van
a GitHub: salen de `../Videos/Subidos/TikTok/` ("Día 1", "Día 2" y "Comparación de chips") con `ffmpeg -i <archivo> -an -vf
"scale=1080:1920,fps=30" -c:v libx264 -crf 18 -pix_fmt yuv420p public/gh/<nombre>.mp4`. **En la cámara rápida se ve la
hoja de chips redondos** (Día 1 de 22 a 25 s y desde 30 s; Día 2 de 26,5 a 39 s, revisado el 18/11): esos tramos no se usan. Los diseños
del cierre y de "las diseñé yo" son los de hoy (`public/gh/disenos/`, de `ventas/disenos-sistema/idiomas/Español
latino/vistas previas`, con QR de ejemplo y "Powered by COLOZ NFC"): los `PLACAS` de `rev/comun` son los viejos.

**GL1 y GL2 (12/11/2026), la landing de la guía en video:** `src/videos/gl1` y `gl2`, solo anuncio (`gl1-anuncio`, `gl2-anuncio` en `src/index-reels.ts`), voz `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs gl1 colo` (los dos, 654 créditos). Piezas nuevas en `gl/escenas.tsx`: `Grabacion` (13/11, ver abajo), `Insignia`, `Estampa` (sello de cualquier color; `left` null = centrada), `TresGuias`, `Cruces`, `SeisRegalos`, `Gratis`, `DiezQR`, `TodoJunto` (lo que vale cada cosa, total tachado y USD 27), `Boton`, `Camino` (los 6 pasos) y `UnaTarjeta`. Imágenes de la landing en `public/gl/` (de `qr/public`). **`gh/dia1.mp4` desde 8 s muestra la hoja de chips**: no usarlo ahí. El 4:5 del feed recorta de y 190 a 1710 (ahí van los subtítulos y el botón), no de 40 a 1560.

**Las pantallas del sistema, siempre grabadas de hoy (13/11/2026, Pedro: "cada vez que mostrás una pantalla de mi sistema, es viejo… usás el mismo clip de hace un mes que encima está mal hecho… dejá de reutilizar cosas que estén mal").** Nada de `GuiaWeb` (capturas de la guía del 6/11) ni de pantallas dibujadas: el panel y la guía se graban corriendo de verdad en la compu con datos de ejemplo, con `captura-panel/` (cómo se corre, arriba de `grabar.mjs`: un Supabase de mentira, `next dev` de `qr/` apuntando a él y Chrome sin ventana que toca, escribe y baja como un celular). Deja `public/gl/grab/<nombre>.mp4` (fuera de git) y su `.json` con los toques. Hoy hay `guia` (inicio, las 3 opciones, una con sistema, los 10 pasos y el primero; lo que explica cómo se fabrica va borroso), `inicio` (los números, el mapa y los clientes), `ficha` (se toca un cliente, suben los usos y las reseñas, el gráfico), `activar` (buscar el negocio, elegirlo, queda Activo), `mensaje` (el mensaje para el dueño) y `disenos` (el Shop, 4 idiomas y 6 colores). `Grabacion` las pone en un celular con barra de estado, "DATOS DE EJEMPLO" en el panel, el dedo en cada toque, cámara rápida por tramos (`tramos: [{hasta: frame, fin: segundo}]`, sin cortes adentro) y zoom a lo que se nombra (`zooms: [{en, a, x, y}]` en px de la página; `centro`, a qué altura del cuadro lo lleva). Si el panel cambia, se regraba antes de usarlo en un video nuevo. Los cuadros del abanico de los 6 regalos (`public/gl/pantallas/`) salen de estas grabaciones.

**SA1 "Si abriera un restaurante" (12/11/2026), idea de Pedro, serie "Si abriera un…":** "si abriera un restaurante, tendría esto en cada mesa", la tarjeta en primer plano en el cuadro 0 y después el porqué; cierra con "Yo no tengo un restaurante. Pero estas tarjetas las fabrico yo" y "Comentá NFC y te cuento todo". Pidió otros escenarios y otra gente 3D que "Dos restaurantes". `src/videos/sa1/`, con **entrada propia** `src/index-sa.ts` (composición `sa1-reel`, no toca `Root.tsx` ni `RootReels.tsx`). Voz `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs sa1 colo` (39 s desde el 13/11, con "esa estrella es lo primero que ve el próximo… se va al de al lado" y el cierre "las buenas tapan a la mala"; `FichaResenas` y `Tapan` en `capas.tsx`, el local "El de al lado" en `Calle`). Piezas: `gente.tsx` (`Persona`, muñecos redondeados con ojos, boca, cachetes y 6 peinados; posan con `Pose`: sentado, caminata por `paso`, brazos, celu en la mano, `enojo`, `feliz`), `mundo.tsx` (`Salon`, el bistró de noche con 7 mesas en zigzag a lo hondo, `MesaPuesta`, `Tarjeta` con el diseño de `gh/disenos/bn.jpg`, `Calle`, la fachada con el neón "Mi restaurante" que se apaga), `capas.tsx` (lo 2D: `Titulo`, `Marcador`, `Busqueda`, `Globo`, `ResenaMala`, `ResenaBuena`, `Sube`, `Contador`, `Pin`, `Cierre`) e `index.tsx` (`T` los momentos por palabra, `PLANOS` cada toma con su escenario y su cámara, `calle()` la gente de la vereda, `proy` pega lo 2D a un punto 3D). Tomas reales adentro: `47-nfc` (la reseña que se abre), `45-mesa` y `42n-cuatro` (las tarjetas de verdad). **Para otro rubro (la barbería):** copiar la carpeta, cambiar el guion, `Salon`/`MesaPuesta` por el local nuevo y el texto del neón. Previa en 40 s con `--scale=0.35`; el final tarda 1 min. Ojo al encuadrar: el video es vertical y a 3 m solo entra 1 m de ancho.

**SA2 "Si abriera una barbería" (13/11/2026), el segundo de la serie:** el guion de SA1 adaptado ("en cada espejo", "dónde cortarse el pelo", "el mejor corte de su vida", "antes de salir por la puerta", "corte por corte"). `src/videos/sa2/` (composición `sa2-reel` en la misma entrada `src/index-sa.ts`), voz `crudo-narrado.mjs sa2 colo`, 41 s. Reusa de SA1 la gente (`sa1/gente.tsx`, que ganó `barba`, la `capa` de barbería y los peinados `jopo` y `mal`), la tarjeta, lo 2D (`sa1/capas.tsx`, con los textos del rubro por props) y la fachada (`Calle` con `tema`: colores, toldo, vidriera, neón y `poste`). Lo propio está en `sa2/mundo.tsx`: `Barberia` (piso damero, azulejos, neón "Barber Shop", sillón de espera), `Estacion` (panel de madera, espejo redondo con aro de luz, mesada, `Sillon` de cuero rojo, cliente con capa y barbero) y `LOOKS_B`, `BARBEROS`, `ENOJADO_B` (al que le arruinaron el corte). La tarjeta va pegada al lado de cada espejo, vertical, igual que en la toma real `47-nfc`. **Para otro rubro:** copiar `sa2/`, cambiar el guion, el local (`mundo.tsx`), el `Tema` de la fachada y los textos (`BUENAS`, `MALA`, la búsqueda). **El local tiene que ser angosto** (paredes a 1,8 m del centro): con 2,5 m los espejos no entraban en la toma general.

**SA3 "Si tuviera que empezar un negocio de cero, vendería esto" (13/11/2026), la serie para la GUÍA en 2 x 1:** le habla al que quiere ganar plata, no al dueño. `src/videos/sa3/` con `crear(datos, version)`, composiciones `sa3-reel` ("Comentá GUÍA") y `sa3-anuncio` ("Tocá el botón de acá abajo") en `src/index-sa.ts`. Voz del reel `crudo-narrado.mjs sa3/reel colo`; la del anuncio, `node empalmar.mjs public/sa3/anuncio/colo public/sa3/reel/colo:0-7 public/gh/fin-anuncio/colo:1-1`. No tiene escenarios propios: monta por plano el bistró de SA1, la barbería de SA2, las dos fachadas (`Calle` con y sin `tema`) y la tarjeta sola sobre negro y dorado (`mundo` de cada `Plano`), y encima las tomas reales (`45-escritorio`, `47-nfc`, `10-plata`, `47-mostrador`) y las piezas de los GH (`Cuenta`, `EscenaCiudad` con `PuntosNegocios`, `GuiaWeb`, `CierreGuia`). Los números son los del G6 ya aprobados (menos de USD 7, se vende a 25 o 30, más de 700 en el primer mes). Sale el reel en `../Videos/Por subir/Instagram/` (solo reel de prueba, lleva la cuenta de lo que se gana) y el anuncio en `../Videos/Anuncios/Guía/SA3 …` (`utm_content` sa3; sin subir a Meta hasta que Pedro lo apruebe; falta la versión 4:5 del feed).

**"El trato · Día 1" (14/11/2026), idea de Pedro, serie nueva de orgánico (contar el proceso, sin vender):** la historia real del trato con su papá ("me dio hasta enero" para ganar USD 3.000 o sale a buscar trabajo), en español neutro, sin precio ni "comentá". Pidió personajes 2D con contorno negro adentro de un escenario 3D y la cámara siempre moviéndose. `src/videos/reto/` con **entrada propia** `src/index-reto.ts` (composición `reto-dia1`). Voz `MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs reto colo` (más lenta que los anuncios, ~600 créditos). **Guion rehecho el 15/11 con las palabras de Pedro** ("voy a la universidad y vivo con mis padres", "quiere que trabaje mientras estudio, para ganar experiencia", y de "lo voy a intentar con todo" salta a "Este es el día 1 de 47"; 33 s): salieron el recibo de sueldo, el reloj, el jefe del principio, "todo lo paga papá" y el reloj girando. Correcciones de ese día que valen para la serie: las tomas de personas un 20 a 32 % más abiertas (`GENERALES` y `MAS_LEJOS` en `camara()`), el subtítulo nunca encima de un personaje (en la casa cortada va en la losa, y 905), sin subtítulos mientras hay un cartel grande con manos, y las placas sin resplandor para que se lea el diseño. Piezas: `dibujo.tsx` (los recortes: `pintar` dibuja a cada personaje en un lienzo por cuadro con su `PoseD`, brazos, cara, cejas, boca, de espaldas, sentado; `Recorte` lo para en el 3D mirando a la cámara, con `region` cuerpo, busto o cara para que el primer plano salga nítido; el elenco `PEDRO` de buzo dorado, `PAPA`, `JEFE`, `AMIGOS`), `casa.tsx` (`Casa`, la casa de dos pisos cortada como casa de muñecas, abajo el comedor con el almanaque que vuela hasta enero y arriba el cuarto con las placas de verdad, el monitor, el reloj y la hoja de la meta con un casillero por día; `Oficina`, los cubículos), `capas.tsx` (lo 2D con el mismo contorno: `Etiqueta`, `Burbuja`, `Golpe`, `Apreton`, `Monedas`, `Marcador` del final) e `index.tsx` (`T` los momentos, `PLANOS` 27 tomas con `mov()`, que llega de golpe y sigue derivando; `casa()` y `oficina()` dicen quién está y cómo en cada toma). **Para el Día N:** copiar el guion, cambiar el `Marcador` (día, `de` 47, USD y la barra) y las tomas que cambien; la cruz de la hoja (`tachado`) pasa al casillero del día. El pelo colorado de Pedro y el aspecto del papá son supuestos (falta que Pedro diga cómo son). Sale en `../Videos/Por subir/TikTok/` e `Instagram/` ("El trato - Día 1"). Previa con `--scale=0.35`.

**"El trato · Día 1 (una toma)" (15/11/2026), la misma historia sin un solo corte:** Pedro aprobó la de cortes y pidió
otra donde "la cámara va recorriendo la habitación… se entiende que va moviéndose en un espacio 3D". `reto/toma.tsx`,
composición `reto-dia1-toma` en la misma entrada; misma voz y mismo guion (no gasta créditos). La cámara es una lista de
paradas (`CLAVES`: llega en el cuadro `f` saliendo `mov` cuadros antes, deriva de `p` a `p2`, y `arco` la saca por
afuera para no cruzar una pared ni a un personaje); `papa(f)`, `pedro(f)` y `casa(f)` dicen quién está y cómo en cada
cuadro (Pedro cambia de la mesa al escritorio mientras la cámara sube, y salta de la silla en "si llego"). La oficina,
que era otro escenario, es un globo de pensamiento con su propio lienzo 3D (`Pensamiento`, arriba de papá y después
arriba de Pedro en gris): en esas partes la cámara mira más arriba para dejarle lugar y los subtítulos van entre el
globo y las cabezas (y 1130). Sale como "El trato - Día 1 (una toma)". **Pedro eligió esta** (15/11) y está en iCloud como "El trato - Día 1".

**"El trato · Día 2" (15/11/2026), la estrategia para llegar a los 3.000, en una sola toma** (Pedro rechazó "te cuento
cómo empezó todo": cada capítulo es del reto, no de la historia del negocio; este explica cómo piensa llegar y por qué
eligió esto, "no voy a hacer trading, tampoco dropshipping, voy a apostar todo a algo que empecé hace casi dos meses")**:** `src/videos/reto2/`
(composición `reto-dia2` en la entrada de la serie), voz `MODELO=eleven_v4 TEMPO=1.15 PAUSA=0.42 node crudo-narrado.mjs
reto2 colo` (~250 créditos, 33,5 s; whisper se saltea "Con esto" en la pasada entera, oída aparte está). Pedro sacó la parte de
otros países y dejó "empecé a hacer anuncios en Instagram"; cuando habla de frente los subtítulos van arriba de la
cabeza (y 400), porque dorado sobre el buzo dorado no se lee. La serie es "día N de 47 de llegar a USD 3.000" (no "día N de mi negocio"): cada capítulo abre con el
contador real, cuenta una sola cosa y cierra con los días que quedan; lo que ya pasó se cuenta como pasado. Lo común
de la toma única quedó en `reto/toma-comun.tsx` (`crearCamara(CLAVES)`, `Camara`, `Ambiente`, `Globo`); el Día 1 sigue
con su copia. Lo nuevo está en `reto2/zona.tsx`: `Negocios` (la cuadra a la derecha de la casa, cuatro locales con
nombre inventado que se prenden dorados y la tarjeta gigante que les flota arriba), `VideoTikTok` (el video que vio:
un celular con TikTok y la toma real `crudos/47-nfc` adentro del globo, al 0,6 para que el toque caiga en "tocas") y las pantallas del monitor (`TX.diseno`, `web`, `anuncio`; `Casa` las elige con
`pantalla`). `Casa` también tiene `dia` (tacha los casilleros anteriores) y `Marcador`, `lleva`. El arranque y el cierre se cambiaron sin regenerar el cuerpo que Pedro aprobó: la frase nueva se
genera aparte con sus vecinas (`reto2/ini`, `reto2/fin`) y `empalmar.mjs` la pega (los comandos, arriba de
`reto2/index.tsx`; ~45 créditos cada vez). Lo que se tacha lleva `Cruz` (la cruz roja sola, sin cuadrado, que entra y
sale). **Ritmo (Pedro, 15/11, "vos te tenés que dar cuenta solo"):** nunca más de ~2 s de la misma toma
hablando; cada frase lleva su imagen (el número en verde con monedas en vez del subtítulo, ENERO marcado en la hoja,
el monitor con el gráfico de trading y la tienda de dropshipping tachados, las tarjetas en "algo que empecé") y lo que
ya dice el subtítulo no se repite en un cartel con la misma palabra: va una imagen. Una toma real adentro del video
va a velocidad real (`Freeze` en el último cuadro si sobra tiempo), nunca en cámara lenta. **Antes de subirlo:
poner en `LLEVA` la ganancia real desde el 15/11 y renderizar de nuevo** (15/11: USD 31, la cuenta de cada día está en `../el-trato.md`; la voz no dice el
número, así que no gasta créditos). En la calle la cámara apunta a y 1,2 y los subtítulos van a 1570, debajo de los
pies. Para el Día N: copiar `reto2/`, cambiar `DIA`, `LLEVA`, `QUEDAN`, el guion y las paradas. **Rehecho el 16/11/2026 con el gancho y el cierre fijos de la serie** (le fue mal en TikTok y YouTube; abría con 2 s de la casa de lejos): cuadro 0 con Pedro, "Tengo que ganar" de título y "USD 3.000" en verde ya puestos (sin subtítulos en esa frase), ENERO en la hoja, el papá con un golpe de cámara en "me manda", y recién ahí "Día 2 de 47" con el `Marcador` sobre la casa de afuera; cierra con "Quedan 46 días" y "¿Llego o no llego?" en grande. La voz del gancho y del cierre se generó aparte y se empalmó sobre el cuerpo aprobado (comandos arriba de `reto2/index.tsx`, ~330 créditos); **la frase fija del gancho para los otros días es `public/reto2/ini/colo:0-0`**. Queda 43,5 s.

**"El trato · Día 3" (17/11/2026), cómo salió a vender por su zona:** `src/videos/reto3/` (composición `reto-dia3`), copia de reto2. Voz, solo el cuerpo y el cierre (`crudo-narrado.mjs reto3/cuerpo colo`, ~530 caracteres) empalmado con la frase fija del gancho (comandos arriba de `reto3/index.tsx`). La cuadra con otros rubros sin tocar la del Día 2: `Negocios` acepta `lista` y `prefijo`, y `pintarCarteles(lista, prefijo)` pinta sus carteles (achica la letra si el nombre es largo). Lo nuevo: el dueño en la puerta del café, `Muestra` (la toma real `47-nfc` en un celular, sin nada de una app encima, con el toque en "apoya"), el 553 anotado y el +87 al mes (el caso real de la tienda, sin nombre), el contador hasta 97 y la vuelta al cuarto por arriba de los techos (`arco` alto). En la calle Pedro cambia de puerta mientras la cámara salta de vidriera en vidriera, así está en cada local cuando lo nombra. Para el Día N: copiar `reto3/`.

**"El trato · Día 4" (18/11/2026), cómo empezó a vender sin salir de su cuarto (contado de a poco: la web y los anuncios, sin Mercado Pago ni factura):** `src/videos/reto4/` (composición `reto-dia4`), copia de reto3 con las reglas del 17/11 (menos sonidos, uno por movimiento sin repetir dos seguidos; curvas de `movimiento.ts` en todo lo nuevo; una cosa grande a la vez, con la toma oscurecida y borrosa detrás; `medir-anuncio.mjs --volumen` al final). Voz `crudo-narrado.mjs reto4/cuerpo colo` (735 caracteres) empalmada con la frase fija. Lo nuevo, en `reto4/capas4.tsx`: `Mapa` (Argentina dibujada a mano con el contorno negro de la serie, Malvinas y Tierra del Fuego; el aro de "mi barrio" en Don Torcuato, los negocios que se prenden del barrio para afuera con estrellas, los pines de las provincias y la caja que viaja a Mendoza con el ✓), `Celu` (la cáscara de la Muestra con `entrada()`), `WebHoy` (la tienda grabada de hoy con `node captura-panel/tienda.mjs tira`, un celular muy alto así carga todo; baja de arriba a la galería de clientes), `Anuncio` (los anuncios de verdad #67 y "Dos restaurantes" con "coloznfc · Publicidad" arriba) y `Compu` (desde "la web sola no alcanza": la computadora de Pedro sale de la pantalla del monitor de la casa y vuelve a entrar ahí; adentro, la tienda en la compu con `node captura-panel/tienda.mjs compu` y "Visitas hoy 0", y el Administrador de anuncios recreado: "Nueva campaña" → Ventas, el público que se prende, el paso de los videos de donde salen los dos celulares, y la lista con "Lanzamiento" que se prende en "prendí"; con cursor, clics y zoom a lo que hay que leer). **La primera versión ponía la web como un local "MI WEB" en la cuadra y Pedro la rechazó (18/11: "no tiene ningún sentido… debería mostrar la computadora con la web"): las cosas se muestran como son, no con un objeto inventado que las represente.** Whisper oye "la aprendí" en "la prendí" (se dicen igual) y se saltea "los videos que te aparecen como publicidad" en la pasada entera (oída aparte, está). Para el Día N: copiar `reto4/`.

**"El trato · Día 5" (19/11/2026), qué pasó cuando prendió la campaña:** `src/videos/reto5/` (composición `reto-dia5`), copia de reto4. Pedro pidió (19/11) "súper visual": ninguna toma más de ~1,5 s, la cámara que se acerca y se aleja y cambio de escena en cada frase. Por eso lo del medio son escenas 2D seguidas, cada una adentro de un `Plano` (`reto5/capas5.tsx`: entra de costado o con zoom, tiene su propia cámara con `claves` de zoom y corrimiento, deriva sola y sale), con la toma 3D atrás oscurecida y siempre viajando. Piezas: `Compu5` (la campaña que se prende con el cursor y la web con las visitas que suben de 0 a 429, los clics reales del 20 al 25/10), el `Mapa` de reto4, `CeluLargo` (una web dibujada con la gente que mira y se va, y la lupa que busca el botón de comprar al final), `Ticket` (el envío de $9.000 marcado, tachado y el sello GRATIS), `CeluHoy` (la tienda de verdad en el celu con la barra de Comprar fija: `node captura-panel/tienda.mjs celu`, con la franja de los medios de pago borrosa), `Pedidos` (las notificaciones con los rubros de los pedidos web, sin nombres; la cuadra se prende dorada con cada una), `Roas` (el 2,6 y las dos columnas, $1 de anuncios contra $2,6 de ventas), `Baja` (la barra que baja USD 38 y el comprobante del monotributo PAGADO) y `Explota` (el reel de los dos QR del 31/10 con las vistas que suben y la explosión; el número no se ve). Los insignias "1" y "2" atan las dos cosas que frenaban la compra con su escena. Voz 700 caracteres, whisper la oyó entera (también "ROAS", dicho "roas"). **Para los próximos (Pedro, 19/11): otro escenario.** Siempre fue la casa a la izquierda, la cuadra a la derecha y lo demás vacío: armar uno nuevo en vez de repetir ese.

## El gancho: los primeros 3 segundos (Pedro, 12/11/2026, regla para todos los videos)

"Es lo más importante. Los primeros segundos de cada video." El GH2 arrancaba con `rev/r1-cierra` (una caja que se
cierra, la placa no se veía) y 3,3 s de `Comentarios` (el celu entero, chiquito, scrolleando): "2 clips malos, la gente
se fue". Antes de entregar cualquier video:
- **Cuadro 0:** las placas nítidas, grandes y derechas (es la portada). Buenas para abrir: `crudos/45-mesa` (desde 0,
  la mesa llena de placas de colores), `crudos/42n-cuatro` (desde 2 s, la Google negra al medio), `crudos/45-paradas`.
- **Un clip de ~1 s por pedazo de frase** (3 o 4 clips en los primeros 3 s), cada uno mostrando lo que dice la voz.
- **Nada chico ni que scrollee:** `Comentarios` en el arranque va con `zoom={1.6}` y ~1 s; una pantalla, con zoom.
- **Si el título ya dice la frase, sin subtítulos** en ese rato (`V.subtitulos([0, …])`), así no tapan las placas.
- **Revisión:** render de 0 a 8 s a escala 0,5 (`--frames=0-239 --scale=0.5`) y hoja a 4 cuadros por segundo; mirar
  si en el cuadro 0 se entiende qué es y si algún clip dura más de 1,3 s o queda quieto.
El GH2 rehecho así (12/11/2026) es el modelo: `src/videos/gh2/index.tsx`.

## Lo que vende, medido en Meta (17/11/2026)

Todos los anuncios desde que existen (las dos cuentas), cruzados con cada video medido con ffmpeg. Lo más firme es el
G3 voz Pedro (9.343 impresiones); lo demás tiene pocas y se confirma con lo que venga. "Llega al 25%" = impresiones que
vieron un cuarto del video.
- **Precio y promesa escritos en el cuadro 0, sobre las placas.** El G3 ("Por USD 27 te enseño a fabricar y vender
  estas tarjetas" sobre la mesa llena) se llevó 6 de las 11 ventas de la guía que Meta le atribuye a un anuncio. El G3
  voz Pedro, 4 ventas, 42 inicios de pago, el 21% llega al 25% y el 8% al final.
- **Mismo guion, gancho más rápido = más gente.** El G3 rehecho con cortes de ~1 s (7/11) contra el viejo: llega al 25%
  el 23% contra el 16%, al final el 9,2% contra el 4,5% y tocan el link el 4,7% contra el 3,7%.
- **Sin placa al arrancar, no vende.** G7 (abre con el globo, 0 cortes en 3 s): $15.500, el 2,3% toca el link (el peor)
  y nadie llegó al pago. "Dos restaurantes · guía" (todo 3D): $12.200, 2,2% y nadie llegó al pago.
- **Más corto.** El G3 voz Pedro dura 30,7 s y una toma cada 1,4 s. Los de 35 a 46 s tienen entre 3% y 4,7% que llega
  al final; el más largo (GL2, 46 s), cero inicios de pago en pesos.
- **Volumen.** Los de la guía salieron entre -15,3 y -16,1 LUFS (los de dueños, -14): la voz se normaliza pero la
  mezcla final no. Desde ahora cada anuncio nuevo pasa por `node medir-anuncio.mjs "<video>" --volumen`, que lo deja
  en -14 sin tocar la imagen. Los que ya están en Meta no se tocan (se suben de nuevo y aprenden de cero).

**Antes de entregar un anuncio:** `node medir-anuncio.mjs "<video>"`. Avisa si dura más de 32 s, si hay menos de 3
cortes en los primeros 3 s, si las tomas pasan de 1,6 s o si el volumen no está en -14. Una animación continua (3D)
o una toma en cámara rápida da 0 cortes y igual tiene movimiento (Pedro, 19/11/2026: "eso llama la atención por más
que no haya cortes"): ahí el ritmo se mira en la hoja de cuadros.

## Movimiento (de Motion Architect, 17/11/2026)

Reglas de animadores buenos (repo `Hainrixz/motion-architect`, licencia MIT), para lo **nuevo** (lo aprobado no se
toca). Las curvas y ayudas están en `src/coloz/movimiento.ts` (`CURVA`, `TIEMPO`, `entrada`, `salida`, `escalonado`,
`enPantalla`).
- **Nada aparece de la nada.** Nunca escala 0: entra desde 0,95 con opacidad, sube 16 a 40 px y se desenfoca 4 a 8 px
  al empezar (`entrada()`).
- **Curvas.** Entra o aparece con `CURVA.entrada` (rápido y frena). Se mueve dentro del cuadro con `CURVA.mover`. Se va
  con `CURVA.salida`, y la salida dura el 70% de la entrada. Nunca `Easing.in` para algo que entra (la cámara 3D
  acelerando hacia un corte sí puede). Lineal solo para lo constante (un contador, una rotación).
- **Una sola cosa grande se mueve a la vez.** Lo demás espera quieto. El ojo sigue al movimiento: lo primero que se
  mueve es lo primero que se lee.
- **Escalonado.** Palabras cada ~0,12 s, tarjetas o placas cada ~0,25 s. El orden de entrada es el orden de lectura.
- **Carteles y títulos** quedan quietos como mínimo 1 s + 0,1 s por letra (`enPantalla`). Los subtítulos siguen la voz.
- **Números que cambian** (USD 800, contadores) con `fontVariantNumeric: 'tabular-nums'`, así no bailan de ancho.
  Títulos grandes con `letterSpacing` de -0,02em a -0,04em.
- **Rebote** (`Easing.back`, springs con poco damping) solo en algo chico y una vez; más de un rebote se ve barato.
- **Sonidos:** uno por momento importante (aparece la placa, el precio, el cierre), no uno por cada cosa que se mueve.

## Un video nuevo, paso a paso

1. Pedro deja el video unido, sin texto ni música, en `../material/` (carpeta fuera de git: pesa mucho).
2. Versión liviana para editar (1080 × 1920, 30 fps):
   `ffmpeg -i "../material/<archivo>" -vf "scale=1080:1920,fps=30" -c:v libx264 -crf 18 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k public/crudos/NN.mp4`
3. `node transcribir.mjs NN` → `public/subs/NN.json`, una entrada por palabra con sus tiempos. Corregir a mano
   tildes, mayúsculas y nombres (TikTok, NFC). Las comas, los puntos y los dos puntos no se ven; los signos de
   pregunta sí.
   Después, **`node alinear.mjs NN`**: busca las pausas en el audio y hace que la palabra que sigue a cada pausa
   aparezca cuando vuelve la voz (lista qué pausas usó: mirarla). Los zooms y sonidos van sobre los tiempos ya
   alineados.
   **Los tiempos salen de DTW desde el 7/10/2026.** En el #05, con los tiempos comunes de Whisper, diez segundos
   seguidos quedaron hasta 1,2 s adelantados y Pedro lo vio con el video ya hecho ("los subtítulos y la voz
   desfasados"); el alineador viejo no lo arreglaba porque una voz mejorada casi no tiene silencios. Ahora cada
   palabra termina en su tiempo DTW y las pausas se buscan contra el volumen de la propia voz. **Si igual un tramo
   se ve corrido:** recortar ese pedazo del audio, medirlo aparte (`whisper-cli -dtw large.v3.turbo -ojf`) y
   comprobarlo contra el audio: las eses ("sesión", "así", la "ll" de "llegó") se ven como energía aguda y marcan
   dónde está cada palabra. Al mover palabras, mover también los efectos del plan atados a ellas, y mirar que los
   carteles queden agrupados como antes (`junto`).
4. Ver el video sin gastar tokens de más: cortes con `select='gt(scene,0.25)',showinfo` y **una sola** hoja de
   cuadros con `tile`.
5. Copiar `src/videos/v01.ts` como `vNN.ts` y armar el plan: tomas de cámara, sonidos, textos y palabras doradas
   (una por cartel, como mucho). Sumarlo a `VIDEOS` en `src/Root.tsx`.
6. `npx tsc -p .` y después `npx remotion render src/index.ts vNN "../Videos/Por subir/TikTok/NN Título.mp4"`, y la versión de
   Instagram con `node instagram.mjs "../Videos/Por subir/TikTok/NN Título.mp4"` (la misma edición con un 2 % de zoom y un toque de
   brillo, para que sean dos archivos; Pedro, 7/11/2026). **Los videos terminados van solo a `../Videos/`** (ver
   `../CLAUDE.md` → `Videos/`); a iCloud recién cuando Pedro dice que va.
   Tarda ~1,5 min cada 25 s de video. Pedro lo mira y manda todos los cambios juntos.
   **El video tiene que salir en `yuv420p` / bt709** (ya está en `remotion.config.ts`): en `yuvj420p` iCloud Fotos lo
   rechaza por "tipo de archivo" y Pedro no lo puede pasar al celu (2/10/2026). Chequear con
   `ffprobe -show_entries stream=pix_fmt`; si sale mal, pasarlo por ffmpeg (`format=yuv420p`, `-brand mp42`).
   Para tocar tiempos mirando, `npm run estudio` abre la vista previa en el navegador.

**Si lo importante se ve chico** (una pantalla filmada, como la web en el monitor del #31B): hacer el crudo en el tamaño original del video en vez de 1080 × 1920 y entrar con zoom; el video se ajusta solo a la pantalla y el zoom no se ve blando. **En una pantalla filmada, mirar la barra del navegador:** en el #31B se desenfocó la fila de marcadores (íconos de los servicios) con `tapar-marcadores-04.mjs`, que también hace el corte y el crudo.

## La plantilla (`src/coloz/`)

- `Subtitulos` (pedido de Pedro 30/9/2026: "pam, pam, pam"): **una palabra por cartel, en MAYÚSCULA, en pantalla solo
  mientras se dice** (en una pausa de más de 0,25 s se va). Una palabra de menos de 0,13 s se une a la siguiente, y
  `"junto": true` en el JSON la pega a la anterior ("TARJETAS NFC"). Inter Tight 800 blanca con borde negro, entrada
  seca de 3-4 cuadros; la clave en dorado `#DDA850`, más grande y con un rebote chico. Centro a 1420 px de 1920
  (`subsY` lo cambia): abajo del producto y arriba de los textos de TikTok. **Si en una escena abajo hay algo
  importante (un dedo señalando, el producto), en esa escena van arriba** con `subsAlturas` (en el #1: y 250, arriba
  del TikTok que señala; más arriba está la barra de TikTok).
  **Cuando van arriba (Pedro, 5/10/2026, #31B):** pegados al borde se pisan con las pestañas de TikTok ("Para ti",
  "Siguiendo"). Van más chicos (`subsEscala: 0.8`) y lo más abajo que se pueda, **justo arriba de lo que se
  muestra** (en el #31B, y 430, arriba del monitor). Solo en una toma en la que él señala algo van a 250-260.
- `Camara`: `suave` (zoom lento toda la toma), `golpe` (salta y se queda: palabras fuertes, "zoom out" si va de
  más a menos), `entrada` (llega de más cerca con desenfoque: en cada corte, con un whoosh) y `latigazo` (entra de
  costado, como un paneo rápido: con el whip; `lado` dice de dónde). **Un video hecho con fotos** (el #05): cada foto
  lleva un zoom lento, y los cortes alternan entrada, latigazo y golpe, cada uno con su sonido.
  **Un paneo con el zoom puesto** (`focoHasta`, 12/10/2026, #08): en una toma `suave` el foco viaja de `foco` a
  `focoHasta`, y la cámara pasa de una cosa a otra sin alejarse. Para una foto quieta con dos productos (pedido de
  Pedro): tres tomas seguidas, zoom a la de la izquierda, paneo a la de la derecha con el mismo zoom y vuelta al
  encuadre entero. Si la foto dura poco, dejar el último cuadro quieto un segundo más en el crudo.
- `Iconos` (`iconos` en el plan, 12/10/2026, #08): un emoji que salta mientras se dice una palabra. Para una lista
  dicha de corrido (rubros, por ejemplo), uno por palabra, arriba del subtítulo. No lleva sonido.
- **Dónde van los subtítulos (Pedro, 12/10/2026, #08):** "en lugares donde no tapen las cosas que estoy
  mostrando, pero relativamente centrados: ni muy arriba ni muy abajo". En un video con muchas tomas distintas
  no hay una altura que sirva para todas: van en **la franja libre más cercana al centro de cada escena**
  (`subsAlturas`), justo arriba o justo abajo de lo que se muestra. Mirar cada escena en una hoja de cuadros **con
  los subtítulos puestos**: en la primera prueba del #08 quedaron arriba de los exhibidores en dos escenas, porque
  la altura se había calculado sobre una miniatura.
- `Sonidos`: los de `public/sfx/`, bajados de `@remotion/sfx`. Volumen 0,3-0,6: nunca más fuerte que la voz.
  - De edición: whoosh y whip (cortes), mouse-click (el celu toca la placa), ding (se abre la reseña), switch (aparece
    un texto), shutter-modern, page-turn.
  - **Para qué va cada uno** (video de referencia de @eduardo.lloreda, 30/9/2026): **fahhh** para llamar la atención,
    magic reveal para revelar algo (el de Mixkit no le gustó a Pedro: "raro, no es el del video"; no hay otro todavía), **zoom** (woosh grave, "Air zoom vacuum") para el zoom in y el zoom out,
    **chasquido** (finger snap) para cambiar de plano, **obturador** + **transicion** juntos para una transición
    "cinematográfica" (stinger). También: woosh-grave (woosh con eco).
  - **A Pedro no le gusta `switch`** ("el ruido del botón"): no usarlo. El woosh `zoom` en un corte con zoom sí le gustó, pero **el mismo sonido en dos cortes seguidos le resulta repetitivo**: no repetir un sonido de transición en cortes consecutivos. Tampoco dejar un corte sin sonido ("queda vacío"). Si hay duda entre sonidos, renderizar clips cortos de ese momento (`--frames=`) en `../material/opciones/` y que Pedro elija: en el #1 eligió `whip` (latigazo) para el segundo corte.
    Todos de Mixkit (licencia libre para videos), salvo el chasquido, recortado del video de referencia.
  - De meme, para los momentos graciosos ("farmear aura", video de referencia que mandó Pedro el 30/9/2026):
    vine-boom (dato fuerte), record-scratch ("pará, pará"), bruh, omg-hell-nah, spongebob-fail y
    price-is-right-fail (sale mal), anime-wow y oh-my-god-vine (sorpresa), dramatic-boomer (drama), yippee (festejo),
    bone-crack (golpe), nelly-ahh. **Uno o dos por video**: si todo es meme, nada pega. El `fah` corto lo borró
    Pedro porque no le gustaba (confirmado el 12/10/2026): el que le gusta es `fahhh`, el largo.
  - Sacados del video de referencia (30/9/2026): fahhh (el largo), gato (grito), oof, tun (golpe seco), crisis
    (trompeta dramática), among-us, aah.
  - Del video "Efectos de sonido virales" (30/9/2026): **punch** (trompada), **cha-ching** (caja registradora: plata,
    precios, una venta), **shocking** (sorpresa dramática), **rizz** y **core** (de meme). Fahhh, vine boom, bruh y ding
    de ese video ya estaban.
- **Fahhh:** va **justo en el corte** en que se revela algo (en el #31B, al pasar a la web), no un rato después.
- **Carteles de aclaración** ("Envío gratis en los packs"): a Pedro no le gustan, no ponerlos; si hace falta aclarar
  algo, va en la descripción o en el comentario fijado. El del link, sobrio (`titulo`), no `cartel` con emoji arriba
  ("medio raro").
- `Textos`: `serie` (la pastilla de arriba, "Cómo armé mi negocio · Parte N"; **en el #1 Pedro la hizo sacar para
  poner ahí los subtítulos: preguntarle antes de usarla**), `cartel` (el llamado del final),
  `credito` (el @ del video ajeno). Entre `*asteriscos*` va en dorado. Para Instagram, los sobrios (sin giro ni
  rebote, con `y` para la altura): `titulo` (la pregunta del arranque) y `cierre` (la frase final con la firma
  "COLOZ NFC").
- `Gancho` (`gancho` en el plan, 6/10/2026): el título del arranque, con la letra de los subtítulos. Cada renglón
  cae cuando Pedro lo dice. **Dura solo la primera foto** (Pedro, 6/10/2026: lo corrigió cuando seguía una toma más):
  se va con el primer corte y ahí arrancan los subtítulos, abajo (`subsDesde`). El primer
  renglón va en el cuadro 0: es lo que se ve al pasar el video y sirve de portada.
- **Títulos con dos tipografías** (`par` en el gancho, 8/10/2026; referencia: @fabian.mov, "si combinás así tus
  tipografías"): un renglón chico y fino arriba y una palabra enorme y pesada abajo (tres o cuatro veces más grande),
  pegados, en el tercio de arriba, sin borde y entrando con desenfoque. **El primer intento Pedro lo rechazó**
  ("quedan como el orto: es ponerlas en mayúsculas y agrandarlas un poquito"): no alcanza con cambiar la letra de
  los renglones de siempre. Lo que hace el estilo: letra **alta y angosta** en los renglones grandes, **cada uno con
  el tamaño que lo hace ocupar el mismo ancho** (quedan de alturas distintas y el bloque cierra parejo, ~910 px), la
  chica **manuscrita, torcida y montada** sobre el de abajo, y la parte de arriba de la toma oscurecida (lo hace
  solo). Eso es `par: 'bloque'` (Shadows Into Light + League Gothic); `cursiva` y `serif` quedaron del primer
  intento, sin rehacer. Los renglones `chico` van en la fina. Rinde con renglones cortos: con frases largas la
  letra queda chica. **Solo letras gratuitas** (en `public/fonts/`): las pagas del video (Moara, Balboa, Tempting,
  Sans Uber) no se usan. Los subtítulos palabra por palabra no cambian. **Falta que Pedro lo apruebe:** la prueba
  sobre el #05 está en `../material/opciones/gancho-nuevo.mp4` y `.jpg`, y en `Root.tsx` la composición
  `gancho-bloque` (borrarla cuando decida).
- `Marcador` (`marcador`, 6/10/2026), para un día de ventas: una pastilla arriba con una casilla por local, como
  una tanda de penales. Cada resultado (tilde verde, cruz roja, raya gris de "no se pudo") cae grande en el medio y
  vuela a su casilla; una casilla `extra`, separada, es una venta que no es de un local (la de internet). El texto
  de la izquierda cambia con `rotulos`. Solo resultados reales. **Va a 430 px del borde** (Pedro, 7/10/2026: a 215 lo
  tapaban las pestañas de TikTok y tuvo que borrar el video). Si en una toma los subtítulos van arriba, quedan
  debajo de la pastilla (y 610) y el resultado grande de esa casilla baja con `y` (810).
- `GuiaTikTok` (7/10/2026): franjas rojas que marcan dónde TikTok tapa el video (pestañas de arriba, botones de la
  derecha, usuario y descripción abajo). **Solo se ven en el estudio, nunca en el render** (comprobado: el cuadro
  sale idéntico con y sin la guía). **Nada importante adentro de una franja.** Las medidas están en
  `src/coloz/zonas.ts`, sacadas el 7/10/2026 de una captura de "Para ti" del iPhone de Pedro
  (`../material/referencia-tiktok-para-ti.png`, 1179 × 2556). En px de 1080 × 1920:
  - **Arriba, hasta 300:** las pestañas (terminan en 270).
  - **Costados, 55 de cada lado:** TikTok estira el video hasta su barra de abajo y recorta los bordes.
  - **Derecha, de x 900 en adelante, entre y 885 y 1895:** perfil, me gusta, comentarios, guardar, compartir y disco.
  - **Abajo, desde 1725:** usuario y descripción.
  **Centrado (Pedro, 31/10/2026, #54: "TikTok detecta cuando está torcido y no lo hace viral"):** las animaciones
  van alrededor de x 540, no corridas a la izquierda (del #07 al #65 casi todos usan x 490: se centran cuando se
  rehaga cada uno). Abajo de y 885, todo lo que se mueve queda entre x 180 y 900; arriba puede ir más ancho (de 70 a
  1010). Anillos y ondas que crecen se apagan antes de x 900. Para revisarlo: hoja de cuadros con las franjas
  dibujadas (`drawbox` sobre la previa a 270 × 480: x 225, y 221 a 474, arriba 75, abajo 431) y la línea del medio.
  Lo filmado va como está; si la toma tiene un tramo con el producto al medio, se usa ese.
  Lo que ya lo respeta solo: `Marcador` (430), `Gancho` (320) y, al lado de los botones, los subtítulos y los
  `titulo`/`cierre` se angostan a 700 (`anchoLibre`). **Lo que no:** `serie` (190) y los `titulo` y `cronometro` sin
  `y` (270) caen en las pestañas; en un video nuevo, mirarlos en el estudio contra la guía y bajarlos a 320 o más.
- `PantallaSegura` (18/10/2026, #42 y #43): **toda pantalla de celu dibujada a 1080 × 1920** (el panel, un chat, NFC
  Tools, una captura) va adentro, achicada a 2/3 y enmarcada entre las pestañas y los botones de TikTok (x 180 a 900,
  y 285 a 1565), con los subtítulos debajo en `SUBS_PANTALLA` (1645) para que no pisen lo que se toca. A pantalla
  completa se veía espectacular en la compu, pero en TikTok los botones tapaban los números y los botones del panel.
  Lo filmado sigue a pantalla completa.
  **Obligatorio desde la primera versión** (Pedro, 19/10/2026: "no tiene que volver a pasar"): el #42 a pantalla
  completa hizo 244 vistas en un día y resubido con `PantallaSegura`, unas 2.000 en un par de horas.
- `Imagenes` (`imagenes` en el plan, 10/10/2026, #06): una captura que cae como una notificación del celu (la
  transferencia recibida), con la caja registradora y el pulso verde. Ancho 970 (lo que TikTok no recorta) y arriba
  de y 885, para que no la pisen los botones. **Los datos de un cliente se tapan en el archivo**, que va en
  `public/crudos/` (no sube a GitHub). Sobre letra de 36 px un desenfoque común todavía se leía: ese renglón se
  achica 16 veces y se vuelve a agrandar (está en `crudo-06.mjs`). Mirar siempre el renglón ampliado antes de usarla.
- `Clima`: `grises` (la toma pierde el color cuando lo rechazan, hasta el corte) y `destellos` (pulso verde en una
  venta, rojo en un rechazo, blanco para el flash de una foto).
- `Cronometro` (`cronometro` en el plan, 2/10/2026): cuenta **el tiempo real del video** entre `desde` y `hasta` y
  queda clavado en dorado. El renglón de arriba dice el paso que se ve (`pasos`, se numeran solos) y al frenar,
  `fin`. Nunca acelerar el video ni tocar los tiempos para que dé un número más lindo: `desde` es el cuadro en que el
  celu lee la placa (aparece el aviso de NFC) y `hasta` el toque en "Publicar". Buscarlos con una hoja de cuadros a
  30 fps de esos dos momentos.
- **Etiqueta de un envío (`tapar-etiqueta.mjs`, 3/10/2026):** en un video de despacho se leen el nombre y la
  dirección del cliente y los de Pedro. **Mirar siempre si en el crudo se lee algo así.** A Pedro no le sirve un
  rectángulo borroso encima ("tapa todo el paquete, no se ve nada"): se desenfocan **solo los renglones impresos**.
  El video de Pedro va a `public/crudos/NN-original.mp4` y
  `node tapar-etiqueta.mjs NN "desde-hasta@x,y,ancho,alto" …` escribe `public/crudos/NN.mp4` (un tramo por cada
  rato en que se ve la etiqueta; la zona es donde buscarla, sin cosas blancas más grandes: el cielo, una pared).
  Sigue sola a la etiqueta cuadro por cuadro, aunque la tape una mano. Avisa en qué cuadros no la encontró: mirar
  esos (suelen ser los movidos, que no se leen) y unos recortes a tamaño real antes de entregar. El comando de
  cada video queda anotado arriba de su `vNN.ts`. Lo que se ve en una pantalla (la app, un link) lo decide Pedro:
  en el #15B lo dejó a la vista.
- **Zonas fijas (`tapar-zonas.mjs`, 6/10/2026):** para fotos y tomas con el celu quieto. Desenfoca contornos que no
  se mueven: el cartel con el nombre de un local que no dio permiso (sobre todo si lo rechazó), una patente, una
  cara al borde, una pantalla con datos o con trabajo, la barra del navegador. Cada zona es
  `"desde-hasta@x,y x,y x,y x,y"`; con cuatro puntos sigue un cartel inclinado. Un cartel de letra grande necesita
  la fuerza por defecto (40). Ojo con lo finito: una fila de marcadores mide 10 px; la zona tiene que tener
  30 px o más de alto o el borde esfumado la deja a medio tapar. Mirar siempre un recorte a tamaño real después.
- **El crudo de un video con varias cosas para tapar** se arma con un script propio (`crudo-05.mjs`): base → zonas
  fijas → etiqueta. Ahí queda escrito qué se tapó y por qué.
- **Si Pedro pide que las tomas las una Claude** (el #06, 10/10/2026: dijo el orden y cuáles recortar): un
  `crudo-NN.mjs` con la lista de tomas (archivo, desde qué segundo, cuántos cuadros) que las pasa a 1080 × 1920 y
  30 fps, las une y después tapa las zonas. **Las tomas van mudas** (`volumenVoz: 0` y `[]` de subtítulos): Pedro
  lo da por obvio ("la idea era solo unir todo, sacarle el sonido a todos los videos y editarlos"). En el #06 la
  primera versión dejó lo que él decía en una toma, con subtítulos, y bajó el ruido del auto: no lo quería, y
  tampoco que se le pregunte. El sonido del video es la voz en off que graba después y los efectos.
  Antes de armarlo: una hoja de cuadros de todo.
  Si una toma sube a un monitor y entra la barra del navegador, la cámara con el foco abajo (`foco: [50, 100]`) la
  deja fuera de cuadro; igual se desenfoca en el crudo, por si después cambia el zoom.
- **Mejorar la voz de Pedro** (`crudo-05.mjs`, 6/10/2026): se saca el grave que no es voz y el ruido de fondo, un
  poco más de presencia, compresión suave y se lleva a -14 LUFS. No cambia el tono ni las ganas con que habló: eso
  solo se arregla grabando de nuevo. Claude no escucha el resultado: lo confirma Pedro.
- **Voz de CapCut (Valentino, desde 3/10/2026):** Pedro tiene CapCut Pro. La voz la pone él sobre **su proyecto**
  (no sobre un render de Claude), exporta solo con la voz y lo deja en `../material/`; los subtítulos los hace
  Claude con esa voz (los automáticos de CapCut no tienen la palabra dorada ni caen con los sonidos). Las frases
  se le dan cortadas a la medida de cada toma (~3,3 palabras por segundo: usa a Valentino a velocidad 1,5), en una página para el celu con botón
  de copiar (ej. `../voz-despacho.html`). Mientras falta la voz se puede adelantar cámara, sonidos de los cortes,
  cartel y desenfoques (`NN-sin-voz.mp4`); si después no cambian los cortes, solo se reemplaza el crudo.
- **Encuadre para el feed de Instagram:** el feed recorta el reel a 4:5 y la grilla del perfil a 3:4. Lo importante
  va entre y 285 y 1635. Un video sin voz va con `volumenVoz: 0` y `[]` de subtítulos en `Root.tsx`.

## Un video con animación (el #07, "Dos heladerías en la misma cuadra", 12/10/2026)

Primer video que no sale de un crudo filmado: hasta el segundo 34 es animación (un mapa, fichas y una lista con
el aspecto de Google Maps) y después van tomas sueltas de Pedro. **No usa `VideoColoz`:** tiene su componente en
`src/videos/v07/` (`index.tsx` con la línea de tiempo, `Mapa.tsx`, `Ficha.tsx`, `Lista.tsx`) y su renglón propio
en `Root.tsx`. Subtítulos, sonidos, textos, cámara de las tomas y la guía de TikTok son los de la plantilla.

- **Todo lo de `public/crudos/` lo arma `node crudo-07.mjs`** (`voz`, `tomas`, `ficha`, o todo junto).
- **La voz vino en audios sueltos** (nueve notas de voz de WhatsApp, en `../material/07/`). El script les saca el
  silencio de las puntas, los une en el orden y con el aire que se le diga (`ORDEN`) y mejora la voz como en el
  #05. Como son sueltos, **se pueden reordenar sin regrabar**: acá la pregunta pasó del segundo 13 al 3. Sale
  `07-voz.wav` (lo que suena) y `07.mp4`, solo sonido, que es lo que leen `transcribir.mjs` y `alinear.mjs`.
- **Una voz grabada por WhatsApp** (Pedro: "la escucho media mal"). Medido con `astats` y por bandas: picos
  recortados y mucho grave (de 1 a 3 kHz, 11 dB menos que en los medios). La limpieza de `crudo-07.mjs` repara
  los picos (`adeclip`), saca grave y sube la zona donde se entienden las palabras. Es lo que se puede hacer acá
  sin escuchar. Para mejorarla de verdad, un mejorador de voz: el script deja la unión sin tocar en
  `../material/07/voz-para-mejorar.wav` y, si Pedro deja al lado `voz-mejorada.wav` (o `.mp3` / `.m4a`), usa esa
  sin la limpieza. Dura lo mismo: no hay que tocar subtítulos ni animación.
- **Sin vacíos (Pedro, 12/10/2026: "hay un vacío incómodo, como para que deslice el video; hay que estar hablando
  todo el tiempo").** En la primera versión, entre dos audios quedaba hasta 1,1 s: al aire que se les ponía se le
  sumaba la respiración de antes de hablar y la cola de después, que venían adentro de cada audio. Ahora
  `pedazos()` corta cada audio justo en la voz (por volumen, comparado con el de la propia voz) y acorta a 0,34 s
  las pausas de adentro. **Entre una frase y la siguiente: 0,2 a 0,35 s**, no más. Dos cuidados que costaron un
  intento cada uno: dejar 160 ms antes del primer golpe de voz, porque una primera sílaba suave ("En-tonces",
  "Es") no llega al volumen de la voz y se la comía; y contar como voz lo dicho bajito, porque si no una frase
  suave quedaba como "pausa" y se le cortaba un pedazo. Después de unir, mirar la lista de pausas (palabra por
  palabra, con los tiempos de `subs/07.json`).
- **Un reloj para que el que mira adivine (idea de Pedro, 12/10/2026).** Después de la pregunta, tres segundos sin
  voz con las dos opciones a la vista, un reloj de aguja que da una vuelta con el tic cada vez más seguido, y al
  volver arriba chicharra y destello rojo; la voz vuelve 0,3 s después. **Sin números** (la primera versión
  contaba 3, 2, 1 y Pedro pidió "el de las agujas": arranca arriba, gira hacia la derecha y cuando vuelve se
  terminó; lo recorrido queda pintado y el último segundo va en rojo). `Reloj` en `index.tsx`; el silencio se pone en la voz
  (`ORDEN` en `crudo-07.mjs`) y el reloj se cuenta hacia atrás desde la palabra que sigue. Va donde irían los
  subtítulos, que en ese rato no hay. **Tres segundos y no más.** Los sonidos `tic` y `chicharra` no existían: se
  arman con ffmpeg (`node crudo-07.mjs sonidos`) y quedan en `public/sfx/` para otros videos.
- **Los tiempos de la animación no están escritos: salen de las palabras.** En `index.tsx`, `T` dice cuándo pasa
  cada cosa con `dice('palabra', vez)` y `termina(...)`, que leen `public/subs/07.json`. Si cambia la voz o una
  pausa: `node crudo-07.mjs voz`, `node transcribir.mjs 07`, `node alinear.mjs 07`, corregir "necesitas" →
  "necesitás" en el JSON, y render. Si la transcripción sale con otra palabra, el render avisa cuál falta. Lo que
  depende de una toma (cuándo aparece "Thanks for your post") va atado al corte de esa toma, no a una palabra.
- **En una comparación, los datos van a la vista desde el primer momento y quietos** (Pedro, 12/10/2026). La
  primera versión mostraba las fichas con "(?)" y las estrellas subiendo de a poco: "ahí no puede pensar la gente
  cuál vende más". No esconder ni animar el dato que el que mira necesita para pensar la respuesta; lo que se
  anima es el énfasis, cuando la voz lo dice. **Rojo el que pierde, verde el que gana** (no dorado).
- **Datos de Google Maps: siempre inventados** (Pedro, 12/10/2026). Nombres, estrellas, reseñas y opiniones se
  escriben en el código; las fichas dicen "Ejemplo". De la captura real solo se recortan las partes que no dicen
  nada del local (botones, "Heladería", "Abierto", la fila de "Cómo llegar"). Medidas y colores de la ficha: en
  `Ficha.tsx`, tomados de la captura (1179 px de ancho).
- **El mapa se dibuja, no se recorta.** Se probó borrarle a la captura los nombres, los pines y los puntajes y
  rellenar los huecos: quedan manchas grandes, porque los carteles tapan media pantalla. `Mapa.tsx` hace una
  grilla de calles con los colores de la captura; se le puede hacer cualquier zoom sin que se ablande.
- **Una captura de pantalla con datos de terceros en una toma** (el celu abriendo una reseña): se lee el nombre
  del local y el de la persona. Con el celu en la mano la zona se corre: `tapar-zonas.mjs` con **una zona por
  tramo de 0,2 a 0,5 s** (`ZONAS` en `crudo-07.mjs`), medidas sobre una hoja de cuadros ampliada con una grilla
  (`drawgrid`). Dejar unos 15 px de más hacia arriba: el borde esfumado deja a medio tapar lo que queda justo.
- **Lo importante, lejos de los botones de TikTok.** En las tomas del celu, la pantalla quedaba en x > 900, debajo
  del corazón y los comentarios: el zoom de la cámara con `foco: [100, 62]` la trae hacia el medio.
- **Capas:** un elemento con `zIndex` adentro de un `AbsoluteFill` pasa por encima de lo que se dibuja después
  (los pines tapaban las fichas). El contenedor lleva `isolation: 'isolate'`.
- **Para revisar sin gastar de más:** un render a mitad de tamaño (`--scale=0.5`) y hojas de 12 cuadros con la
  hora escrita. El render final tarda varios minutos: mandarlo en segundo plano.
- Para procesar imágenes hay Python con Pillow en la compu de escritorio (no hay numpy ni OpenCV), con
  `python -E -P` (con `-I` no encuentra Pillow).

## Referencia: "Dos restaurantes, misma cuadra" (@impulsepages, 4/11/2026)

En `../material/referencias/Web para posicionar en Google (de otro, para aprender).mov` (grabación de pantalla, 47 s;
al grabarlo, 993 me gusta, 71 comentarios, 819 compartidos y 1.118 guardados). Vende páginas web a restaurantes. Pedro:
"podemos hacerlo exactamente igual, cambiando la solución". Es el formato del #07 (las heladerías), que fue de lo mejor
que tuvimos con dueños (29.101 vistas, 188 compartidos).
- **Todo en 3D, maqueta isométrica de día** (tonos beige y gris, low poly, gente y autos chiquitos) con la cámara que
  nunca corta: baja de la ciudad a la cuadra, entra al local, sube de nuevo. Solo 3 cortes en 47 s (al teléfono, a la
  noche, al final). Lo que no es ciudad va encima: un teléfono con Google y la web, globos de chat, una tarjeta de
  puntos, la notificación de la reseña, las llamadas perdidas del otro.
- **El gancho, 0 a 8 s:** "Dos restaurantes. Misma cuadra. Misma comida. Mismos precios. Pero solo uno está siempre
  lleno. ¿Por qué?" Cada frase tiene su imagen (las etiquetas Resto 1 y Resto 2, el mismo plato arriba de cada uno, el
  mismo precio) y el lleno se prende. "Tiene un sistema" y la cámara entra.
- **El cuerpo:** cada frase suma una función nueva (Google, la web, reservar en dos toques, la IA que contesta, los
  puntos, la reseña al irse), una imagen por frase. **El cierre:** "¿Y el otro? Ni aparece en Google" (llamadas
  perdidas, "sin sitio web" en rojo), el logo que se escribe, "¿Cuál de los dos querés ser?" y "Comentá WEB y te
  contamos más" en una píldora dorada.
- **Los textos:** arriba, negros y muy gruesos sobre una niebla blanca, palabra por palabra (cada una entra borrosa y
  se enfoca) y la palabra clave con resaltador amarillo. Voz de hombre tranquila, de corrido.
- **Por qué rinde:** el dueño se ve en uno de los dos y se lo manda a otro dueño (por eso tantos compartidos y
  guardados), y la pregunta del final lo obliga a elegir.

## El video "Dos restaurantes" (5/11/2026): cómo está armado, escena por escena

Lo que salió de la referencia de arriba. `../Videos/Por subir/Instagram/Dos restaurantes (reel).mp4` (los anuncios, en `../Videos/Anuncios/`), 45 s, 1080 × 1920, sin música. Pedro lo
vio ("está bueno") y sigue con el feedback: **cuando nombre algo del video, buscarlo en esta tabla** y tocar la pieza que
dice. Es un reel (termina en "Comentá NFC", lo contesta ManyChat); después va una versión para la campaña de dueños con
otro final.

**La voz:** el guion de Pedro tal cual en `src/videos/dosresto/guion.json` (cada nota = un texto de arriba: `mostrar` es
lo que se lee, `decir` lo que dice la voz). Martín Álvarez (Eleven v4) con "NFC" acelerado 1,5 veces (Pedro: "lo dice
muy lento") y los silencios de más de 0,38 s achicados. Queda en `public/dosresto/martin/voz.wav` y `datos.json` (en
`dichas`, cada palabra dicha con su tiempo). Para rehacerla: cambiar `guion.json`, borrar `out/dosresto-martin.mp3` y
`RAPIDO="nfc=1.5" PAUSA=0.38 MODELO=eleven_v4 node crudo-narrado.mjs dosresto martin` (~700 créditos). Whisper oyó
"celo" en vez de "celu": que Pedro lo confirme. **Todos los tiempos salen de las palabras** (`T` en `index.tsx`, con
`dice(nota, palabra)`): si cambia la voz, todo se acomoda solo; si cambia una palabra, cambiar su `dice`.

| Segundo | Lo que dice | Lo que se ve | Dónde se cambia |
|---|---|---|---|
| 0 a 7,6 | "Dos restaurantes… siempre lleno" | La ciudad de lejos que se va acercando. Carteles grises "Resto 1" y "Resto 2". En "cuadra", la línea punteada amarilla por la vereda de uno a otro. En "comida", un plato arriba de cada uno. En "precios", "$ 15.000" al lado de cada toldo. En "solo", la ciudad se pone gris. En "uno", el Resto 2 prende las vidrieras, su cartel se pone dorado y llega la cola (9 personas) | cámara: `CLAVES`; carteles: `Etiqueta`; línea: `LineaCuadra`; platos: `IconoPlato`/`Plato`; precio: `Chip`; gris: `estado()`; cola: `Cola` |
| 7,6 a 8,1 | "¿Por qué?" | La cámara se acerca al Resto 2: toldo rojo y blanco, cartel "RESTO 2", la cola | `CLAVES` (`T.porque`) |
| 8,1 a 11 | "Tiene una tarjeta NFC de reseñas de Google" | El local se abre como maqueta (el piso de arriba sube y se borra; frente y costado se vuelven transparentes). Adentro: barra, estantes con botellas, 9 mesas con gente sentada, 2 mozos, la cajera, la clienta de rosa y la placa negra de 11 × 11 cm **a escala** (`public/dosresto/placa-negra.jpg`, la de American Cotton) acostada sobre la mesada, en la esquina de la caja, con las letras hacia el cliente (Pedro, 6/11). En "NFC", brilla y aparece "✦ Tarjeta NFC" | corte: `estado().corte` y `Resto`; adentro: `Interior` (`MESAS`); placa: `Placa` y `MOSTRADOR`; pastilla: `PastillaOro` |
| 11 a 19 | "Cuando alguien busca dónde comer en Google… más reseñas y mejor valoración" | Sube el celular (la ciudad detrás borrosa). Escribe "restaurante cerca de mí", mapa con dos pines y "EJEMPLO". Resto 2: 4,8 (1.248), con fotos de platos. Resto 1: 3,9 (37), sin fotos. Óvalo dorado en "aparece", "(1.248)" resaltado en "reseñas", "4,8" resaltado en "mejor" | `PantallaGoogle` y `FichaLocal` en `pantallas.tsx`; el marco: `Telefono` |
| 19 a 22,6 | "¿Cómo las junta? Cuando un cliente paga, le piden la reseña" | El mostrador de cerca. En "paga", la clienta levanta el brazo y aparece "✓ Pago aprobado". En "piden", el globito de la cajera "¿Nos dejás una reseña? ⭐" | `Globo` y `Chip` en `index.tsx`; la clienta y la cajera: `Persona` en `Interior` |
| 22,6 a 26,5 | "¿Y cómo la deja? Solo apoya el celu en la placa y se le abre" | La cámara apunta a la placa, baja sobre ella y en "solo" entra la toma real de American Cotton (`crudos/47-nfc.mp4`): la mano apoya el celu, el aviso del NFC, se abre la reseña. Pedro, 6/11: el exhibidor 3D estaba fuera de escala y el celu 3D atravesaba la mesada | `TomaReal` y `TOMA` en `index.tsx`; cámara: `CLAVES` con `EXH` |
| 26,5 a 29 | "para dejar la reseña. Cinco segundos." | Sube el celular (`TEL2`, la toma queda borrosa detrás) con la reseña de Google: "Martina", 5 estrellas que se llenan, escribe "¡Riquísimo todo! Volvemos seguro.", toca Publicar y aparece "¡Reseña publicada!" | `PantallaResena` |
| 29 a 33 | "Cero esfuerzo para el cliente. Infinitos beneficios para el negocio." | La cámara sube sobre la cuadra (el Resto 2 abierto, la ciudad gris). Aparecen 8 globitos de reseñas con 5 estrellas y el cartel "Resto 2 ★ 4,8 · 1.248", que sube de a 2 con cada globito | `RESENAS` (texto y lugar de cada uno) |
| 33 a 37,4 | "¿Y el otro? Sus clientes se van contentos y nadie le deja la reseña." | La cámara va al Resto 1, todo gris. Salen 3 clientes con globitos ("¡Qué rico todo! 😋", "Todo bárbaro 👌", "¡Gracias, chau!"). En "nadie", la ficha arriba: "Resto 1 · 3,9 (37) · 0 reseñas nuevas" | salen: `Salen`/`posSale`; textos: `SALEN_DICEN`; ficha: `FichaOtro` |
| 37,4 a 45 | "Coloz NFC. ¿Cuál de los dos querés ser? Comentá NFC y te paso los precios." | La cámara sube a toda la cuadra, vuelve el color y el Resto 2 se cierra. Logo CZ dorado y "Coloz NFC", que se escribe. Después "¿cuál de los dos querés ser?". Al final, el logo arriba, la píldora dorada "Comentá NFC", "y te paso los precios." y papelitos dorados; 2,4 s quieto | `Logo`, `Comenta`, `Confeti` en `capas.tsx` |

**Las cuatro versiones (6/11/2026, Pedro: "lo cuadriplicás y le cambiás el final para cada campaña").** El mismo
video con otro pedido al final, en la píldora dorada "Tocá el botón de abajo" (los anuncios llevan el botón):
| Composición | Archivo en `../material/` | El final |
|---|---|---|
| `dosresto` | `Dos restaurantes.mp4` (el reel) | "¿Cuál de los dos querés ser? Comentá NFC y te paso los precios." |
| `dosresto-venta` | `Dos restaurantes - anuncio duenos.mp4` (campaña de dueños) | "¿Cuál de los dos querés ser? Tocá el botón de abajo y pedí la tuya." |
| `dosresto-reventa` | `Dos restaurantes - anuncio reventa.mp4` | "Cada negocio de tu zona quiere ser el Resto 2. Tocá el botón de abajo y empezá a revenderlas." |
| `dosresto-guia` | `Dos restaurantes - anuncio guia.mp4` (otros países) | "Cada negocio de tu ciudad quiere ser el Resto 2. Y en tu país esto todavía no explotó. Tocá el botón de abajo y te enseño a fabricarlas." Además dice "apoya el celular en la tarjeta" y el precio es "$$" |
El cuerpo es la toma que aprobó Pedro; los finales son tomas cortas de Martín (`src/videos/dosresto/fin-*/guion.json` y
`guia-tarjeta/`, cada una con la frase de antes para que la entonación siga) y `empalmar.mjs` las pega con la misma
pausa de 0,38 s (los comandos, arriba de `empalmar.mjs`; las voces quedan en `public/dosresto/<versión>/`). En el código
es `armar(version)` al final de `index.tsx`: la píldora es lo de la última nota hasta la "y", y lo de abajo, desde ahí.

**Los textos de arriba** (`Titulares`): negros, Poppins 700, palabra por palabra con desenfoque, uno o dos renglones, y
la palabra clave con resaltador amarillo (`GRUPOS` en `index.tsx` dice cuál: cuadra, lleno, NFC, Google, arriba,
reseñas, reseña, placa, reseña, 5, 0, infinitos, contentos, nadie). El velo blanco de arriba es `Niebla`.
**Sonidos** (bajitos, `Sonidos` en `index.tsx`, `[frame, archivo, volumen]`): pop corto en carteles y globitos (el pip es un tono de 1,5 s que no se apaga y sonaba como un pitido en todo el video, Pedro 6/11), ding cuando
se prende el Resto 2, en la reseña publicada y en "Comentá NFC", whoosh y whip en los movimientos y los celulares, tic
mientras escribe en Google, cha-ching al pagar, whoosh al entrar la toma, pop cuando el NFC lee, tun en "nadie".

**Los archivos** (`src/videos/dosresto/`):
- `mundo.ts`: la ciudad (colores `PALETA`, edificios con ventanas, las plazas, los árboles verdes y violetas, las calles y sendas) y el gris (`GRIS`).
- `restos.tsx`: los dos restaurantes (`Resto`, el corte), el interior, el exhibidor con el celu y las ondas, la gente (`Persona`), los que caminan, los autos, la cola y los que salen del Resto 1.
- `escena.tsx`: el lienzo 3D, el sol (sigue a la cámara) y lo que cambia por frame (`EstadoEscena`).
- `camara.ts`: cada pose es a dónde mira, a qué distancia, de qué lado y de qué altura; `proyectar` pega lo 2D a un punto de la ciudad.
- `capas.tsx`: todo lo 2D (textos, carteles, platos, globitos, pastilla dorada, línea, logo, cierre, papelitos).
- `pantallas.tsx`: los celulares (Google, la reseña) y la ficha del Resto 1.
- `index.tsx`: los momentos (`T`), la cámara (`CLAVES`), el estado, los textos, las reseñas, los sonidos y el orden de las capas.

**Revisar y sacar:** versión chica entera en 35 s con
`npx remotion render src/index-reels.ts dosresto out/dosresto/previa.mp4 --gl=angle --scale=0.25` y hojas de cuadros con
ffmpeg; un cuadro con `npx remotion still src/index-reels.ts dosresto out/dosresto/s.jpg --frame=N --gl=angle --scale=0.5`
(frame = segundo × 30 + 4). El final, en 1 min 20:
`npx remotion render src/index-reels.ts dosresto "../Videos/Por subir/Instagram/Dos restaurantes (reel).mp4" --gl=angle`.
**Lo técnico que costó:** la letra de los carteles y la foto del exhibidor se cargan antes de armar la escena
(`prepararFotos`), si no salen vacías en el primer cuadro de cada tanda; nada de `useLoader` (con Suspense se colgaba el
render); el gris es un uniform en el shader de cada material (`mate()`), así el Resto 2 queda en color.

## "Dos heladerías 3D" (7/11/2026): el #07 con la maqueta de "Dos restaurantes"

Pedro: "misma idea, mismo guion, con las animaciones 3D". Si rinde, la idea es repetirlo con cada rubro (acuarios,
pizzerías…) para que cada dueño se vea en el video. `src/videos/helad3d/`, composiciones `helad3d` y `helad3d-ig`
(Instagram: la picada del principio y el giro del reloj desde el otro lado). Salen en
`../Videos/Por subir/TikTok/Dos heladerías 3D.mp4` (su voz grabada, el gancho de `ig`) y en `../Videos/Por subir/Instagram/` la de la voz
  clonada, con y sin la adivinanza ("Dos heladerías Adivina" y "Dos heladerías sin adivina", la prueba del 7/11).
- **La voz:** las nueve notas de Pedro del #07 (`crudos/07-voz.wav`) al 1,1, con el silencio del reloj igual (3,3 s):
  `node crudo-helad3d.mjs` deja `public/helad3d/voz.wav` y `datos.json` (los renglones de arriba, `CORTES`). Sin frase
  de cierre en la voz: el "Comentá NFC" del final va solo en pantalla (si graba "Comentá NFC y te paso los precios", se
  suma como nota 24).
- **Lo que se comparte con "Dos restaurantes":** la ciudad (`mundo.ts`), la gente y los autos (`restos.tsx`), la cámara
  (`camara.ts`), los textos de arriba, globitos, etiquetas, logo y cierre (`capas.tsx`) y el marco del celular.
- **Lo propio:** `heladerias.tsx` (las dos heladerías en el lugar de los restaurantes, Monteluna 4,9 · 23 a la
  izquierda y Brisamar 4,3 · 600 a la derecha, con toldo de su color, cucurucho gigante en el techo, vitrina con los
  sabores, heladero, mesitas, mostrador con la placa, la cola y el turista), `capas.tsx` (las fichas con "EJEMPLO", el
  reloj, la lista de Google achicada (`RankingGoogle`), la placa grande que gira, con el QR de ejemplo a coloznfc.com), `pantallas.tsx` (la
  búsqueda "heladería" con Monteluna novena y la reseña) e `index.tsx` (los momentos `T`, la cámara `CLAVES`, el
  estado por frame, los sonidos).
- **Para otro rubro:** cambiar en `heladerias.tsx` el local (fachada, vitrina, cartel) y en `index.tsx` los nombres,
  los números y las opiniones; la voz nueva con su `crudo-*.mjs` y los `dice(nota, palabra)` de `T`. Los textos de
  arriba van en y 300 (no 168 como en "Dos restaurantes": ahí los tapan las pestañas de TikTok) y el celular al 86 %.
- **Capas:** lo pegado a la ciudad (`EnLaCiudad`, zIndex 1) va debajo de todo lo demás, que está en un `AbsoluteFill`
  con zIndex 2 (si no, un cartel de la ciudad se dibuja encima del celular).
- **Correcciones de Pedro (7/11/2026):** "hay que mostrar cómo el pibito va a la heladería que tiene más reseñas" y
  la vista desde arriba con pines para "más abajo en Google" no se entendía. Ahora en "simplemente está perdiendo…"
  el turista camina mirando el celu y se suma a la cola de Brisamar (que sale de la puerta hacia el medio de la cuadra),
  y arriba va la búsqueda achicada: Brisamar fija en el 1 y Monteluna en rojo, que baja del 10 al 14 cada vez que se le
  mete otra heladería arriba, con la flecha roja en "abajo". Una escena desde arriba con pines, para explicar un
  puesto en Google, no se entiende: mejor la lista misma, chiquita, sobre lo que pasa en la calle.
- **La prueba con la voz clonada de Pedro (7/11/2026, Pedro: "si me gusta, le mandamos con mi voz clonada para todos
  los demás").** El mismo guion en `src/videos/helad3d/guion.json`, con `colo` en Eleven v4: 776 caracteres gastaron
  **310 créditos** (el v4 cobra menos de un crédito por letra). `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node
  crudo-narrado.mjs helad3d colo` y después `node crudo-helad3d.mjs colo` (el silencio del reloj y los números). El clon
  habla más lento que Pedro: al 1,1 el video duraba 6 s más, por eso va al 1,2 (cambiar el TEMPO no gasta: reusa el mp3
  de `out/`). Whisper lo oyó entero y con "tenés". Composición `helad3d-colo`, sale en
  `../Videos/Por subir/Instagram/Dos heladerías Adivina.mp4`. `armar(ig, datos, voz, sinAdivina)` arma cualquier versión. La de
  "sin adivina" es `helad3d-colo-sin` recortada de `node crudo-helad3d.mjs cortes` (se apagan la frase de arriba, las
  fichas, la línea, el reloj y su sonido para que no quede nada a medias después del corte).
- Render: `npx remotion render src/index-reels.ts helad3d-colo "../Videos/Por subir/Instagram/Dos heladerías Adivina.mp4" --gl=angle`
  (1 min); la previa a 0,5 tarda 45 s.

## "Dos acuarios 3D" (7/11/2026) y cómo se hace otro rubro con el kit

El segundo de la serie "dos locales en la misma cuadra" (Pedro: si las heladerías andan, uno por rubro; los acuarios
primero porque el mayorista de peces amigo de su papá se lo puede mandar a cientos de acuarios). `src/videos/acuario3d/`,
composiciones `acuario3d` (TikTok; Instagram sale con `instagram.mjs`), `acuario3d-wa` (para el mayorista por WhatsApp:
termina en "Entrá a coloznfc.com y pedí la tuya") y `acuario3d-sin` (sin la adivinanza, por si gana en la prueba).
Salen en `../Videos/Por subir/TikTok`, `Instagram` y `WhatsApp`. 50 s, la voz clonada de Pedro, que ahora también dice
el pedido del final ("Comentá NFC y te paso los precios"); el logo entra cuando termina "el negocio" y la píldora
cuando la voz pide.
- **Otro rubro, paso a paso:**
  1. El guion en `src/videos/<id>/guion.json`, **con las mismas 24 frases que las heladerías** (las mismas ideas en el
     mismo orden) más el pedido del final como frase 25; los números con `igual` ("18" → "dieciocho") y "NFC" como
     "ene efe ce". Para el final de WhatsApp, otra carpeta (`<id>-wa`) con el mismo guion y otra última frase.
  2. `node crudo-rubro.mjs <id>` (la voz al 1,2, el reloj de 3,34 s y los números; ~350 créditos; si el mp3 está en
     `out/` no gasta), lo mismo con `<id>-wa`, y `node crudo-rubro.mjs final <id> <id>-wa` (la de WhatsApp con el
     mismo cuerpo). Revisar con whisper la pasada entera y aparte cada frase que suene rara.
  3. El local en 3D (`acuario3d/acuarios.tsx`: fachada con el corte como la heladería, el ícono gigante del techo, el
     interior con lo del rubro donde iban la vitrina, las mesas y el mostrador, así sirven las mismas tomas) y su
     `escena.tsx`.
  4. El `index.tsx`: sale de `../helad3d/index.tsx` con un script que cambia nombres, números, textos y las palabras
     de cada momento (`T`), como hizo `hacer_acuario.py` (en el scratchpad de ese día; el resultado es `acuario3d/index.tsx`).
     La ficha, la búsqueda, la lista achicada y la reseña reciben el rubro por props (`categoria`, `b`, `r`).
- **Lo que costó:** el pez gigante del techo quedaba pegado al logo del final: se va mientras está el celu de la reseña.

## El motor de "dos locales" (`src/videos/kit3d/`) y los videos por rubro (7/11/2026)

Desde las farmacias, cada rubro es una configuración: `kit3d/local.tsx` (la fachada con el corte, el toldo, el cartel,
las mesitas de la vereda y el ícono del techo; `crearLocal({Interior, Icono, vidrio, vereda, casa})`),
`kit3d/escena.tsx` (la ciudad, los dos locales, las colas, el que llega, la gente y los autos; `crearEscena`) y
`kit3d/motor.tsx` (todo el video: la cámara, los tiempos por palabra, las fichas, el reloj, la búsqueda, la lista que
baja, la placa, la toma real, la reseña y el final; `armarRubro(rubro, ig, datos, voz, final, sinAdivina)`). Cada
carpeta de rubro tiene su `guion.json`, su local en 3D (`Interior` e `Icono`), el dibujito de la búsqueda y un
`index.tsx` con el `Rubro` (nombres, números, palabras de la voz, textos, búsqueda, reseña). Los acuarios se pasaron al
motor y salen idénticos (comparado cuadro por cuadro).
- **Hechos:** `acuario3d` (pez gigante, peceras), `farmacia3d` (cruz verde de neón, estanterías con cajitas, góndolas
  abiertas al frente con la placa arriba), `pizzeria3d` (porción gigante, horno a leña con fuego, mesas a cuadros; el
  giro del 5,0 queda para una parte 2) y `servicio3d`.
- **`servicio3d`, "Dos plomeros", es distinto** (Pedro: "el de servicios es diferente"): los oficios no tienen local.
  No usa el motor sino su propio `index.tsx` (la misma estructura): dos camionetas con su nombre y una llave inglesa
  gigante (solo en el gancho y la adivinanza; de cerca molesta), dos casas (el local del kit con `casa: true`, sin
  toldo ni cartel) con cocina: en una Ramos arregla la pileta y después le muestra la tarjeta al cliente. La señora del
  caño roto vive en el cuarto piso del edificio del medio (Pedro, 7/11): `mundo.ts` saltea ese lote
  (`armarCiudad(saltear)`) y `EdificioMedio` (objetos.tsx) lo dibuja igual, con el frente del cuarto piso aparte que se
  borra al subir la cámara (gotas, charco y la señora con el teléfono). Plomería Ya arranca en la esquina derecha y en
  "más abajo en Google" maneja un poco hasta el edificio del medio; después vuelve a Ramos. "Es esto": la tarjeta de
  54 × 86 de `ventas/disenos-sistema/moldes/Tarjeta 54x86` ("Acercá tu celular") con un QR de ejemplo a coloznfc.com
  (`public/servicio3d/tarjeta.jpg`, Pedro: "sin QR se ve rara"; del mismo tamaño y a la misma altura que el círculo del
  NFC, como el molde). En el toque la mano de Ramos agarra la tarjeta desde arriba (el brazo entra de arriba a la
  derecha) y el celu del cliente entra de punta al NFC (Pedro, 7/11). El toque es 2D (`ToqueTarjeta`): no hay toma real de la tarjeta. Cierra con "Comentá NFC y te
  cuento cómo" (todavía no hay precio de la tarjeta). Los plomeros van delante de su camioneta: atrás los tapa.
- **Las ideas de Claude (7/11/2026, a la madrugada, en `../Videos/Por subir/Ideas de Claude`):** con el motor,
  `barberia3d` (poste que gira, sillones, espejos; las placas "en cada espejo" con `tomaMesas`, la toma de las mesas
  que se cambia por rubro), `veterinaria3d` (el que busca es un vecino al que se le enferma el perro: `crearEscena({perro:
  true})` y `kit3d/perro.tsx`; la cola con perros y más corta con `cola: [6, 8]`; `palabras.llega` cuando la nota 7 no
  dice "llega"), `parrilla3d` (brasas, chorizos, tira, humo y el choripán gigante), `gimnasio3d` (cintas de correr con
  la placa en el tablero, el profe corrigiendo, la mancuerna gigante) y `cafeteria3d` (cafetera con vapor, medialunas,
  la taza gigante). Oficios: `electricista3d` con la escena de los plomeros armada para cualquier oficio
  (`crearEscenaOficio(uno, dos)` y `oficio: 'electricista'`: el rayo en la camioneta, la lámpara colgante sobre la isla
  con Ramos en la escalera y el apagón del cuarto piso). Formatos nuevos: `pordentro` (CSS 3D con el archivo de la
  imprenta: la placa que se desarma en capas, el chip con su antena, la placa transparente con el campo del celu, el QR
  y el esquema del sistema que cuenta cada uso) y `bodegon` (el caso real con las fotos de la instalación y los números
  de verdad del Historial; sin el nombre del pueblo en la voz porque no se puede confirmar cómo lo pronuncia).
  Después, `hamburguesa3d` (la plancha y la hamburguesa gigante), `cinco` ("¿A cuál entrarías?": la maqueta con las
  pizzerías del kit y su propia cámara; las reseñas de "muchos lo digan" salen solo de los clientes que están en el
  local) e `historia` (la voz clonada con las tomas de `public/crudos`; `3993-prueba.mp4` sale de IMG_3993 de iCloud,
  del segundo 6 al 24 al doble, y no va a git).
  Nombres inventados: nunca uno de una cadena real (se cambiaron Megatlon, CrossFit y Café Martínez, Mostaza).
- Todos salen en `../Videos/Por subir/TikTok` e `Instagram` (`instagram.mjs`) y tienen su `-sin` para la versión sin
  adivinanza (salvo los plomeros).

## Referencia: tipografías y títulos (@fabian.mov, "Storytelling en Reels · Parte 6")

Video que mandó Pedro el 8/10/2026 para aprender de él ("están buenísimas las cosas que dice y las que muestra").
Mirado entero: audio y 48 cuadros. El archivo: `A:\Descargas\v1c044g50000d9seo4nog65v2pqbskb0.MP4` (74 s).

**Las seis combinaciones, para qué sirve cada una (lo dice él) y con qué letra gratuita se hace:**

| Chica + grande | Qué transmite | Ideal para | Gratuitas |
|---|---|---|---|
| Athelas + Moara (serif fina + bloque) | elegancia y fuerza | títulos con personalidad, dinámicos | EB Garamond + Anton |
| Tempting + Inter (cursiva + sans limpia) | estética, sofisticación, claridad | lo prolijo y elegante | una cursiva caligráfica + Inter Tight |
| ID Grotesk + Times (grotesca + serif) | editorial, contemporáneo | toque de cine, cualquier historia | Inter Tight + Times New Roman |
| Shadow Light + Balboa (a mano + alta) | fuerza y dinamismo | el día a día, la calle | Shadows Into Light + League Gothic (`par: 'bloque'`) |
| Archivo + Abril (sans + serif de contraste) | elegancia y aventura | destacar palabras clave | Archivo + Abril Fatface |
| Arial Bold + Sans Uber (sans + ultra pesada) | máximo impacto | lectura rápida, un dato fuerte | Archivo + Archivo Black |

Para Coloz: **TikTok**, la cuarta y la sexta (fuerza, impacto); **Instagram**, la tercera y la quinta (editorial).

**Cómo arma cada título (se repite en las seis):**
- La palabra grande ocupa el 75 a 85% del ancho; la chica mide un cuarto o un quinto. Una o dos palabras por
  renglón, nunca una frase. Si hay dos renglones grandes ("SANS / UBER"), casi pegados.
- **La chica cambia de lugar según el par:** centrada arriba, montada sobre el borde de la grande ("tempting") o
  metida en un hueco de la grande, a la derecha ("ID Grotesk" al lado de la T de "Times"). No va siempre igual.
- **Entra primero la chica y unos 0,3 s después la grande**, las dos desenfocadas y con un resplandor blanco que se
  apaga al enfocar. Todo en menos de un segundo. Después el título queda quieto.
- **Va en el tercio de arriba y la persona queda justo debajo:** la cabeza o la mano tapan el pie de la palabra
  grande (el texto queda *detrás* de él: da profundidad). Y **él mira o señala el título**: la mirada lleva el ojo.
- Fondo liso de un color fuerte con los bordes más oscuros, letra blanca (negra sobre blanco), sin borde.
- Mientras el título está quieto, **la toma cambia dos o tres veces** (otra pose, otro encuadre): el texto ordena y
  la imagen mueve.
- Una pastilla chica y fija, abajo, dice qué se está viendo.

**Lo demás que hace el video:**
- **Gancho (3,5 s), hablando a cámara:** los subtítulos ya van con dos letras. La frase clave en mayúscula alta y
  amarilla con resplandor, en dos renglones del mismo ancho (el segundo más grande); el remate ("te lo
  agradecerán"), chico, blanco y manuscrito, debajo. Primero arriba de la cabeza, después a la altura del pecho.
- **Tarjeta de la serie (2 s):** flash blanco, él recortado sobre un fondo diseñado, "Storytelling en REELS" con el
  "en" manuscrito y chico, y "Parte 6." abajo. Misma tarjeta en toda la serie.
- **Un ícono que salta arriba de la cabeza** para ilustrar una frase (un hongo pixelado en "siguiente nivel").
- **Cada punto de la lista cambia el color del fondo:** el corte de color avisa que empezó otra cosa.
- **Cada punto dura 8 a 10 s y tiene la misma forma:** el nombre, qué transmite, para qué sirve.
- **Cierre:** "SÍGUEME" con la misma letra del gancho. Abre y cierra igual.

**Para grabar pensando en esto (decírselo a Pedro al planear un video):** dejar aire arriba del producto o de la
cabeza para el título, fondo tranquilo en esa parte, y mirar o señalar hacia donde va a ir el texto.

**Todavía no está en el editor:** el resplandor al entrar, la chica en otro lugar que no sea centrada, el texto
detrás de la persona (hay que recortarla), la tarjeta de serie y la pastilla de abajo.

## Instalación en una compu nueva (todo lo que hace falta)

Si Pedro pide "dejá listo el editor de videos", hacer estos pasos en orden y comprobar cada uno. Nada de esto
viaja con el clon de GitHub. Lista revisada el 10/10/2026 contra la compu de escritorio, que es donde se edita.

1. **Node** (acá anda con la 24): `node -v`. Si falta, instalarlo (`winget install OpenJS.NodeJS.LTS`).
2. **ffmpeg y ffprobe en el PATH.** Los llaman directo `transcribir.mjs`, `alinear.mjs`, `crudo-05.mjs` y los
   `tapar-*.mjs`, y con ffmpeg se pasa cada crudo a 1080 × 1920. Sin esto no anda nada de lo anterior.
   `winget install Gyan.FFmpeg` (la "full build"; en la de escritorio es la 8.1.1), abrir una terminal nueva y
   comprobar con `ffmpeg -version` y `ffprobe -version`.
3. **Paquetes:** `npm i` en esta carpeta (`contenido/editor`). Trae Remotion (va en la 4.0.532, ver abajo).
4. **Whisper:** `node instalar-whisper.mjs` (baja Whisper 1.7.6 y el modelo `large-v3-turbo`, ~1,6 GB, que entiende
   el rioplatense; hacerlo con buen wifi). **La 1.5.5 no anda con ese modelo.** En Windows el instalador deja los
   programas en `whisper.cpp/Release`: moverlos a `whisper.cpp/build/bin`, que es donde los busca `transcribir.mjs`.
   Tiene que quedar `whisper.cpp/ggml-large-v3-turbo.bin` y los `.exe` en `whisper.cpp/build/bin`.
5. **El material, a mano** (no está en GitHub): `contenido/material/` (clips, capturas y los videos ya editados) y
   `contenido/editor/public/crudos/` (los crudos ya pasados a 1080 × 1920). Para seguir un video empezado hacen
   falta su crudo y su material; para uno nuevo alcanza con lo que Pedro grabe.
6. **De dónde llega lo nuevo del celu:** iCloud Drive → carpeta "Coloz NFC". En la de escritorio es
   `A:\Escritorio\iCloudDrive\Coloz NFC`; en otra compu, la carpeta de iCloud Drive de esa compu (iCloud para
   Windows con la cuenta de Pedro) o, si no está, que Pedro pase los archivos como pueda. Preguntarle la ruta.
7. **Probar:** `npm run estudio` tiene que abrir el navegador con los videos. El primer `npm run exportar` baja solo
   el navegador que usa Remotion para sacar el video (una vez, unos 100 MB).

No hacen falta claves ni cuentas: todo corre en la compu. La voz de CapCut la pone Pedro en su CapCut Pro.
Remotion es gratis para Pedro (persona o empresa de hasta 3 empleados).

**Remotion va en la 4.0.532 (7/10/2026).** La 4.0.531 salió fallada: el render andaba, pero `npm run estudio` abría el
navegador con `{"err":"getRenderQueue is not a function"}` (un archivo del paquete venía vacío). Al subir de versión,
los seis paquetes de Remotion van siempre en la misma, y no en una que salió ese mismo día. En la otra compu, después
del `git pull`: `npm i`.

## Videos animados para la voz de Valentino (desde el #09, 13/10/2026)

Pedro pidió (13/10/2026) que Claude arme videos enteros con poco o nada de material filmado, como el #07, y que él
solo les ponga la voz de Valentino en CapCut. **La voz va antes del armado final** (la animación cuelga de las
palabras), pero no hace falta esperarla para armar el video: se arma con tiempos estimados y, cuando llega el
audio, se engancha solo.

- **El guion:** `guiones/NN.txt`. Lo que dice la voz, tal cual. `[pausa 3.3]` es un silencio (el reloj de una
  adivinanza) y `300{trescientas}` muestra "300" en los subtítulos y calcula la duración con lo que se dice.
- **`node sintetizar.mjs NN`** escribe `public/subs/NN.json` con los tiempos que tendría Valentino. El ritmo se
  midió en el #08: 3,1 palabras por segundo contando pausas (53 ms por letra; 0,27 s en una coma, 0,43 en un punto,
  0,56 después de una pregunta). Cada palabra lleva `"sintetico": true`.
- **Cada video tiene su carpeta** (`src/videos/vNN/index.tsx`) y su renglón en `Root.tsx`. Como en el #07, **ningún
  tiempo está escrito**: `lector()` de `src/coloz/guion.ts` da `dice('palabra', vez)` y `termina(...)`.
- **Las piezas se comparten** en `src/coloz/escena.tsx`: `Fondo`, `TituloGancho` (el título del cuadro 0),
  `FichaLocal` (la ficha de Google Maps con cualquier rubro; siempre dice "EJEMPLO"), `RelojAdivina` y `ticsReloj`,
  `Rotulo`, `Etiqueta` (tilde verde o cruz roja), `Encabezado` (el número de un punto de una lista), `PanelCelu`
  (el panel del revendedor dibujado, con "DATOS DE EJEMPLO"), `Estrella`, `Mano`, y `Burbuja` y las curvas del #07.
- **Para revisar:** `node previa.mjs vNN` saca el video a 270 × 480 y hojas de cuadros, uno por segundo, en
  `../material/previas/`. `node previa.mjs vNN 0.5 10 16` saca medio segundo por cuadro de un tramo. El render a
  escala 0.25 tarda menos de medio minuto. (`--scale=0.33` falla: el alto no da un número entero.)
- **Lo que sale:** `../Videos/Por subir/TikTok/` y `../Videos/Por subir/Instagram/` (los anuncios de Meta, en `../Videos/Anuncios/`, y nunca a
  iCloud: Pedro los sube desde la compu). **A iCloud va solo lo que Pedro aprobó**, en `Coloz NFC/TikTok` y `Coloz
  NFC/Instagram` (7/11/2026). Los textos para Valentino, la descripción y los hashtags de cada uno están en
  `../serie-revendedores.html`, **la única página de contenido desde el 14/10/2026** (el calendario día por día:
  https://claude.ai/artifact/2vbGCQC5kPUUraJ9WW4bjR; la de las voces, `videos-para-la-voz.html`, quedó reemplazada).
  **Al sumar un video, agregarlo ahí** (`VIDEOS`, y su día en `CALENDARIO`) y volver a publicarla.
- **Voz genérica para adelantar un video (21/10/2026, #48 a #50):** `python -m edge_tts --voice es-AR-TomasNeural --rate=+22% --text "…" --write-media ../material/NN/voz-generica.mp3` (números y la web escritos como se dicen), después `ffmpeg -i … -af "silenceremove=stop_periods=-1:stop_duration=0.25:stop_threshold=-40dB:stop_silence=0.16" …wav` para sacar los silencios largos entre frases, y `node voz.mjs NN` con ese audio. Si edge-tts da 403, actualizarlo (`pip install -U edge-tts`).
- **Cuando llega la voz** (Pedro la deja en iCloud como `NN-voz`): **`node voz.mjs NN`** hace todo. Busca el audio
  en `../material` y en la carpeta de iCloud (o se le pasa la ruta), lo deja en mono, sin el silencio de las puntas
  y a -14 LUFS; si el guion tiene una `[pausa X]`, encuentra en la voz entre qué dos palabras va y deja ahí ese
  silencio (lo que ya había se mide en el audio, no en la transcripción, que al final de una frase erra medio
  segundo); transcribe, alinea y **deja los números como los escribe el guion** (si dice `9{nueve}` y Whisper puso
  "nueve", queda "9": de eso cuelga la animación; recorre guion y voz a la par, así no toca el "cinco" de "cinco
  estrellas" cuando el que hay que cambiar es otro). Deja `public/crudos/NN-voz.wav`, `public/crudos/NN.mp4` y
  `public/subs/NN.json`. **Cada video se da cuenta solo de que ya tiene voz** (`CON_VOZ = !estimado`: los
  subtítulos dejaron de ser los de `sintetizar.mjs`) y la hace sonar. Después: mirar la lista de palabras que
  imprime, `node previa.mjs vNN`, y render a `../Videos/Por subir/TikTok/` y `node instagram.mjs` (a iCloud, cuando Pedro dice que va). Si el render dice que
  falta una palabra, es que la voz dijo otra cosa: corregirla en el JSON o cambiar el ancla en el `index.tsx`.
  **Probado el 13/10/2026 con la voz en español de Windows** (el #09, con sus dos partes y el reloj: quedaron 3,86 s
  entre la pregunta y la respuesta) y deshecho después; con Valentino todavía no. Para volver a probar sin
  esperar un audio: `System.Speech` con la voz "Microsoft Sabina Desktop".
- **Valentino va siempre a velocidad 1,5 (Pedro, 13/10/2026: "me gusta que esté hablando rápido todo el tiempo;
  si no, es muy lento").** Todo video se piensa a ese ritmo: 3,3 palabras por segundo contando las pausas. El
  ritmo de `sintetizar.mjs` ya es ese (salió de medir el #08, que estaba a 1,5, y se ajustó con el #09 y el #10).
  **Desde el #11 exporta solo el audio, desde el CapCut de la compu**, para que no se mezcle con los sonidos del
  video. Lo deja como `NN-voz` (mp3, wav, aac, flac o m4a) en la carpeta de iCloud o en `../material`.
- **Con Valentino, por primera vez: el #09 y el #10 (13/10/2026).** Lo que salió:
  - **Pedro puede dejar la voz de dos maneras.** Sola (lo mejor: el #10) o **puesta encima del video sin voz y
    exportado así** (el #09): ahí la voz viene mezclada con los sonidos de ese video, que ya no sirven porque
    estaban en los tiempos estimados. `python -E -P separar-voz.py <lo que dejó> ../material/NN-sin-voz.mp4
    out/NN-voz-sola.wav` los resta (los conoce: son los del video sin voz; hace falta **el mismo archivo** que usó
    él) y apaga lo que queda donde no hay voz; después `node voz.mjs NN out/NN-voz-sola.wav`. Si lo exportó encima
    del video, lo que dejó dura lo mismo que el `NN-sin-voz.mp4`.
  - **Pedro le cambia el texto al ponerle la voz** (en el #10 sumó cinco frases; en el #09, el cierre). Primero
    `node voz.mjs NN` y leer lo que imprime; si no es el guion, **reescribir `guiones/NN.txt` con lo que dice la
    voz**, volver a correrlo y rearmar las escenas: cada frase nueva necesita algo que se vea.
  - **`voz.mjs` deja cada palabra como la escribe el guion** ("ocupás", "láser", "celu"; Whisper pone "ocupas",
    "laser", "CELU"). Una palabra que Whisper parte en dos se une con llaves: `comprármelas{comprarme_las}`. Y lo
    que oye raro, igual: `coloznfc.com{colosannfc.com}`.
  - **Mirar siempre la última frase y la pausa del reloj.** En una pasada Whisper se comió la última frase (comparar
    lo que imprime con cuánto dura el audio). Y un resto de la chicharra hizo que la pausa se midiera más corta y
    se le sumara silencio de más: `voz.mjs` dice "había X s, se agregan Y s"; si agrega mucho, desconfiar.
  - Una frase que ya está escrita en un cartel (el "Pedí la tuya en coloznfc.com" del #09) no va también como
    subtítulo: se le pasan a `Subtitulos` solo las palabras de antes del cartel.
  - `10-mesa`: atrás se ve el monitor con el navegador; en el #10 la parte de arriba de esa toma va oscurecida.
- **Tomas de verdad ya preparadas en `public/crudos/`** (no van a GitHub; salen de la carpeta de iCloud):
  `09-demo.mp4` (la placa del #02 con el nombre del local tapado entre 7,4 y 9,7 s; **no usar el tramo de 3,6 a
  7,4 s**, donde se lee), `10-pila` (IMG_3686), `10-placa` (IMG_4091), `10-qr` y `10-qr-negro` (IMG_4158 y 4156:
  los diseños con QR en el monitor. **Van apenas borrosos a propósito** (`gblur` 1,8) y con poco zoom (hasta 1,26),
  porque esos QR son de piezas de verdad y no tienen que poder escanearse desde el video, **y con la barra del
  navegador tapada** (se leían la pestaña y los marcadores; zona de y 560 a 754). Los originales, sin tocar:
  `10-qr-original` y `10-qr-negro-original`: no usarlos tal cual), `10-plata` (IMG_4065), `10-paquete` (IMG_4092; ya no se usa: se le traba la mano), `10-paquete-b` (IMG_4093, el final del #10 desde el 14/10/2026), `10-mesa` (IMG_3992), y las fotos
  del bodegón `11-barra.jpg`, `11-mesas.jpg`, `11-mesas-b.jpg` y `11-mesa-cerca.jpg` (dio permiso).
- **El cartel del cierre lo dice también la voz (Pedro, 14/10/2026):** "un cartel que aparece sin la voz queda raro".
  Todo guion termina con lo mismo que dice el cartel ("Pedí la tuya en coloznfc.com" o "¿Querés venderlas?
  Escribime"). Esas palabras no van como subtítulo (como en el #09 y el #12: `SUBS` filtra lo que empieza después del
  cierre, y la duración llega hasta `FIN_VOZ + 0.9`). Y un rótulo grande no repite lo que dice el subtítulo en el
  mismo lugar: el subtítulo va abajo y el rótulo arriba.
  **Para que Valentino lo lea bien, en el texto que se le pasa va "Pedí la tuya en Cóloz NFC . com"** (acento en la
  primera o, espacios alrededor de "NFC" y del punto; Pedro, 14/10/2026). Whisper lo transcribe "colosnfc.com".
- **Una pausa pedida en el medio de una frase no va con `[pausa X]` (14/10/2026, #43):** `voz.mjs` pone el silencio
  donde Whisper cree que termina la palabra, y Whisper marca el final antes de tiempo en palabras que terminan
  suave ("nego… [silencio] …cio"). La pausa se pone al armar la voz (silencio digital después del corte) y el
  recorte de silencios no toca los huecos de 0,3 s o más de ceros. `[pausa X]` sirve para el reloj de una
  adivinanza, después de una pregunta con un final claro.
- **Un video rehecho va a iCloud con otro nombre** (`09-final-con-comenta.mp4`, no otra vez `09-editado.mp4`): con el
  mismo nombre, el celu de Pedro sigue mostrando la copia vieja (14/10/2026).
- **Las fotos HEIC** del celu no las abre ffmpeg: se pasan con Python (`pillow-heif`, instalado el 13/10/2026 con
  `python -m pip install pillow-heif`).
- **Reglas que salieron al armarlos:** los datos que el que mira necesita, a la vista desde el cuadro 0 (es la
  portada); la lista de lo que viene, también; nada importante debajo de y 1725 ni en la franja de los botones;
  los subtítulos, en cada escena, en la franja libre (`alturas`); una pantalla con números, con "ejemplo" a la vista.

## "¿A cuál entrarías?" en cualquier rubro (8/11/2026)

`src/videos/cinco/molde.tsx` (`crearCinco(datos, voz, rubro, {mama})`) es el de las pizzerías con los datos del
`Rubro` de cada carpeta del kit (por eso los `Rubro` ahora se exportan): nombres, categoría, lista de Google, el
"10/10", la reseña y las que llegan al final. Números fijos (5,0 con 8 contra 4,6 con 600). En "muchos lo digan" las
reseñas van en el centro (en las pizzerías salían de cada cliente). Los rubros están en `src/videos/cinco/rubros.tsx`
(composiciones `cinco-<id>`); el guion de cada uno en `src/videos/cinco-<id>/guion.json` (sale del de las pizzerías:
cambia la frase 1, y en masculino la 2 y la 7). Voz: `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs
cinco-<id> colo` (~510 créditos). Los oficios (sin local) no entran en el molde.

**GA1 "¿Querés aprender a fabricar estas placas?" (13/11/2026), la guía en pesos para TikTok:** idea de Pedro, con la
fórmula de las guías que se venden en Argentina (`../anuncios-referencia.md`, 13/11). `src/videos/ga1/` (composición
`ga1-reel` en `src/index-reels.ts`), voz `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs ga1 colo` (478
caracteres, 24 s). Solo piezas que ya existían: `Titulo`, `Estampa`, las grabaciones de hoy (`inicio`, `disenos`,
`guia`, `activar`, `ficha`, `mensaje`), `Pizarra` con pesos, `DiezQR` y `Gratis`. Cierra con "El link está en mi
perfil" (la bio de TikTok es `/inicio`). Sale en `../Videos/Por subir/TikTok/GA1 …`; no va a Instagram (ahí están los
dueños). **Las otras aperturas para probar** (si Pedro lo aprueba): cambiar solo la nota 0 por "¿Viste estas placas en los
locales? Las podés fabricar vos." o "Estas placas las armo en mi escritorio y se las vendo a los negocios.", con
`empalmar.mjs` sobre el mismo cuerpo.

**"Día 3 fabricando" (18/11/2026), idea de Pedro:** el Día 1 y el Día 2 en cámara rápida siguen trayendo vistas y comentarios, así que la misma base (`gh/dia1.mp4` y `gh/dia2.mp4` mezclados, a velocidad real) con otra voz: el tono del Día 1 (puteadas, humor) y la guía contada con sus frases ("en cualquier país", "podés ser el primero", "te regalo los QR de tus primeras 10"), de corrido ~1 minuto (Pedro: "esos videos son hablando de corrido constante"). Sin precio ni "comentá": cierra con "El link está en mi perfil". `src/videos/fab3/` (composición `fab3-reel` en `src/index-reels.ts`), voz `MODELO=eleven_v4 TEMPO=1.2 PAUSA=0.38 node crudo-narrado.mjs fab3 colo` (1.111 caracteres, 53 s). Rehecho el 18/11 con lo que pidió Pedro (arranca armando en cámara rápida, "Día 3 fabricando" seguido, "tarjetas" y no "carteles", sin "la concha de mi hermana", "todo lo que fui aprendiendo" ni "el celular prendido fuego", y cierra simpático con "No me pregunten más. Nada, mentira, respondo todo lo que quieran"): los pedazos nuevos se empalman sobre el cuerpo (comandos arriba de `fab3/index.tsx`), 52 s. Whisper se saltea "Y mi sistema… cambiarle el link" en la pasada entera (oída aparte, está).
