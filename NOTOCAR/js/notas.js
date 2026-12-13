/* =========================================================================
 * notas.js - Ciclo de vida de las notas (crear/editar/borrar/votos/arrastre)
 * ========================================================================= */

import { estado, vista, notas, conexiones, mundo, enfocarNota } from './estado.js';
import { PALETA_COLORES, ES_URL, CLAVE_USUARIO, GRID_PASO } from './configuracion.js';
import { pantallaAMundo } from './panzoom.js';
import { persistirNota, persistirBorradoNota } from './almacenamiento.js';
import { pintarConexiones, iniciarConexion, borrarConexion } from './conexiones.js';
import { abrirModal } from './modal.js';

/* -------------------------------------------------------------------------
 * URL
 * ----------------------------------------------------------------------- */
export const esEnlace = (texto) => {
  const match = (texto || '').match(ES_URL);
  return match ? match[1] : null;
};

/* -------------------------------------------------------------------------
 * Reacciones (a favor / en contra)
 * ----------------------------------------------------------------------- */
export const obtenerIdUsuario = () => {
  let id = localStorage.getItem(CLAVE_USUARIO);
  if (!id) {
    id = 'u_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(CLAVE_USUARIO, id);
  }
  return id;
};

export const idUsuarioActual = obtenerIdUsuario();

const contarVotos = (votos) => {
  let favor = 0,
    contra = 0;
  if (votos) {
    for (const k in votos) {
      if (votos[k] === 'favor') favor++;
      else if (votos[k] === 'contra') contra++;
    }
  }
  return { favor, contra };
};

const miVoto = (votos) => (votos && votos[idUsuarioActual]) || null;

const pintarReacciones = (nota) => {
  if (!nota || !nota.el) return;
  const votos = nota.datos.votos || {};
  const { favor, contra } = contarVotos(votos);
  const mio = miVoto(votos);
  const botonFavor = nota.el.querySelector('.reacciones .favor');
  const botonContra = nota.el.querySelector('.reacciones .contra');
  if (!botonFavor || !botonContra) return;
  botonFavor.querySelector('.contador').textContent = favor;
  botonContra.querySelector('.contador').textContent = contra;
  botonFavor.classList.toggle('activo-favor', mio === 'favor');
  botonContra.classList.toggle('activo-contra', mio === 'contra');
};

const alternarVoto = (id, direccion) => {
  const nota = notas.get(id);
  if (!nota) return;
  const votos = { ...(nota.datos.votos || {}) };
  const actual = votos[idUsuarioActual] || null;
  if (actual === direccion) delete votos[idUsuarioActual];
  else votos[idUsuarioActual] = direccion;
  nota.datos.votos = votos;
  persistirNota(id, nota.datos);
  pintarReacciones(nota);
};

/* -------------------------------------------------------------------------
 * Render
 * ----------------------------------------------------------------------- */
const pintarNota = (nota) => {
  const url = esEnlace(nota.datos.text);
  const textoEl = nota.el.querySelector('.texto');
  if (url && document.activeElement !== textoEl) {
    nota.el.classList.add('nota-enlace');
    textoEl.contentEditable = 'false';
    textoEl.innerHTML = `<a class="enlace-url" href="${url}" target="_blank" rel="noopener">${url}</a>`;
    return;
  }
  nota.el.classList.remove('nota-enlace');
  textoEl.contentEditable = 'true';
  textoEl.innerText = nota.datos.text || '';
};

/* -------------------------------------------------------------------------
 * Auto-resize: la nota crece verticalmente para seguir el texto (con tope)
 * ----------------------------------------------------------------------- */
const ALTO_MIN = 130;
const ALTO_MAX = 480;

export const ajustarAlturaNota = (nota) => {
  if (!nota || !nota.el) return;
  const el = nota.el;
  const textoEl = el.querySelector('.texto');
  if (!textoEl) return;
  const barra = el.querySelector('.barra');
  const reacciones = el.querySelector('.reacciones');
  const extra = (barra ? barra.offsetHeight : 30) + (reacciones ? reacciones.offsetHeight : 40) + 22;
  el.style.height = ''; // medir en estado natural (sin heredar la altura previa)
  let natural = textoEl.scrollHeight;
  if (!isFinite(natural) || natural <= 0) {
    // Respaldo defensivo: texto sin scrollHeight conocido (ex.: layout pendiente)
    const lineas = (textoEl.innerText || '').split('\n').length || 1;
    natural = lineas * 21 + 10;
  }
  const altura = Math.max(ALTO_MIN, Math.min(ALTO_MAX, Math.round(natural) + extra));
  el.style.height = altura + 'px';
};

