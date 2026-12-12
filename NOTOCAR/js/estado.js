/* =========================================================================
 * estado.js - Estado global mutable y referencias al DOM (un solo lugar)
 * =========================================================================
 * El estado vive en objetos/Maps exportados: cualquier modulo puede leerlos y
 * mutarlos sin tener que importar una copia congelada.
 * ========================================================================= */

/* ---- Referencias DOM (lienzo) ---- */
export const lienzo = document.getElementById('lienzo');
export const mundo = document.getElementById('mundo');
export const capaConexiones = document.getElementById('conexiones');
export const cargador = document.getElementById('cargador');
export const poolSnap = document.getElementById('pool-snap');
export const modal = document.getElementById('modal-confirmacion');

/* ---- Datos ---- */
export const vista = { x: 0, y: 0, escala: 1 }; // vista de pan & zoom
export const notas = new Map(); // id -> { el, datos }
export const pools = new Map(); // id -> { el, datos }
export const conexiones = new Map(); // id -> { de, para, id }

/* ---- mutable views ---- */
export const estado = {
  refsFirebase: null,
  contadorZ: 10,
  notaEnfocada: null,
  poolEnfocado: null,
  cancelarArrastreActivo: null,
  ultimoToqueLinea: 0,
  ultimoToqueLineaX: 0,
  ultimoToqueLineaY: 0,
  gestoTactil: null,
  panning: null,
  punteros: new Map(),
  pinzaDiametroInicial: 1,
  pinzaEscalaInicial: 1,
  rejillaVisible: localStorage.getItem('ideas_grid') !== '0',
};

/* =========================================================================
 * Focus: notas / pools
 * ========================================================================= */
export const enfocarNota = (id) => {
  estado.notaEnfocada = id;
  estado.poolEnfocado = null;
  pools.forEach((p) => p.el.classList.remove('pool-enfocado'));
  notas.forEach((n, nid) => {
    const on = nid === id;
    n.el.classList.toggle('nota-enfocada', on);
  });
};

export const enfocarPool = (id) => {
  estado.poolEnfocado = id;
  estado.notaEnfocada = null;
  notas.forEach((n) => n.el.classList.remove('nota-enfocada'));
  pools.forEach((p, pid) => {
    if (p.el) p.el.classList.toggle('pool-enfocado', pid === id);
  });
};

export const limpiarEnfoque = () => {
  estado.notaEnfocada = null;
  estado.poolEnfocado = null;
  notas.forEach((n) => n.el.classList.remove('nota-enfocada'));
  pools.forEach((p) => p.el.classList.remove('pool-enfocado'));
  // al arrastrar el lienzo, cierra el foco de texto (teclado) para que el movil
  // vuelva a la navegacion rapido
  const el = document.activeElement;
  if (el && typeof el.blur === 'function' && (el.classList.contains('texto') || el.classList.contains('pool-nombre'))) {
    el.blur();
  }
};

/* -------------------------------------------------------------------------
 * Cancelacion del arrastre activo (nota / pool / redimensionar)
 * ----------------------------------------------------------------------- */
export const registrarCancelar = (fn) => {
  estado.cancelarArrastreActivo = fn;
};

export const cancelarArrastrePendiente = () => {
  if (estado.cancelarArrastreActivo) {
    try {
      estado.cancelarArrastreActivo();
    } catch (_) {}
    estado.cancelarArrastreActivo = null;
  }
};

/* -------------------------------------------------------------------------
 * Loader de arranque
 * ----------------------------------------------------------------------- */
export const ocultarCargador = () => {
  if (!cargador || cargador.classList.contains('oculto')) return;
  cargador.classList.add('oculto');
  setTimeout(() => cargador.remove(), 450);
};
