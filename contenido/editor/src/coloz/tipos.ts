export type Sfx =
  | 'perdedores' // un rasgueo de guitarra de "Club de perdedores" (Pedro, 14/10/2026): para un meme de tonto
  | 'whoosh'
  | 'whip'
  | 'mouse-click'
  | 'ding'
  | 'vine-boom'
  | 'shutter-modern'
  | 'switch'
  | 'page-turn'
  | 'record-scratch'
  | 'bruh'
  | 'anime-wow'
  | 'omg-hell-nah'
  | 'spongebob-fail'
  | 'dramatic-boomer'
  | 'yippee'
  | 'bone-crack'
  | 'oh-my-god-vine'
  | 'nelly-ahh'
  | 'price-is-right-fail'
  | 'fahhh'
  | 'gato'
  | 'oof'
  | 'tun'
  | 'crisis'
  | 'among-us'
  | 'aah'
  | 'chasquido'
  | 'zoom'
  | 'woosh-grave'
  | 'transicion'
  | 'obturador'
  | 'punch'
  | 'cha-ching'
  | 'shocking'
  | 'rizz'
  | 'core'
  | 'pip' // el pitido de censura de la tele (1 kHz, a -15 dB como una voz; dura 1,5 s y se corta con dur) (#54, 1/11/2026)
  | 'tic' // el pitido de un reloj que corre (armado con ffmpeg en crudo-07.mjs)
  | 'chicharra'; // se acabó el tiempo

// Todos los tiempos en segundos del video.
export type Toma = {
  desde: number;
  hasta: number;
  zoom: [number, number]; // de cuánto a cuánto (1 = sin zoom)
  foco?: [number, number]; // hacia dónde hace zoom, en % (50,50 = centro)
  focoHasta?: [number, number]; // el foco viaja hasta acá durante la toma: un paneo con el zoom puesto (solo en 'suave')
  // suave: zoom lento en toda la toma · golpe: salta rápido y se queda · entrada: llega desde más cerca con desenfoque (para los cortes)
  // latigazo: entra de costado, como un paneo rápido (para los cortes con el sonido whip)
  efecto?: 'suave' | 'golpe' | 'entrada' | 'latigazo';
  lado?: 'izq' | 'der'; // de qué lado entra el latigazo (der por defecto)
};

export type Sonido = {en: number; sfx: Sfx; vol?: number; dur?: number}; // dur: segundos que suena (sin esto, el archivo entero)

// Un emoji que salta para acompañar una palabra (una lista de rubros, por ejemplo). Se va solo en `hasta`.
export type Icono = {en: number; hasta: number; emoji: string; y: number; x?: number; tam?: number}; // y: centro, de 1920

export type Texto = {
  desde: number;
  hasta: number;
  texto: string; // lo que va entre *asteriscos* sale en dorado
  // titulo y cierre: los sobrios, para Instagram (sin giro ni rebote). cierre lleva la firma "COLOZ NFC" abajo.
  estilo: 'serie' | 'cartel' | 'credito' | 'titulo' | 'cierre';
  y?: number; // altura del borde de arriba, de 1920 (solo titulo y cierre)
};

// Una captura que cae como una notificación (una transferencia recibida). Si tiene datos de un cliente, ya tapados
// en el archivo.
export type Imagen = {
  desde: number;
  hasta: number;
  archivo: string; // dentro de public/, ej. 'crudos/06-transferencia.png' (en crudos/ no va a GitHub)
  y: number; // altura del borde de arriba, de 1920
  ancho?: number; // 970 por defecto: todo lo que TikTok no recorta de los costados
};

// Cronómetro en pantalla: corre con el tiempo real del video entre `desde` y `hasta`.
export type Cronometro = {
  desde: number; // arranca a contar
  hasta: number; // se frena y queda en dorado hasta el final
  aparece?: number; // entra antes, quieto en 0,00
  y?: number; // altura del borde de arriba, de 1920 (270 por defecto)
  titulo: string; // el renglón de arriba antes de arrancar
  pasos: {desde: number; texto: string}[]; // lo que dice el renglón mientras corre (se numeran solos)
  fin: string; // lo que dice al frenarse
};

// El título del arranque: cada renglón cae cuando se dice y queda en pantalla hasta `hasta` (el primer corte: se va con la foto).
export type Gancho = {
  hasta: number;
  y?: number; // altura del borde de arriba, de 1920 (320 por defecto: justo debajo de las pestañas de TikTok)
  // par: título con dos tipografías (video de referencia de @fabian.mov, 8/10/2026). Los renglones `chico` van en
  // la letra fina y los demás en la pesada, enorme. Sin `par`, todo en la letra de los subtítulos, como siempre.
  par?: 'cursiva' | 'bloque' | 'serif';
  renglones: {en: number; texto: string; dorado?: boolean; tam?: number; chico?: boolean}[];
};

// Marcador de un día de ventas: una casilla por local, como una tanda de penales. Al caer el resultado aparece
// grande en el medio (tilde verde, cruz roja o raya gris) y vuela a su casilla.
export type Resultado = 'si' | 'no' | 'nada'; // vendió · lo rechazaron · no se pudo (no estaba el dueño)
export type Marcador = {
  desde: number; // entra la pastilla
  y?: number; // altura del borde de arriba, de 1920 (430 por defecto: más arriba lo pisan las pestañas de TikTok)
  yGrande?: number; // altura del centro del resultado grande (690 por defecto)
  rotulos: {desde: number; texto: string}[]; // lo que dice a la izquierda (entre *asteriscos*, en dorado)
  // activa: desde cuándo es el local en el que está · en: cuándo cae el resultado
  // extra: no es un local; la casilla aparece recién al activarse, separada de las otras (una venta online)
  // y: altura del resultado grande de esa casilla, si no va la de yGrande (más abajo cuando los subtítulos van arriba)
  casillas: {activa: number; en: number; resultado: Resultado; extra?: boolean; y?: number}[];
};

export type Plan = {
  crudo: string; // dentro de public/, ej. 'crudos/01.mp4'
  subsY?: number; // altura del centro de los subtítulos, de 1920 (1420 por defecto)
  subsEscala?: number; // tamaño de la letra de los subtítulos (1 por defecto)
  subsAlturas?: {desde: number; hasta: number; y: number}[]; // otra altura en una escena (ej. arriba si abajo hay algo importante)
  subsDesde?: number; // los subtítulos arrancan acá (antes, lo que se dice está en el gancho); la palabra que se está diciendo aparece ahí
  duracion: number;
  volumenVoz?: number;
  doradas: string[]; // palabras de los subtítulos que van en dorado
  camara: Toma[];
  sonidos: Sonido[];
  textos: Texto[];
  imagenes?: Imagen[];
  iconos?: Icono[];
  cronometro?: Cronometro;
  gancho?: Gancho;
  marcador?: Marcador;
  grises?: {desde: number; hasta: number}[]; // la imagen pierde el color (lo rechazaron); `hasta` es el corte
  destellos?: {en: number; color: 'verde' | 'rojo' | 'blanco'}[]; // verde y rojo: un pulso en los bordes · blanco: el flash de una foto
};
