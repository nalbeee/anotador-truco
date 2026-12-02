import { useState } from "react";
import Contador from "./Contador";
import "./App.css";

const ESTADO_INICIAL = { fase: "Malas", valor: 0 };

function gano(equipo) {
  return equipo.fase === "Buenas" && equipo.valor === 15;
}

function App() {
  const [nosotros, setNosotros] = useState(ESTADO_INICIAL);
  const [ellos, setEllos] = useState(ESTADO_INICIAL);

  const ganador = gano(nosotros) ? "Nosotros" : gano(ellos) ? "Ellos" : null;

  function sumar(setEquipo) {
    setEquipo((prev) => {
      if (prev.fase === "Malas") {
        if (prev.valor === 15) {
          return { fase: "Buenas", valor: 1 };
        }
        return { ...prev, valor: prev.valor + 1 };
      } else {
        if (prev.valor === 15) return prev; // tope máximo
        return { ...prev, valor: prev.valor + 1 };
      }
    });
  }

  function restar(setEquipo) {
    setEquipo((prev) => {
      if (prev.fase === "Malas") {
        if (prev.valor === 0) return prev; // no baja de 0 malas
        return { ...prev, valor: prev.valor - 1 };
      } else {
        if (prev.valor === 1) {
          return { fase: "Malas", valor: 15 };
        }
        return { ...prev, valor: prev.valor - 1 };
      }
    });
  }

  function nuevoJuego() {
    setNosotros(ESTADO_INICIAL);
    setEllos(ESTADO_INICIAL);
  }

  return (
    <div className="app">
      <h1>Anotador de Truco</h1>
      {ganador && <div className="ganador">¡Ganó {ganador}!</div>}
      <div className="columnas">
        <Contador
          titulo="Nosotros"
          fase={nosotros.fase}
          valor={nosotros.valor}
          puedeSumar={!ganador}
          onSumar={() => sumar(setNosotros)}
          onRestar={() => restar(setNosotros)}
        />
        <Contador
          titulo="Ellos"
          fase={ellos.fase}
          valor={ellos.valor}
          puedeSumar={!ganador}
          onSumar={() => sumar(setEllos)}
          onRestar={() => restar(setEllos)}
        />
      </div>
      <button className="nuevo-juego" onClick={nuevoJuego}>
        Nuevo juego
      </button>
    </div>
  );
}

export default App;
