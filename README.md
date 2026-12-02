# Anotador de Truco

App web para anotar los puntos de una partida de truco entre dos equipos (**Nosotros** y **Ellos**).

## Reglas de puntaje

- La partida es a 30 puntos: 15 **malas** y 15 **buenas**.
- Con `+` se suma un punto. Al pasar de 15 malas se llega a 1 buena.
- Con `−` se resta un punto (se puede corregir pasando de 1 buena a 15 malas).
- **Nuevo juego** vuelve los dos equipos a 0 malas.

## Cómo correrla

Requiere Node.js.

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # sirve el build
npm run lint     # oxlint
```

## Stack

React 19 + Vite, lint con oxlint.
