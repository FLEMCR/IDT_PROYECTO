/* =========================================================================
 * pools.js - Pools (carriles con nombre, resizable, pegable y divisor)
 * ========================================================================= */

import { estado, vista, pools, notas, mundo, poolSnap, lienzo, enfocarPool } from './estado.js';
import { pantallaAMundo } from './panzoom.js';
import { persistirPool, persistirBorradoPool, persistirNota } from './almacenamiento.js';
import { pintarConexiones } from './conexiones.js';
import { abrirModal } from './modal.js';
import { GAP_POOL, RADIO_SNAP, GRID_PASO } from './configuracion.js';

/* -------------------------------------------------------------------------
 * Geometría
 * ----------------------------------------------------------------------- */
export const puntoDentro = (notaDatos, poolDatos) => {
  const centroX = notaDatos.x + 100;
  const centroY = notaDatos.y + 65;
  return centroX > poolDatos.x && centroX < poolDatos.x + poolDatos.w && centroY > poolDatos.y && centroY < poolDatos.y + poolDatos.h;
};

const mostrarSnap = (cand) => {
  poolSnap.hidden = false;
  poolSnap.style.left = cand.x + 'px';
  poolSnap.style.top = cand.y + 'px';
  poolSnap.style.width = cand.w + 'px';
  poolSnap.style.height = cand.h + 'px';
};

const ocultarSnap = () => {
  poolSnap.hidden = true;
};

const buscarSnapY = (id, nx, ny, nw, nh) => {
  let mejor = null,
    mejorDistancia = Infinity;
  for (const [pid, p] of pools) {
    if (pid === id) continue;
    const d = p.datos;
    const overlapX = Math.min(nx + nw, d.x + d.w) - Math.max(nx, d.x);
    if (overlapX < nw * 0.25) continue;
    if (ny + nh <= d.y) {
      const space = d.y - (ny + nh);
      if (space >= 0 && space < RADIO_SNAP) {
        const cand = { x: d.x, y: d.y - nh - GAP_POOL, w: nw, h: nh };
        const dist = Math.abs(cand.y - ny);
        if (dist < mejorDistancia) {
          mejorDistancia = dist;
          mejor = cand;
        }
      }
    } else if (ny >= d.y + d.h) {
      const space = ny - (d.y + d.h);
      if (space >= 0 && space < RADIO_SNAP) {
        const cand = { x: d.x, y: d.y + d.h + GAP_POOL, w: nw, h: nh };
        const dist = Math.abs(cand.y - ny);
        if (dist < mejorDistancia) {
          mejorDistancia = dist;
          mejor = cand;
        }
      }
    }
  }
  return mejor;
};

// Ajustar el ancho del header/titulo si el pool se hace mas angosto
const ajustarAnchoHeader = (id) => {
  const pool = pools.get(id);
  if (!pool) return;
  const hw = pool.datos.headerW;
  if (!hw) return;
  const max = Math.max(56, (pool.datos.w || 520) - 80);
  if (hw <= max) return;
  pool.datos.headerW = max;
  const headerEl = pool.el.querySelector('.pool-header');
  if (headerEl) {
    headerEl.style.width = max + 'px';
    headerEl.style.flexBasis = max + 'px';
  }
  persistirPool(id, pool.datos);
};

/* -------------------------------------------------------------------------
 * Creación del pool (con divisor de titulo arrastrable)
 * ----------------------------------------------------------------------- */