export const crearElementoNota = (id, datos) => {
  const el = document.createElement('div');
  el.className = 'nota';
  el.dataset.id = id;

  // Circulo de conexion (esquina superior izquierda)
  const asa = document.createElement('button');
  asa.className = 'asa';
  asa.type = 'button';
  asa.title = 'Arrastra para conectar esta nota con otra';
  asa.setAttribute('aria-label', 'Conectar esta nota');
  asa.innerHTML =
    '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  el.appendChild(asa);

  // Barra superior (zona de arrastre + editar enlace + borrar)
  const barra = document.createElement('div');
  barra.className = 'barra';
  const botonEditar = document.createElement('button');
  botonEditar.className = 'editar';
  botonEditar.type = 'button';
  botonEditar.title = 'Editar nota';
  botonEditar.innerHTML =
    '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>';
  const botonBorrar = document.createElement('button');
  botonBorrar.className = 'borrar';
  botonBorrar.type = 'button';
  botonBorrar.title = 'Borrar nota';
  botonBorrar.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  barra.appendChild(botonEditar);
  barra.appendChild(botonBorrar);
  el.appendChild(barra);

  // Cuerpo de texto editable
  const texto = document.createElement('div');
  texto.className = 'texto';
  texto.contentEditable = 'true';
  texto.setAttribute('spellcheck', 'true');
  texto.setAttribute('aria-label', 'Texto de la nota');
  el.appendChild(texto);

  // Barra de reacciones (a favor / en contra)
  const reacciones = document.createElement('div');
  reacciones.className = 'reacciones';
  reacciones.innerHTML = `
    <button class="favor" type="button" title="A favor" aria-label="A favor">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M1 21h4V9H1v12zM23 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>
      <span class="contador">0</span>
    </button>
    <button class="contra" type="button" title="En contra" aria-label="En contra">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path transform="rotate(180 12 12)" d="M1 21h4V9H1v12zM23 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>
      <span class="contador">0</span>
    </button>
  `;
  el.appendChild(reacciones);

  mundo.appendChild(el);

  const nota = { el, datos: { ...datos } };
  notas.set(id, nota);
  actualizarElementoNota(id, datos);
  pintarNota(nota);
  // Segunda pasada deferida para que el layout mida bien (fonts, paint)
  requestAnimationFrame(() => ajustarAlturaNota(nota));

  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return; // movil: el lienzo gestiona el gesto (tap para seleccionar, arrastrar al final)
    estado.contadorZ += 1;
    nota.el.style.zIndex = estado.contadorZ;
    enfocarNota(id);
    // Clic fuera del texto -> deja de editar: flechas/teclas actuan sobre la nota
    if (e.target !== texto) texto.blur();
  });

  barra.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    iniciarArrastreNota(e, id);
  });
  texto.addEventListener('input', () => {
    nota.datos.text = texto.innerText;
    ajustarAlturaNota(nota);
    persistirNota(id, nota.datos);
  });
  texto.addEventListener('blur', () => {
    nota.datos.text = texto.innerText;
    pintarNota(nota);
    ajustarAlturaNota(nota);
    persistirNota(id, nota.datos);
  });

  botonBorrar.addEventListener('click', () => {
    pedirBorradoNota(id);
  });

  botonEditar.addEventListener('click', (e) => {
    e.stopPropagation();
    texto.contentEditable = 'true';
    texto.innerHTML = '';
    texto.innerText = nota.datos.text || '';
    nota.el.classList.remove('nota-enlace');
    texto.focus();
    const range = document.createRange();
    range.selectNodeContents(texto);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  });

  asa.addEventListener('pointerdown', (e) => iniciarConexion(e, id));

  reacciones.querySelector('.favor').addEventListener('click', () => alternarVoto(id, 'favor'));
  reacciones.querySelector('.contra').addEventListener('click', () => alternarVoto(id, 'contra'));

  return nota;
};

