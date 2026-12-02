// Dibuja los puntos como fósforos: cada grupo de 5 es un cuadrado
// de 4 palitos cruzado por una diagonal.
const PALITOS = [
  { x1: 6, y1: 6, x2: 6, y2: 38 }, // izquierda
  { x1: 6, y1: 6, x2: 38, y2: 6 }, // arriba
  { x1: 38, y1: 6, x2: 38, y2: 38 }, // derecha
  { x1: 6, y1: 38, x2: 38, y2: 38 }, // abajo
  { x1: 6, y1: 38, x2: 38, y2: 6 }, // diagonal
];

function Grupo({ cantidad }) {
  return (
    <svg className="grupo-fosforos" viewBox="0 0 44 44" aria-hidden="true">
      {PALITOS.slice(0, cantidad).map((p, i) => (
        <line key={i} {...p} />
      ))}
    </svg>
  );
}

function Fosforos({ valor }) {
  const grupos = [];
  for (let resto = valor; resto > 0; resto -= 5) {
    grupos.push(Math.min(resto, 5));
  }

  return (
    <div className="fosforos">
      {grupos.map((cantidad, i) => (
        <Grupo key={i} cantidad={cantidad} />
      ))}
    </div>
  );
}

export default Fosforos;
