const SETTLE_MS = 8000;
const USER_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown'];

// Mantiene a la vista la sección del hash mientras el contenido asíncrono cambia la altura de la página.
// Se detiene al primer gesto del usuario o pasados unos segundos. Devuelve la función que lo detiene.
export function keepAnchorInView(): () => void {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id || typeof ResizeObserver === 'undefined') {
    return () => undefined;
  }

  const observer = new ResizeObserver(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  });
  observer.observe(document.body);

  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    USER_EVENTS.forEach(name => window.removeEventListener(name, stop));
  };
  const timer = setTimeout(stop, SETTLE_MS);
  USER_EVENTS.forEach(name => window.addEventListener(name, stop, { passive: true }));

  return stop;
}
