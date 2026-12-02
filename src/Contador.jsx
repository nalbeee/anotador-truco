function Contador({ titulo, fase, valor, puedeSumar, onSumar, onRestar }) {
  const puedeRestar = !(fase === "Malas" && valor === 0);

  return (
    <div className="columna">
      <h2>{titulo}</h2>
      <h3>{fase}</h3>
      <div className="numero">{valor}</div>
      <div className="botones">
        <button onClick={onRestar} disabled={!puedeRestar}>
          -
        </button>
        <button onClick={onSumar} disabled={!puedeSumar}>
          +
        </button>
      </div>
    </div>
  );
}

export default Contador;