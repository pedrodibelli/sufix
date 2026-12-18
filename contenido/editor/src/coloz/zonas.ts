// Dónde TikTok tapa el video, en px de 1080 × 1920. Medido el 7/10/2026 sobre una captura de "Para ti" del iPhone de
// Pedro (1179 × 2556, guardada en material/referencia-tiktok-para-ti.png): TikTok estira el video hasta su barra de
// abajo (2308 px de alto, × 1,2) y por eso recorta unos 50 px de cada costado. Cada medida lleva un poco de aire.
export const TAPA = {
  arriba: 300, // pestañas (LIVE, Comunidad, Siguiendo, Para ti) y la lupa: terminan en 270; hasta 300 por si otro celu no estira el video
  costado: 55, // lo que se recorta de cada lado
  botonesX: 900, // perfil, me gusta, comentarios, guardar, compartir y el disco: de acá a la derecha
  botonesY: [885, 1895] as const,
  abajo: 1725, // usuario y descripción (dos renglones): de acá para abajo
};

// Ancho máximo de un texto centrado que va entre esas dos alturas: más angosto si pasa al lado de los botones.
export const anchoLibre = (desde: number, hasta: number) =>
  hasta > TAPA.botonesY[0] && desde < TAPA.botonesY[1] ? 2 * (TAPA.botonesX - 540) - 20 : 900;
