/* =========================================================================
 * panzoom.js - Pan & zoom del lienzo (movil + deslizador suave)
 * =========================================================================
 * - vista: estado de pan & zoom (vista actual)
 * - vistaObjetivo: lo que la rueda "apunta"; la vista se acerca suavemente
 *   con una animacion por cuadros (requestAnimationFrame) -> paneo diagonar
 *   y por rueda, siempre suave
 * - La rueda normal solo PANEA (vertical u horizontal); el zoom es
 *   Shift/Ctrl/Cmd + rueda y el pellizca en movil (ver gestos.js).
 * ========================================================================= */

import { lienzo, mundo, vista, estado } from './estado.js';
import { ZOOM_MIN, ZOOM_MAX, GRID_SIZE, GRID_SUB } from './configuracion.js';

/* -------------------------------------------------------------------------
 * Suevo de paneo por rueda
 * ----------------------------------------------------------------------- */
export const vistaObjetivo = { x: 0, y: 0 };
let animando = false;
let ultimo = 0;

export const sincronizarObjetivo = () => {
  vistaObjetivo.x = vista.x;
  vistaObjetivo.y = vista.y;
};

const animarScroll = () => {
  if (animando) return;
  animando = true;
  ultimo = performance.now();
  const paso = (ahora) => {
    const dt = Math.min(0.05, (ahora - ultimo) / 1000);
    ultimo = ahora;
    // Suavizado exponencial por frame: reacciona rapido (t ~0.24 a 60fps)
    // pero tarda un poco en converger, dando una sensacion de suave.
    const t = 1 - Math.exp(-dt * 20);
    const dx = vistaObjetivo.x - vista.x;
    const dy = vistaObjetivo.y - vista.y;
    // epsilon un poco mayor para detener el loop pronto y no parpadear
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
      vista.x = vistaObjetivo.x;
      vista.y = vistaObjetivo.y;
      animando = false;
      aplicarTransformacion();
      return;
    }
    vista.x += dx * t;
    vista.y += dy * t;
    aplicarTransformacion();
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};

/** Mueve la vista objetivo por delta (en px de pantalla) y anima. */
export const moverPorRueda = (deltaX, deltaY) => {
  vistaObjetivo.x -= deltaX;
  vistaObjetivo.y -= deltaY;
  animarScroll();
};

/* -------------------------------------------------------------------------
 * Transformacion: mundo + rejilla
 * ----------------------------------------------------------------------- */
export const aplicarTransformacion = () => {
  mundo.style.transform = `translate(${vista.x}px, ${vista.y}px) scale(${vista.escala})`;
  if (!estado.rejillaVisible) {
    lienzo.style.backgroundImage = 'none';
    lienzo.style.backgroundSize = 'auto';
    return;
  }
  // Cuadricula tipo draw.io: cada cuadrado principal (40px) lleva una rejilla
  // fina de 4x4 cuadraditos (10px). En zoom bajo la rejilla fina se oculta
  // para no ensuciar.
  const tam = GRID_SIZE * vista.escala;
  if (vista.escala >= 0.45) {
    const min = tam / GRID_SUB;
    lienzo.style.backgroundImage =
      'linear-gradient(#3a3f50 1px, transparent 1px), linear-gradient(90deg, #3a3f50 1px, transparent 1px), linear-gradient(#242832 1px, transparent 1px), linear-gradient(90deg, #242832 1px, transparent 1px)';
    lienzo.style.backgroundSize = `${tam}px ${tam}px, ${tam}px ${tam}px, ${min}px ${min}px, ${min}px ${min}px`;
  } else {
    lienzo.style.backgroundImage = 'linear-gradient(#2a2d38 1px, transparent 1px), linear-gradient(90deg, #2a2d38 1px, transparent 1px)';
    lienzo.style.backgroundSize = `${tam}px ${tam}px`;
  }
  lienzo.style.backgroundPosition = `${vista.x}px ${vista.y}px`;
};

export const pantallaAMundo = (pantallaX, pantallaY) => {
  const rect = lienzo.getBoundingClientRect();
  return {
    x: (pantallaX - rect.left - vista.x) / vista.escala,
    y: (pantallaY - rect.top - vista.y) / vista.escala,
  };
};

export const aplicarZoomEnPunto = (mx, my, factor) => {
  const nuevaEscala = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, vista.escala * factor));
  vista.x = mx - (mx - vista.x) * (nuevaEscala / vista.escala);
  vista.y = my - (my - vista.y) * (nuevaEscala / vista.escala);
  vista.escala = nuevaEscala;
  sincronizarObjetivo();
  aplicarTransformacion();
};

export const hacerZoomPor = (factor) => {
  const rect = lienzo.getBoundingClientRect();
  aplicarZoomEnPunto(rect.width / 2, rect.height / 2, factor);
};

export const centralizarEnLienzo = () => {
  const rect = lienzo.getBoundingClientRect();
  vista.escala = 1;
  vista.x = rect.width / 2;
  vista.y = rect.height / 2;
  sincronizarObjetivo();
  aplicarTransformacion();
};

/**
 * Ajusta la vista a una caja de contenido (minx/miny/maxx/maxy) para que quepa
 * en el lienzo con margen.
 */
export const ajustarVista = (minx, miny, maxx, maxy) => {
  const rect = lienzo.getBoundingClientRect();
  if (!isFinite(minx) || !isFinite(maxx)) {
    centralizarEnLienzo();
    return;
  }
  const pad = 40;
  const w = Math.max(1, maxx - minx),
    h = Math.max(1, maxy - miny);
  const escala = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.min((rect.width - pad * 2) / w, (rect.height - pad * 2) / h)));
  vista.escala = escala;
  vista.x = rect.width / 2 - ((minx + maxx) / 2) * escala;
  vista.y = rect.height / 2 - ((miny + maxy) / 2) * escala;
  sincronizarObjetivo();
  aplicarTransformacion();
};
