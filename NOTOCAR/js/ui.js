/* =========================================================================
 * ui.js - Botones de la barra, atajos de teclado y escape
 * ========================================================================= */

import { estado, modal, notas, pools, lienzo } from './estado.js';
import { centralizarEnLienzo, hacerZoomPor, ajustarVista, aplicarTransformacion } from './panzoom.js';
import { agregarNota } from './notas.js';
import { agregarPool, moverPoolConNotas } from './pools.js';
import { pedirBorradoNota, moverNota } from './notas.js';
import { cerrarModal } from './modal.js';

/* -------------------------------------------------------------------------
 * Botones de la barra
 * ----------------------------------------------------------------------- */
// Caja envolvente de todo el contenido (notas y pools)
const cajaDeContenido = () => {
  let minx = Infinity,
    miny = Infinity,
    maxx = -Infinity,
    maxy = -Infinity;
  notas.forEach((n) => {
    const el = n.el;
    if (el) {
      const w = el.offsetWidth || 200,
        h = el.offsetHeight || 130;
      minx = Math.min(minx, n.datos.x || 0);
      miny = Math.min(miny, n.datos.y || 0);
      maxx = Math.max(maxx, (n.datos.x || 0) + w);
      maxy = Math.max(maxy, (n.datos.y || 0) + h);
    }
  });
  pools.forEach((p) => {
    const w = p.datos.w || 520,
      h = p.datos.h || 360;
    minx = Math.min(minx, p.datos.x || 0);
    miny = Math.min(miny, p.datos.y || 0);
    maxx = Math.max(maxx, (p.datos.x || 0) + w);
    maxy = Math.max(maxy, (p.datos.y || 0) + h);
  });
  return { minx, miny, maxx, maxy };
};

const ajustarATodo = () => {
  const { minx, miny, maxx, maxy } = cajaDeContenido();
  ajustarVista(minx, miny, maxx, maxy);
};

export const toggleRejilla = () => {
  estado.rejillaVisible = !estado.rejillaVisible;
  localStorage.setItem('ideas_grid', estado.rejillaVisible ? '1' : '0');
  aplicarTransformacion();
  const boton = document.getElementById('boton-rejilla');
  if (boton) boton.classList.toggle('activa', estado.rejillaVisible);
};

export const configurarBarra = () => {
  document.getElementById('boton-nueva-nota').addEventListener('click', () => {
    const rect = lienzo.getBoundingClientRect();
    agregarNota(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });
  document.getElementById('boton-pool').addEventListener('click', agregarPool);
  document.getElementById('boton-zoom-mas').addEventListener('click', () => hacerZoomPor(1.2));
  document.getElementById('boton-zoom-menos').addEventListener('click', () => hacerZoomPor(1 / 1.2));
  document.getElementById('boton-centralizar').addEventListener('click', centralizarEnLienzo);
  document.getElementById('boton-ajustar').addEventListener('click', ajustarATodo);
  document.getElementById('boton-rejilla').addEventListener('click', toggleRejilla);
  // Estado inicial del botón de rejilla
  const botonAjustar = document.getElementById('boton-rejilla');
  if (botonAjustar) botonAjustar.classList.toggle('activa', estado.rejillaVisible);
};

/* -------------------------------------------------------------------------
 * Atajos de teclado
 * ----------------------------------------------------------------------- */
export const aplicarTeclas = () => {
  document.addEventListener('keydown', (e) => {
    const modalAbierto = !modal.classList.contains('oculto');
    if (e.key === 'Escape') {
      if (modalAbierto) cerrarModal();
      return;
    }
    if (modalAbierto) return;

    const activo = document.activeElement;
    const escribiendo = activo && (activo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(activo.tagName));
    if (escribiendo) return;

    // Flechas: mover nota o pool enfocado milimetricamente (2px por tecla)
    if (e.key.startsWith('Arrow')) {
      const paso = 2;
      const dx = e.key === 'ArrowLeft' ? -paso : e.key === 'ArrowRight' ? paso : 0;
      const dy = e.key === 'ArrowUp' ? -paso : e.key === 'ArrowDown' ? paso : 0;
      if (estado.notaEnfocada && notas.has(estado.notaEnfocada)) {
        e.preventDefault();
        moverNota(estado.notaEnfocada, dx, dy);
        return;
      }
      if (estado.poolEnfocado && pools.has(estado.poolEnfocado)) {
        e.preventDefault();
        moverPoolConNotas(estado.poolEnfocado, dx, dy);
        return;
      }
      return;
    }

    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (estado.notaEnfocada && notas.has(estado.notaEnfocada)) {
        e.preventDefault();
        pedirBorradoNota(estado.notaEnfocada);
      }
      return;
    }
    // Atajos de zoom/grid (sin teclar en un campo de texto)
    if (e.key === '+' || e.key === '=') {
      hacerZoomPor(1.2);
      return;
    }
    if (e.key === '-' || e.key === '_') {
      hacerZoomPor(1 / 1.2);
      return;
    }
    if (e.key === '0') {
      ajustarATodo();
      return;
    }
    if (e.key === '1') {
      centralizarEnLienzo();
      return;
    }
    if (e.key.toLowerCase() === 'g') {
      toggleRejilla();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'n' || e.key === 'N')) {
      e.preventDefault();
      agregarPool();
      return;
    }
  });
};
