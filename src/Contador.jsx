import Fosforos from "./Fosforos";

function Contador({ titulo, fase, valor, puedeSumar, puedeRestar, onSumar, onRestar }) {
  return (
    <div className="columna">
      <h2>{titulo}</h2>
      {fase && <h3>{fase}</h3>}
      <div className="numero">{valor}</div>
      <Fosforos valor={valor} />
      <div className="botones">
        <button onClick={onRestar} disabled={!puedeRestar} aria-label={`Restar punto a ${titulo}`}>
          -
        </button>
        <button onClick={onSumar} disabled={!puedeSumar} aria-label={`Sumar punto a ${titulo}`}>
          +
        </button>
      </div>
    </div>
  );
}

export default Contador;