export const crearElementoPool = (id, datos) => {
  const el = document.createElement('div');
  el.className = 'pool';
  el.dataset.id = id;

  const header = document.createElement('div');
  header.className = 'pool-header';

  const nombre = document.createElement('span');
  nombre.className = 'pool-nombre';
  nombre.contentEditable = 'true';
  nombre.setAttribute('spellcheck', 'false');
  nombre.textContent = datos.nombre || 'Pool';

  const botonBorrar = document.createElement('button');
  botonBorrar.className = 'pool-borrar';
  botonBorrar.type = 'button';
  botonBorrar.title = 'Borrar pool';
  botonBorrar.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  header.appendChild(nombre);
  header.appendChild(botonBorrar);

  const divisor = document.createElement('div');
  divisor.className = 'pool-divisor';
  divisor.setAttribute('role', 'separator');
  divisor.setAttribute('aria-orientation', 'vertical');
  divisor.setAttribute('tabindex', '0');
  divisor.title = 'Arrastra para ajustar el título · Doble clic para encajarlo en una línea';

  const cuerpo = document.createElement('div');
  cuerpo.className = 'pool-cuerpo';

  // Handles de estiramiento por costado/esquina
  const HANDLE_DIRS = [
    { key: 'tl', cls: 'pool-handle-tl' },
    { key: 'tr', cls: 'pool-handle-tr' },
    { key: 'bl', cls: 'pool-handle-bl' },
    { key: 'br', cls: 'pool-handle-br' },
    { key: 'n', cls: 'pool-handle-n' },
    { key: 's', cls: 'pool-handle-s' },
    { key: 'w', cls: 'pool-handle-w' },
    { key: 'e', cls: 'pool-handle-e' },
  ];
  for (const { key, cls } of HANDLE_DIRS) {
    const hd = document.createElement('div');
    hd.className = `pool-handle ${cls}`;
    hd.dataset.dir = key;
    hd.title = 'Estira el pool';
    el.appendChild(hd);
    hd.addEventListener('pointerdown', (e) => {
      // Movil: los handles solo se ven cuando el pool está seleccionado
      if (e.pointerType === 'touch' && estado.poolEnfocado !== id) return;
      enfocarPool(id);
      iniciarArrastreResize(e, id, key);
    });
  }

  el.appendChild(header);
  el.appendChild(divisor);
  el.appendChild(cuerpo);
  mundo.appendChild(el);

  const pool = { el, datos: { ...datos } };
  pools.set(id, pool);
  actualizarElementoPool(id, datos);

  // ---- Ancho del título (header): arrastrable + auto-ajuste ----
  const headerW = () => pool.datos.headerW || (window.innerWidth <= 560 ? 110 : 128);
  const limiteHeader = (w) => Math.max(56, Math.min(w, (pool.datos.w || 520) - 80));
  const aplicarHeaderW = (nuevo) => {
    const w = limiteHeader(nuevo);
    pool.datos.headerW = w;
    header.style.width = w + 'px';
    header.style.flexBasis = w + 'px';
  };
  const autoFitTitulo = () => {
    const prev = nombre.style.whiteSpace;
    nombre.style.whiteSpace = 'nowrap';
    const requerido = Math.ceil(nombre.scrollWidth) + 24;
    nombre.style.whiteSpace = prev;
    const actual = headerW();
    if (requerido > actual + 4) {
      aplicarHeaderW(requerido);
      persistirPool(id, pool.datos);
    }
  };
  aplicarHeaderW(headerW());

  const iniciarDividir = (e) => {
    e.preventDefault();
    e.stopPropagation();
    enfocarPool(id);
    try {
      divisor.focus({ preventScroll: true });
    } catch (_) {}
    const startX = e.clientX;
    const startW = headerW();
    pool.el.classList.add('pool-ajustando');
    let nuevo = startW;
    const alMover = (ev) => {
      const dw = (ev.clientX - startX) / vista.escala;
      nuevo = limiteHeader(startW + dw);
      aplicarHeaderW(nuevo);
    };
    const alSoltar = () => {
      window.removeEventListener('pointermove', alMover);
      window.removeEventListener('pointerup', alSoltar);
      window.removeEventListener('pointercancel', alSoltar);
      pool.el.classList.remove('pool-ajustando');
      if (Math.abs(nuevo - startW) > 0.5) persistirPool(id, pool.datos);
    };
    window.addEventListener('pointermove', alMover);
    window.addEventListener('pointerup', alSoltar);
    window.addEventListener('pointercancel', alSoltar);
  };
  divisor.addEventListener('pointerdown', iniciarDividir);
  divisor.addEventListener('dblclick', (e) => {
    e.preventDefault();
    e.stopPropagation();
    autoFitTitulo();
  });
  nombre.addEventListener('dblclick', (e) => {
    e.preventDefault();
    autoFitTitulo();
  });

  const moverDesdeCabecera = (e) => {
    if (e.pointerType === 'touch') return; // movil: el lienzo gestiona el gesto
    if (e.target.closest('.pool-nombre')) return;
    if (e.target.closest('.pool-borrar')) return;
    // Clic fuera del nombre -> deja de editar el nombre
    nombre.blur();
    enfocarPool(id);
    iniciarArrastrePool(e, id);
  };
  header.addEventListener('pointerdown', moverDesdeCabecera);
  cuerpo.addEventListener('pointerdown', (e) => {
    nombre.blur();
    // En movil (táctil) el interior del pool NO arrastra el pool: permite
    // arrastrar el fondo para moverse. El header/border sigue arrastrando.
    if (e.pointerType === 'touch') return;
    enfocarPool(id);
    iniciarArrastrePool(e, id);
  });

  nombre.addEventListener('input', () => {
    pool.datos.nombre = nombre.innerText.trim();
    persistirPool(id, pool.datos);
    // Si el titulo se vuelve muy grande, amplia el titulo para que quepa en una linea
    autoFitTitulo();
  });

  botonBorrar.addEventListener('click', () => {
    pedirBorradoPool(id);
  });

  return pool;
};

