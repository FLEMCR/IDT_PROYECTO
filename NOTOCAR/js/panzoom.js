/* =========================================================================
 * panzoom.js - Pan & zoom del lienzo
 * =========================================================================
 * - vista: estado de pan & zoom (vista actual, fuente de verdad)
 * - REGLA: la rueda NORMAL solo PANEA. El zoom es Shift/Ctrl/Cmd + rueda y
 *   el pellizca en movil (ver gestos.js).
 * - Paneo 1:1 con el scroll (sin lag): los deltas se aplican directamente
 *   a la vista -> se siente natural en trackpad y mouse.
 * ========================================================================= */

import { lienzo, mundo, vista, estado } from './estado.js';
import { ZOOM_MIN, ZOOM_MAX, GRID_SIZE, GRID_SUB } from './configuracion.js';

/** Mueve la vista por delta (en px de pantalla) y actualiza la rejilla. */
export const moverPorRueda = (deltaX, deltaY) => {
  vista.x -= deltaX;
  vista.y -= deltaY;
  aplicarTransformacion();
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
  aplicarTransformacion();
};

