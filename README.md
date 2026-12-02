# Anotador de Truco

App web para anotar los puntos de una partida de truco entre dos equipos (**Nosotros** y **Ellos**).

## Reglas de puntaje

- Se puede jugar **a 30** (15 **malas** y 15 **buenas**) o **a 15** (8 malas y 7 buenas).
- Con `+` se suma un punto. Al pasar la última mala se llega a 1 buena.
- Con `−` se resta un punto (se puede corregir volviendo de 1 buena a la última mala).
- Al llegar al límite se anuncia el ganador y se bloquean los `+`.
- **Nuevo juego** (o cambiar entre 15 y 30) reinicia la partida; si hay una en curso, pide confirmación.

## Funciones

- Puntos con número y con **fósforos** (grupos de 5).
- La partida se guarda en el navegador y sobrevive a recargas.
- La pantalla no se apaga mientras la app está abierta (si el navegador lo soporta).
- Es una **PWA**: se puede instalar en el celular y funciona sin conexión.

## Cómo correrla

Requiere Node.js.

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # sirve el build
npm run lint     # oxlint
npm test         # tests de la lógica de puntaje (Vitest)
```

> El service worker solo se activa en el build de producción (`npm run build` + `npm run preview`), no con `npm run dev`.

## Publicación

Cada push a `main` corre lint, tests y build, y publica `dist/` en GitHub Pages
(`.github/workflows/deploy.yml`). En el repo hay que tener **Settings → Pages → Source: GitHub Actions**.

## Stack

React 19 + Vite, lint con oxlint, tests con Vitest. Sin dependencias extra para la PWA: el service worker se genera en `vite.config.js`.
