/* =========================================================================
 * gestos.js - Gestures: mueve/zoom/pinza/tap en todo el lienzo
 * =========================================================================
 * Tap en nota seleccionada  -> arrastre (si se mueve) o toque (foco)
 * Tap en nota NO seleccionada -> selecciona la nota
 * Tap en pool seleccionado  -> arrastre (o toque)
 * Tap en pool NO seleccionado -> selecciona el pool
 * Drag del fondo (mouse o tactil) -> paneo del lienzo
 * Pellizca en movil -> zoom a punto de contacto
 * Rueda normal -> paneo (vertical y horizontal)
 * Shift/Ctrl/Cmd + rueda -> zoom en cursor
 * ========================================================================= */

import { estado, vista, lienzo, notas, enfocarNota, enfocarPool, limpiarEnfoque, cancelarArrastrePendiente } from './estado.js';
import { aplicarTransformacion, aplicarZoomEnPunto, moverPorRueda, sincronizarObjetivo } from './panzoom.js';
import { hacerArrastreNota } from './notas.js';
import { iniciarArrastrePool } from './pools.js';
import { ZOOM_MIN, ZOOM_MAX } from './configuracion.js';

const momentoCentro = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

export const aplicarGestos = () => {
  lienzo.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') {
      // Segundo dedo: se cancela el gesto anterior y entra pinza de zoom
      if (estado.punteros.size + 1 >= 2) {
        estado.gestoTactil = null;
        estado.panning = null;
        cancelarArrastrePendiente();
        try {
          lienzo.setPointerCapture(e.pointerId);
        } catch (_) {}
        estado.punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (estado.punteros.size === 2) {
          const p = [...estado.punteros.values()];
          estado.pinzaDiametroInicial = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
          estado.pinzaEscalaInicial = vista.escala;
        }
        return;
      }
      // Elementos que se manejan con sus propios eventos (conexion, resize, nombre, botones)
      const skip =
        e.target.closest('.asa') ||
        e.target.closest('.pool-handle') ||
        e.target.closest('.pool-nombre') ||
        e.target.closest('.pool-borrar') ||
        e.target.closest('.pool-divisor') ||
        e.target.closest('.reacciones') ||
        e.target.closest('.editar') ||
        e.target.closest('.borrar') ||
        e.target.closest('.conexiones');
      if (skip) return;
      try {
        lienzo.setPointerCapture(e.pointerId);
      } catch (_) {}
      estado.punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const notaEl = e.target.closest('.nota');
      const poolEl = e.target.closest('.pool');
      const notaId = notaEl ? notaEl.dataset.id : null;
      const poolId = poolEl ? poolEl.dataset.id : null;
      const inTexto = e.target.closest('.texto') !== null;
      if (notaId && estado.notaEnfocada === notaId) {
        // Nota YA seleccionada: se arrastra (si se mueve) o se toca (foco)
        estado.gestoTactil = { tipo: 'pend', notaId, inTexto, startX: e.clientX, startY: e.clientY };
        return;
      }
      if (poolId && estado.poolEnfocado === poolId) {
        // Pool YA seleccionado: se arrastra (si se mueve) o se toca
        estado.gestoTactil = { tipo: 'pend', poolId, startX: e.clientX, startY: e.clientY };
        return;
      }
      // Elemento NO seleccionado o fondo: panear + toque candidato
      estado.panning = { x: e.clientX, y: e.clientY, origenX: vista.x, origenY: vista.y };
      estado.gestoTactil = { tipo: 'pan', notaId, poolId, inTexto, startX: e.clientX, startY: e.clientY };
      return;
    }
    // ----------------------------------------------------------------------
    // MOUSE: el fondo mueve el lienzo; nota/pool los manejan sus propios handlers
    // ----------------------------------------------------------------------
    if (e.target.closest('.nota')) return;
    if (e.target.closest('.conexiones')) return;
    if (e.target.closest('.pool-handle')) return;
    if (e.target.closest('.pool-header')) return;
    if (e.target.closest('.pool')) return;
    limpiarEnfoque();
    try {
      lienzo.setPointerCapture(e.pointerId);
    } catch (_) {}
    estado.punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (estado.punteros.size === 1) {
      estado.panning = { x: e.clientX, y: e.clientY, origenX: vista.x, origenY: vista.y };
    } else if (estado.punteros.size === 2) {
      const p = [...estado.punteros.values()];
      estado.pinzaDiametroInicial = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
      estado.pinzaEscalaInicial = vista.escala;
      estado.panning = null;
    }
  });

  lienzo.addEventListener('pointermove', (e) => {
    if (!estado.punteros.has(e.pointerId)) return;
    estado.punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (e.pointerType === 'touch') {
      if (estado.gestoTactil && estado.gestoTactil.tipo === 'pend' && estado.punteros.size === 1) {
        const g = estado.gestoTactil;
        const dist = Math.hypot(e.clientX - g.startX, e.clientY - g.startY);
        if (dist < 9) return; // toque no debe mover la vista
        // Activar el arrastre del objeto seleccionado
        estado.gestoTactil = { tipo: 'drag' };
        if (g.notaId) {
          const nota = notas.get(g.notaId);
          if (nota) {
            estado.contadorZ += 1;
            nota.el.style.zIndex = estado.contadorZ;
            const texto = nota.el.querySelector('.texto');
            if (texto && typeof texto.blur === 'function') texto.blur();
            hacerArrastreNota(g.notaId, nota, g.startX, g.startY, nota.datos.x || 0, nota.datos.y || 0);
          }
        } else if (g.poolId) {
          iniciarArrastrePool(
            { clientX: g.startX, clientY: g.startY, pointerType: 'touch', preventDefault() {}, stopPropagation() {} },
            g.poolId,
          );
        }
        return;
      }
      if (estado.gestoTactil && estado.gestoTactil.tipo === 'drag') return; // el arrastre corre por window
      if (estado.punteros.size >= 2) {
        const p = [...estado.punteros.values()];
        const diametro = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
        const rect = lienzo.getBoundingClientRect();
        const m = momentoCentro(p[0], p[1]);
        const mX = m.x - rect.left,
          mY = m.y - rect.top;
        const nuevaEscala = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, estado.pinzaEscalaInicial * (diametro / estado.pinzaDiametroInicial)));
        vista.x = mX - (mX - vista.x) * (nuevaEscala / vista.escala);
        vista.y = mY - (mY - vista.y) * (nuevaEscala / vista.escala);
        vista.escala = nuevaEscala;
        sincronizarObjetivo();
        aplicarTransformacion();
        return;
      }
      if (estado.panning) {
        vista.x = estado.panning.origenX + (e.clientX - estado.panning.x);
        vista.y = estado.panning.origenY + (e.clientY - estado.panning.y);
        sincronizarObjetivo();
        aplicarTransformacion();
      }
      return;
    }
    if (estado.punteros.size >= 2) {
      const p = [...estado.punteros.values()];
      const diametro = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
      const rect = lienzo.getBoundingClientRect();
      const m = momentoCentro(p[0], p[1]);
      const mX = m.x - rect.left,
        mY = m.y - rect.top;
      const nuevaEscala = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, estado.pinzaEscalaInicial * (diametro / estado.pinzaDiametroInicial)));
      vista.x = mX - (mX - vista.x) * (nuevaEscala / vista.escala);
      vista.y = mY - (mY - vista.y) * (nuevaEscala / vista.escala);
      vista.escala = nuevaEscala;
      sincronizarObjetivo();
      aplicarTransformacion();
    } else if (estado.panning) {
      vista.x = estado.panning.origenX + (e.clientX - estado.panning.x);
      vista.y = estado.panning.origenY + (e.clientY - estado.panning.y);
      sincronizarObjetivo();
      aplicarTransformacion();
    }
  });

  const finalizarPuntero = (e) => {
    estado.punteros.delete(e.pointerId);
    if (estado.punteros.size < 2) estado.pinzaDiametroInicial = 1;
    if (e.pointerType === 'touch') {
      const g = estado.gestoTactil;
      estado.gestoTactil = null;
      if (g) {
        const movido = Math.hypot(e.clientX - g.startX, e.clientY - g.startY);
        if (g.tipo === 'pend') {
          // Toque en objeto ya seleccionado: foco si fue sobre el texto
          if (g.notaId && g.inTexto) {
            const nota = notas.get(g.notaId);
            const texto = nota?.el.querySelector('.texto');
            if (texto && typeof texto.focus === 'function') texto.focus();
          }
        } else if (g.tipo === 'pan' && movido < 9) {
          // Toque/click en un elemento no seleccionado -> seleccionarlo
          if (g.notaId) {
            const nota = notas.get(g.notaId);
            if (nota) {
              estado.contadorZ += 1;
              nota.el.style.zIndex = estado.contadorZ;
              enfocarNota(g.notaId);
              if (g.inTexto) {
                const texto = nota.el.querySelector('.texto');
                if (texto && typeof texto.focus === 'function') texto.focus();
              }
            }
          } else if (g.poolId) {
            enfocarPool(g.poolId);
          } else {
            // fondo: deseleccionar
            limpiarEnfoque();
          }
        }
      }
    }
    if (estado.punteros.size === 0) estado.panning = null;
    sincronizarObjetivo();
  };
  lienzo.addEventListener('pointerup', finalizarPuntero);
  lienzo.addEventListener('pointercancel', finalizarPuntero);

  // Rueda NORMAL: mueve el lienzo (del eje mayor: vertical o horizontal).
  // Shift + rueda o Ctrl/Cmd + rueda: zoom (estilo draw.io). Pellizca: zoom.
  lienzo.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const hacerZoom = e.shiftKey || e.ctrlKey || e.metaKey;
      if (hacerZoom) {
        const rect = lienzo.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const factor = e.deltaY < 0 ? 1.11 : 1 / 1.11;
        aplicarZoomEnPunto(mx, my, factor);
        return;
      }
      // Normalizar el delta del navegador a px: deltaMode 0 = px, 1 = lineas, 2 = paginas.
      const normalizar = (valor) => {
        if (e.deltaMode === 1) return valor * 40;
        if (e.deltaMode === 2) return valor * 400;
        return valor;
      };
      const dx = normalizar(e.deltaX);
      const dy = normalizar(e.deltaY);
      // Pan normal (suave): aplicar AMBOS ejes en cada evento -> diagonal/vertical/
      // horizontal funcionan de forma coherente
      moverPorRueda(dx, dy);
    },
    { passive: false },
  );
};
