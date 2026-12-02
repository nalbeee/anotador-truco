// Lógica de puntaje del truco, sin nada de React.
// Cada equipo se representa con un número de puntos totales (0..limite).
// A 30: 0..15 son malas y 16..30 son 1..15 buenas.
// A 15: 0..8 son malas y 9..15 son 1..7 buenas.

export const LIMITES = [15, 30];

// Hasta cuántos puntos se está en las malas, según el límite de la partida.
const MALAS = { 15: 8, 30: 15 };
export const LIMITE_POR_DEFECTO = 30;

export function sumar(puntos, limite) {
  return Math.min(puntos + 1, limite);
}

export function restar(puntos) {
  return Math.max(puntos - 1, 0);
}

export function gano(puntos, limite) {
  return puntos === limite;
}

// Qué mostrar en pantalla: fase ("Malas" / "Buenas") y el número dentro de esa fase.
export function mostrar(puntos, limite) {
  const malas = MALAS[limite];
  if (puntos <= malas) return { fase: "Malas", valor: puntos };
  return { fase: "Buenas", valor: puntos - malas };
}

export function partidaNueva(limite = LIMITE_POR_DEFECTO) {
  return { limite, nosotros: 0, ellos: 0 };
}

function puntosValidos(p, limite) {
  return Number.isInteger(p) && p >= 0 && p <= limite;
}

// Formato viejo (antes de esta versión): { fase: "Malas"|"Buenas", valor }
function convertirFormatoViejo(e) {
  if (!e || !Number.isInteger(e.valor)) return null;
  if (e.fase === "Malas" && e.valor >= 0 && e.valor <= 15) return e.valor;
  if (e.fase === "Buenas" && e.valor >= 1 && e.valor <= 15) return 15 + e.valor;
  return null;
}

// Valida lo leído de localStorage. Devuelve una partida válida o null.
export function normalizarPartida(dato) {
  if (!dato || typeof dato !== "object") return null;

  if (LIMITES.includes(dato.limite)) {
    const { limite, nosotros, ellos } = dato;
    if (puntosValidos(nosotros, limite) && puntosValidos(ellos, limite)) {
      return { limite, nosotros, ellos };
    }
    return null;
  }

  const nosotros = convertirFormatoViejo(dato.nosotros);
  const ellos = convertirFormatoViejo(dato.ellos);
  if (nosotros === null || ellos === null) return null;
  return { limite: 30, nosotros, ellos };
}