export const actualizarElementoNota = (id, datos) => {
  const nota = notas.get(id);
  if (!nota) return;
  nota.datos = { ...nota.datos, ...datos };
  nota.el.style.left = (nota.datos.x || 0) + 'px';
  nota.el.style.top = (nota.datos.y || 0) + 'px';
  nota.el.style.background = nota.datos.color || '#ffe27a';
  const textoEl = nota.el.querySelector('.texto');
  if (document.activeElement !== textoEl) {
    textoEl.innerText = nota.datos.text || '';
    ajustarAlturaNota(nota);
  }
  pintarReacciones(nota);
};

export const eliminarElementoNota = (id) => {
  const nota = notas.get(id);
  if (nota) nota.el.remove();
  notas.delete(id);
  pintarConexiones();
};

/** Pide confirmacion para borrar una nota y limpia las conexiones vinculadas. */
export const pedirBorradoNota = (id) => {
  const nota = notas.get(id);
  if (!nota) return;
  abrirModal('¿Borrar nota?', 'Esta acción no se puede deshacer.', () => {
    nota.el.classList.add('nota-borrando');
    setTimeout(() => {
      // Limpieza de conexiones vinculadas a esta nota
      for (const [idConexion, c] of [...conexiones.entries()]) {
        if (c.de === id || c.para === id) borrarConexion(idConexion, { llamarBackend: true });
      }
      persistirBorradoNota(id);
      eliminarElementoNota(id);
      if (estado.notaEnfocada === id) estado.notaEnfocada = null;
    }, 210);
  });
};

/* -------------------------------------------------------------------------
 * Arrastre
 * ----------------------------------------------------------------------- */
export const hacerArrastreNota = (id, nota, startX, startY, origX, origY) => {
  const alMover = (ev) => {
    const dx = (ev.clientX - startX) / vista.escala;
    const dy = (ev.clientY - startY) / vista.escala;
    nota.datos.x = origX + dx;
    nota.datos.y = origY + dy;
    nota.el.style.left = nota.datos.x + 'px';
    nota.el.style.top = nota.datos.y + 'px';
    pintarConexiones();
  };
  const alSoltar = () => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    estado.cancelarArrastreActivo = null;
    // Snap suave a la rejilla fina (10px) al soltar
    nota.datos.x = Math.round(nota.datos.x / GRID_PASO) * GRID_PASO;
    nota.datos.y = Math.round(nota.datos.y / GRID_PASO) * GRID_PASO;
    nota.el.style.left = nota.datos.x + 'px';
    nota.el.style.top = nota.datos.y + 'px';
    pintarConexiones();
    persistirNota(id, nota.datos);
  };
  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
  estado.cancelarArrastreActivo = () => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    estado.cancelarArrastreActivo = null;
    persistirNota(id, nota.datos);
  };
};

export const iniciarArrastreNota = (e, id) => {
  e.preventDefault();
  const nota = notas.get(id);
  if (!nota) return;
  hacerArrastreNota(id, nota, e.clientX, e.clientY, nota.datos.x || 0, nota.datos.y || 0);
};

export const agregarNota = (pantallaX, pantallaY) => {
  const id = 'n_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  const { x: wx, y: wy } = pantallaAMundo(pantallaX, pantallaY);
  const datos = {
    x: Math.round(wx),
    y: Math.round(wy),
    text: 'Nueva idea...',
    color: PALETA_COLORES[Math.floor(Math.random() * PALETA_COLORES.length)],
    votes: {},
  };
  const nota = crearElementoNota(id, datos);
  persistirNota(id, datos);
  nota.el.querySelector('.texto').focus();
  const range = document.createRange();
  range.selectNodeContents(nota.el.querySelector('.texto'));
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
};

/** Mueve una nota X px (con persistencia y refrescar conexiones). */
export const moverNota = (id, dx, dy) => {
  const nota = notas.get(id);
  if (!nota) return;
  nota.datos.x = (nota.datos.x || 0) + dx;
  nota.datos.y = (nota.datos.y || 0) + dy;
  nota.el.style.left = nota.datos.x + 'px';
  nota.el.style.top = nota.datos.y + 'px';
  persistirNota(id, nota.datos);
  pintarConexiones();
};
