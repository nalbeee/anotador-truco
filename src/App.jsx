import { useEffect, useState } from "react";
import Contador from "./Contador";
import "./App.css";

const ESTADO_INICIAL = { fase: "Malas", valor: 0 };
const CLAVE_STORAGE = "anotador-truco";

function esEstadoValido(e) {
  return (
    e &&
    (e.fase === "Malas" || e.fase === "Buenas") &&
    Number.isInteger(e.valor) &&
    e.valor >= (e.fase === "Malas" ? 0 : 1) &&
    e.valor <= 15
  );
}

function cargarPartida() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_STORAGE));
    if (esEstadoValido(guardado?.nosotros) && esEstadoValido(guardado?.ellos)) {
      return guardado;
    }
  } catch {
    // storage no disponible o dato corrupto: se arranca de cero
  }
  return { nosotros: ESTADO_INICIAL, ellos: ESTADO_INICIAL };
}

function esInicial(e) {
  return e.fase === "Malas" && e.valor === 0;
}

function gano(equipo) {
  return equipo.fase === "Buenas" && equipo.valor === 15;
}

function App() {
  const [nosotros, setNosotros] = useState(() => cargarPartida().nosotros);
  const [ellos, setEllos] = useState(() => cargarPartida().ellos);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify({ nosotros, ellos }));
    } catch {
      // si no se puede guardar, la app sigue funcionando igual
    }
  }, [nosotros, ellos]);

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
    const enCurso = !esInicial(nosotros) || !esInicial(ellos);
    if (enCurso && !ganador && !window.confirm("¿Empezar un juego nuevo? Se pierde el puntaje actual.")) {
      return;
    }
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
