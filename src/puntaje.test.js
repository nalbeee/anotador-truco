import { describe, expect, it } from "vitest";
import { gano, mostrar, normalizarPartida, partidaNueva, restar, sumar } from "./puntaje";

describe("sumar y restar", () => {
  it("suma de a uno sin pasar el límite", () => {
    expect(sumar(0, 30)).toBe(1);
    expect(sumar(29, 30)).toBe(30);
    expect(sumar(30, 30)).toBe(30);
    expect(sumar(15, 15)).toBe(15);
  });

  it("resta de a uno sin bajar de 0", () => {
    expect(restar(5)).toBe(4);
    expect(restar(0)).toBe(0);
  });

  it("hacen falta exactamente 30 clics para ganar a 30", () => {
    let p = 0;
    let clics = 0;
    while (!gano(p, 30)) {
      p = sumar(p, 30);
      clics++;
    }
    expect(clics).toBe(30);
  });
});

describe("gano", () => {
  it("gana solo al llegar al límite", () => {
    expect(gano(30, 30)).toBe(true);
    expect(gano(29, 30)).toBe(false);
    expect(gano(15, 15)).toBe(true);
    expect(gano(15, 30)).toBe(false);
  });
});

describe("mostrar", () => {
  it("a 30: malas de 0 a 15, buenas de 1 a 15", () => {
    expect(mostrar(0, 30)).toEqual({ fase: "Malas", valor: 0 });
    expect(mostrar(15, 30)).toEqual({ fase: "Malas", valor: 15 });
    expect(mostrar(16, 30)).toEqual({ fase: "Buenas", valor: 1 });
    expect(mostrar(30, 30)).toEqual({ fase: "Buenas", valor: 15 });
  });

  it("a 15: malas de 0 a 8, buenas de 1 a 7", () => {
    expect(mostrar(0, 15)).toEqual({ fase: "Malas", valor: 0 });
    expect(mostrar(8, 15)).toEqual({ fase: "Malas", valor: 8 });
    expect(mostrar(9, 15)).toEqual({ fase: "Buenas", valor: 1 });
    expect(mostrar(15, 15)).toEqual({ fase: "Buenas", valor: 7 });
  });
});

describe("normalizarPartida", () => {
  it("acepta el formato actual", () => {
    expect(normalizarPartida({ limite: 15, nosotros: 3, ellos: 15 })).toEqual({
      limite: 15,
      nosotros: 3,
      ellos: 15,
    });
  });

  it("rechaza datos inválidos", () => {
    expect(normalizarPartida(null)).toBeNull();
    expect(normalizarPartida("hola")).toBeNull();
    expect(normalizarPartida({ limite: 15, nosotros: 16, ellos: 0 })).toBeNull();
    expect(normalizarPartida({ limite: 30, nosotros: -1, ellos: 0 })).toBeNull();
    expect(normalizarPartida({ limite: 20, nosotros: 1, ellos: 0 })).toBeNull();
  });

  it("convierte el formato viejo { fase, valor } a partida a 30", () => {
    const viejo = {
      nosotros: { fase: "Buenas", valor: 3 },
      ellos: { fase: "Malas", valor: 15 },
    };
    expect(normalizarPartida(viejo)).toEqual({ limite: 30, nosotros: 18, ellos: 15 });
    expect(normalizarPartida({ nosotros: { fase: "Buenas", valor: 0 }, ellos: { fase: "Malas", valor: 0 } })).toBeNull();
  });

  it("partidaNueva arranca en cero", () => {
    expect(partidaNueva(15)).toEqual({ limite: 15, nosotros: 0, ellos: 0 });
    expect(partidaNueva()).toEqual({ limite: 30, nosotros: 0, ellos: 0 });
  });
});