export const actualizarElementoPool = (id, datos) => {
  const pool = pools.get(id);
  if (!pool) return;
  pool.datos = { ...pool.datos, ...datos };
  pool.el.style.left = (pool.datos.x || 0) + 'px';
  pool.el.style.top = (pool.datos.y || 0) + 'px';
  pool.el.style.width = (pool.datos.w || 520) + 'px';
  pool.el.style.height = (pool.datos.h || 360) + 'px';
  const headerEl = pool.el.querySelector('.pool-header');
  if (headerEl) {
    const w = pool.datos.headerW || (window.innerWidth <= 560 ? 110 : 128);
    headerEl.style.width = w + 'px';
    headerEl.style.flexBasis = w + 'px';
  }
  const nombreEl = pool.el.querySelector('.pool-nombre');
  if (document.activeElement !== nombreEl) nombreEl.textContent = pool.datos.nombre || '';
};

export const eliminarElementoPool = (id) => {
  const pool = pools.get(id);
  if (pool) pool.el.remove();
  pools.delete(id);
  pintarConexiones();
};

/** Pide confirmacion para borrar un pool y elimina su marcador. */
export const pedirBorradoPool = (id) => {
  const pool = pools.get(id);
  if (!pool) return;
  abrirModal('¿Borrar pool?', 'Las notas dentro del pool no se borran.', () => {
    pool.el.classList.add('pool-borrando');
    setTimeout(() => {
      persistirBorradoPool(id);
      eliminarElementoPool(id);
    }, 190);
  });
};

/* -------------------------------------------------------------------------
 * Arrastre del pool (mueve junto con las notas contenidas)
 * ----------------------------------------------------------------------- */
