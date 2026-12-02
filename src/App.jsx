import { useEffect, useState } from "react";
import Contador from "./Contador";
import usePantallaEncendida from "./usePantallaEncendida";
import { LIMITES, gano, mostrar, normalizarPartida, partidaNueva, restar, sumar } from "./puntaje";
import "./App.css";

const CLAVE_STORAGE = "anotador-truco";

function cargarPartida() {
  try {
    const guardado = normalizarPartida(JSON.parse(localStorage.getItem(CLAVE_STORAGE)));
    if (guardado) return guardado;
  } catch {
    // storage no disponible o dato corrupto: se arranca de cero
  }
  return partidaNueva();
}

function App() {
  const [partida, setPartida] = useState(cargarPartida);
  const { limite, nosotros, ellos } = partida;
  usePantallaEncendida();

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(partida));
    } catch {
      // si no se puede guardar, la app sigue funcionando igual
    }
  }, [partida]);

  const ganador = gano(nosotros, limite) ? "Nosotros" : gano(ellos, limite) ? "Ellos" : null;

  function cambiarPuntos(equipo, operacion) {
    setPartida((prev) => ({ ...prev, [equipo]: operacion(prev[equipo], prev.limite) }));
  }

  function confirmarReinicio() {
    const enCurso = nosotros > 0 || ellos > 0;
    return !enCurso || ganador || window.confirm("¿Empezar un juego nuevo? Se pierde el puntaje actual.");
  }

  function nuevoJuego() {
    if (confirmarReinicio()) setPartida(partidaNueva(limite));
  }

  function cambiarLimite(nuevoLimite) {
    if (nuevoLimite !== limite && confirmarReinicio()) setPartida(partidaNueva(nuevoLimite));
  }

  const equipos = [
    { clave: "nosotros", titulo: "Nosotros", puntos: nosotros },
    { clave: "ellos", titulo: "Ellos", puntos: ellos },
  ];

  return (
    <div className="app">
      <h1>Anotador de Truco</h1>
      <div className="selector-limite" role="group" aria-label="Puntos de la partida">
        {LIMITES.map((l) => (
          <button
            key={l}
            className={l === limite ? "activo" : ""}
            aria-pressed={l === limite}
            onClick={() => cambiarLimite(l)}
          >
            A {l}
          </button>
        ))}
      </div>
      {ganador && <div className="ganador">¡Ganó {ganador}!</div>}
      <div className="columnas">
        {equipos.map(({ clave, titulo, puntos }) => {
          const { fase, valor } = mostrar(puntos, limite);
          return (
            <Contador
              key={clave}
              titulo={titulo}
              fase={fase}
              valor={valor}
              puedeSumar={!ganador}
              puedeRestar={puntos > 0}
              onSumar={() => cambiarPuntos(clave, sumar)}
              onRestar={() => cambiarPuntos(clave, restar)}
            />
          );
        })}
      </div>
      <button className="nuevo-juego" onClick={nuevoJuego}>
        Nuevo juego
      </button>
    </div>
  );
}

export default App;
