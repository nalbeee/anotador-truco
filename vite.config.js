import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Genera dist/sw.js a partir de sw.template.js con la lista de archivos del
// build, para que la app funcione sin conexión desde la primera visita.
function serviceWorker() {
  return {
    name: 'service-worker',
    apply: 'build',
    generateBundle(_, bundle) {
      const publicos = ['manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
      const archivos = ['./', ...publicos, ...Object.keys(bundle).filter((f) => f !== 'index.html')]
      const version = createHash('sha256').update(archivos.join()).digest('hex').slice(0, 10)
      const codigo = readFileSync('sw.template.js', 'utf-8')
        .replaceAll('__VERSION__', version)
        .replaceAll('__ARCHIVOS__', JSON.stringify(archivos))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: codigo })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: funciona igual en la raíz de un dominio o en una subcarpeta (GitHub Pages).
  base: './',
  plugins: [react(), serviceWorker()],
})