export const iniciarArrastrePool = (e, id) => {
  e.preventDefault();
  const pool = pools.get(id);
  if (!pool) return;
  e.stopPropagation();
  const startX = e.clientX,
    startY = e.clientY;
  const origX = pool.datos.x || 0,
    origY = pool.datos.y || 0;
  const w = pool.datos.w || 520,
    h = pool.datos.h || 360;
  pool.el.classList.add('pool-arrastrando');

  const contenidas = [...notas.entries()].filter(([, n]) => puntoDentro(n.datos, pool.datos)).map(([id, n]) => ({ id, nota: n, origX: n.datos.x, origY: n.datos.y }));

  let snapActual = null;

  const alMover = (ev) => {
    const dx = (ev.clientX - startX) / vista.escala;
    const dy = (ev.clientY - startY) / vista.escala;
    const newX = origX + dx,
      newY = origY + dy;
    pool.datos.x = newX;
    pool.datos.y = newY;
    pool.el.style.left = newX + 'px';
    pool.el.style.top = newY + 'px';
    for (const c of contenidas) {
      c.nota.datos.x = c.origX + dx;
      c.nota.datos.y = c.origY + dy;
      c.nota.el.style.left = c.nota.datos.x + 'px';
      c.nota.el.style.top = c.nota.datos.y + 'px';
    }
    const snap = buscarSnapY(id, newX, newY, w, h);
    snapActual = snap;
    if (snap) mostrarSnap({ x: snap.x, y: snap.y, w, h });
    else ocultarSnap();
    pintarConexiones();
  };

  const alSoltar = () => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    pool.el.classList.remove('pool-arrastrando');
    if (snapActual) {
      poolSnap.hidden = true;
      const deltaX = snapActual.x - pool.datos.x;
      const deltaY = snapActual.y - pool.datos.y;
      pool.el.classList.add('pool-transicion');
      pool.datos.x = snapActual.x;
      pool.datos.y = snapActual.y;
      pool.el.style.left = pool.datos.x + 'px';
      pool.el.style.top = pool.datos.y + 'px';
      for (const c of contenidas) {
        c.nota.el.classList.add('nota-transicion');
        c.nota.datos.x += deltaX;
        c.nota.datos.y += deltaY;
        c.nota.el.style.left = c.nota.datos.x + 'px';
        c.nota.el.style.top = c.nota.datos.y + 'px';
      }
      setTimeout(() => {
        pool.el.classList.remove('pool-transicion');
        contenidas.forEach((c) => c.nota.el.classList.remove('nota-transicion'));
      }, 240);
    } else {
      ocultarSnap();
    }
    if (!snapActual) {
      // Snap suave a la rejilla al soltar (si no se pego a otro pool)
      pool.datos.x = Math.round(pool.datos.x / GRID_PASO) * GRID_PASO;
      pool.datos.y = Math.round(pool.datos.y / GRID_PASO) * GRID_PASO;
      pool.el.style.left = pool.datos.x + 'px';
      pool.el.style.top = pool.datos.y + 'px';
    }
    persistirPool(id, pool.datos);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
    pintarConexiones();
  };

  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
  estado.cancelarArrastreActivo = () => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    estado.cancelarArrastreActivo = null;
    persistirPool(id, pool.datos);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  };
};

/* -------------------------------------------------------------------------
 * Redimensionar (handles)
 * ----------------------------------------------------------------------- */
const DIRS_RESIZE = {
  br: { dx: 0, dy: 0, dw: 1, dh: 1 },
  bl: { dx: -1, dy: 0, dw: -1, dh: 1 },
  tr: { dx: 0, dy: -1, dw: 1, dh: -1 },
  tl: { dx: -1, dy: -1, dw: -1, dh: -1 },
  e: { dx: 0, dy: 0, dw: 1, dh: 0 },
  w: { dx: -1, dy: 0, dw: -1, dh: 0 },
  s: { dx: 0, dy: 0, dw: 0, dh: 1 },
  n: { dx: 0, dy: -1, dw: 0, dh: -1 },
};

