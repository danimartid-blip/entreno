// Biblioteca de ejercicios. Es contenido general (no datos personales), por eso
// vive en el repo. La clave es el nombre exacto que usa la pestaña Plan.
// Etapa 1: cómo se hace y cuidados. La etapa 2 suma video, músculos, errores
// comunes y alternativa.

window.EJERCICIOS = {
  "Calentamiento": {
    como: ["Trote suave en el lugar, 1 minuto.", "Círculos de hombros y caderas.", "10 sentadillas sin peso.", "10 bisagras de cadera sin peso."],
    cuidado: "",
  },
  "Sentadilla goblet": {
    como: ["Una mancuerna parada contra el pecho, pies al ancho de hombros.", "Baja como sentándote en una silla, espalda recta.", "Sube empujando el suelo con todo el pie."],
    cuidado: "Bota el aire al subir; nunca aguantes la respiración (hernia). Si sientes tirón o bulto en la ingle, para.",
  },
  "Press de pecho en el suelo": {
    como: ["Acostado de espalda, rodillas dobladas.", "Empuja las mancuernas hacia el techo.", "Baja hasta que los codos toquen el suelo."],
    cuidado: "Codos a 45° del cuerpo, no abiertos en cruz. Si el hombro duele (no solo cansancio), baja el peso.",
  },
  "Remo a una mano apoyado en silla": {
    como: ["Una mano y una rodilla en la silla, espalda plana.", "Tira la mancuerna hacia la cadera, codo atrás.", "Baja lento. Haz un lado y después el otro."],
    cuidado: "Sin girar el tronco. Bota el aire al tirar.",
  },
  "Peso muerto rumano": {
    como: ["De pie, una mancuerna en cada mano.", "Lleva la cadera atrás con rodillas apenas dobladas.", "Baja las mancuernas pegadas a las piernas hasta media canilla.", "Vuelve apretando glúteos."],
    cuidado: "Espalda siempre recta: el movimiento es de cadera. Bota el aire al subir.",
  },
  "Bicho muerto": {
    como: ["Acostado, brazos al techo y rodillas en 90°.", "Estira un brazo atrás y la pierna contraria adelante.", "La espalda baja no se despega del suelo. Vuelve y cambia."],
    cuidado: "Reemplaza a los abdominales clásicos, que aprietan la zona de la hernia. Bota el aire al estirar.",
  },
  "Zancada hacia atrás": {
    como: ["De pie, da un paso largo hacia atrás.", "Baja hasta que la rodilla de atrás casi toque el suelo.", "Vuelve empujando con la pierna de adelante."],
    cuidado: "Rodilla de adelante alineada con el pie. Apóyate en una pared si pierdes el equilibrio.",
  },
  "Flexiones inclinadas": {
    como: ["Manos en el borde de una mesa firme o del sofá.", "Cuerpo recto de cabeza a talones.", "Baja el pecho al borde y empuja."],
    cuidado: "Mientras más alta la superficie, más fácil. Codos a 45°.",
  },
  "Puente de glúteo": {
    como: ["Acostado, rodillas dobladas, mancuerna sobre la cadera.", "Sube la cadera apretando glúteos hasta la línea rodillas-hombros.", "Aguanta 1 segundo y baja."],
    cuidado: "Bota el aire al subir.",
  },
  "Curl de bíceps": {
    como: ["De pie, codos pegados al cuerpo.", "Sube las mancuernas doblando los codos.", "Baja lento."],
    cuidado: "Sin balancear el cuerpo.",
  },
  "Elevaciones laterales": {
    como: ["De pie, mancuernas a los lados.", "Sube los brazos hacia los costados, codos apenas doblados.", "Solo hasta la altura de los hombros y baja lento."],
    cuidado: "Nunca sobre la altura del hombro (bursitis). Si duele, baja el peso.",
  },
};

/** Mientras no esté el video curado (etapa 2): búsqueda en YouTube. */
window.videoDe = (nombre) =>
  window.EJERCICIOS[nombre]?.video || `https://www.youtube.com/results?search_query=${encodeURIComponent(`${nombre} con mancuernas técnica`)}`;
