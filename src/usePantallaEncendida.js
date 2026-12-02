import { useEffect } from "react";

// Pide al navegador que no apague la pantalla mientras la app está visible
// (Screen Wake Lock API). El navegador suelta el bloqueo al cambiar de pestaña
// o bloquear el teléfono, así que se vuelve a pedir al regresar.
// Si el navegador no lo soporta, no hace nada.
export default function usePantallaEncendida() {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;

    let bloqueo = null;
    let activo = true;

    async function pedir() {
      if (document.visibilityState !== "visible" || (bloqueo && !bloqueo.released)) return;
      try {
        const nuevo = await navigator.wakeLock.request("screen");
        if (activo) bloqueo = nuevo;
        else nuevo.release();
      } catch {
        // p. ej. modo ahorro de batería: se ignora
      }
    }

    pedir();
    document.addEventListener("visibilitychange", pedir);

    return () => {
      activo = false;
      document.removeEventListener("visibilitychange", pedir);
      bloqueo?.release().catch(() => {});
    };
  }, []);
}