export const iniciarArrastreResize = (e, id, dir) => {
  e.preventDefault();
  e.stopPropagation();
  const pool = pools.get(id);
  if (!pool) return;
  const d = DIRS_RESIZE[dir];
  if (!d) return;
  pool.el.classList.add('pool-resizando');
  const startX = e.clientX,
    startY = e.clientY;
  const origX = pool.datos.x || 0,
    origY = pool.datos.y || 0;
  const origW = pool.datos.w || 520,
    origH = pool.datos.h || 360;
  const minW = 260,
    minH = 160;

  const contenidas = [...notas.entries()].filter(([, n]) => puntoDentro(n.datos, { x: origX, y: origY, w: origW, h: origH })).map(([id, n]) => ({ id, nota: n }));

  let prevX = origX,
    prevY = origY;

  const alMover = (ev) => {
    const dx = (ev.clientX - startX) / vista.escala;
    const dy = (ev.clientY - startY) / vista.escala;
    let newX = origX,
      newY = origY,
      newW = origW,
      newH = origH;
    if (d.dx !== 0) {
      const proposed = origW + dx * d.dw;
      const clamp = Math.max(minW, proposed);
      newW = clamp;
      newX = origX + (origW - clamp);
    }
    if (d.dw !== 0 && d.dx === 0) {
      newW = Math.max(minW, origW + dx * d.dw);
    }
    if (d.dy !== 0) {
      const proposed = origH + dy * d.dh;
      const clamp = Math.max(minH, proposed);
      newH = clamp;
      newY = origY + (origH - clamp);
    }
    if (d.dh !== 0 && d.dy === 0) {
      newH = Math.max(minH, origH + dy * d.dh);
    }
    pool.datos.x = newX;
    pool.datos.y = newY;
    pool.datos.w = newW;
    pool.datos.h = newH;
    pool.el.style.left = newX + 'px';
    pool.el.style.top = newY + 'px';
    pool.el.style.width = newW + 'px';
    pool.el.style.height = newH + 'px';

    const deltaX = newX - prevX,
      deltaY = newY - prevY;
    if (deltaX !== 0 || deltaY !== 0) {
      for (const c of contenidas) {
        c.nota.datos.x += deltaX;
        c.nota.datos.y += deltaY;
        c.nota.el.style.left = c.nota.datos.x + 'px';
        c.nota.el.style.top = c.nota.datos.y + 'px';
      }
      prevX = newX;
      prevY = newY;
    }
    pintarConexiones();
  };
  const alSoltar = () => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    estado.cancelarArrastreActivo = null;
    pool.el.classList.remove('pool-resizando');
    persistirPool(id, pool.datos);
    ajustarAnchoHeader(id);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  };
  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
  estado.cancelarArrastreActivo = () => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    estado.cancelarArrastreActivo = null;
    pool.el.classList.remove('pool-resizando');
    persistirPool(id, pool.datos);
    ajustarAnchoHeader(id);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  };
};

/* -------------------------------------------------------------------------
 * Creación
 * ----------------------------------------------------------------------- */
const siguienteNombrePool = () => {
  let max = pools.size;
  pools.forEach((p) => {
    const m = /Pool\s+(\d+)\s*$/.exec((p.datos.nombre || '').trim());
    if (m) max = Math.max(max, parseInt(m[1], 10));
  });
  return 'Pool ' + (max + 1);
};

export const agregarPool = () => {
  const id = 'p_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  const rect = lienzo.getBoundingClientRect();
  const centro = pantallaAMundo(rect.left + rect.width / 2, rect.top + rect.height / 2);
  const nombre = siguienteNombrePool();
  const datos = {
    nombre,
    x: Math.round(centro.x - 260),
    y: Math.round(centro.y - 180),
    w: 520,
    h: 360,
  };
  crearElementoPool(id, datos);
  persistirPool(id, datos);
};

export const moverPoolConNotas = (id, dx, dy) => {
  const pool = pools.get(id);
  if (!pool) return;
  const contenidas = [...notas.entries()].filter(([, n]) => puntoDentro(n.datos, pool.datos)).map(([nid, n]) => ({ id: nid, nota: n }));
  pool.datos.x += dx;
  pool.datos.y += dy;
  pool.el.style.left = pool.datos.x + 'px';
  pool.el.style.top = pool.datos.y + 'px';
  for (const c of contenidas) {
    c.nota.datos.x += dx;
    c.nota.datos.y += dy;
    c.nota.el.style.left = c.nota.datos.x + 'px';
    c.nota.el.style.top = c.nota.datos.y + 'px';
  }
  persistirPool(id, pool.datos);
  contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  pintarConexiones();
};
