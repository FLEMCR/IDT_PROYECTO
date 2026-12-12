/* =========================================================================
 * IDEAS IDT - Tablero de ideas infinito (lienzo con notas, pools y lineas)
 * Guarda las notas, los pools y las conexiones en Firebase Cloud Firestore
 * para que cualquiera pueda colaborar en la nube. Si Firebase falla,
 * usa localStorage. Funciona con raton y con tactil.
 * ========================================================================= */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, doc, onSnapshot, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

/* -------------------------------------------------------------------------
 * 1) CONFIGURACION DE FIREBASE (proyecto "ideas-idt-proyecto")
 * ----------------------------------------------------------------------- */
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDuOJYc67s9LMYOPZVzXJqSgnqNBr-jLRU',
  authDomain: 'ideas-idt-proyecto.firebaseapp.com',
  projectId: 'ideas-idt-proyecto',
  storageBucket: 'ideas-idt-proyecto.firebasestorage.app',
  messagingSenderId: '1017173061139',
  appId: '1:1017173061139:web:7ca37472573bc25af999e6',
};

const USAR_FIREBASE = FIREBASE_CONFIG.apiKey.startsWith('AIza');

const CLAVE_NOTAS = 'ideas_idt';
const CLAVE_POOLS = 'ideas_idt_pools';
const CLAVE_CONEXIONES = 'ideas_idt_conexiones';
const CLAVE_USUARIO = 'ideas_idt_uid';
const GAP_POOL = 14; // separacion entre pools pegados
const RADIO_SNAP = 130; // distancia de atraccion para los pools

/* -------------------------------------------------------------------------
 * 2) ESTADO Y REFERENCIAS DEL DOM
 * ----------------------------------------------------------------------- */
const lienzo = document.getElementById('lienzo');
const mundo = document.getElementById('mundo');
const capaConexiones = document.getElementById('conexiones');
const cargador = document.getElementById('cargador');
const poolSnap = document.getElementById('pool-snap');
const modal = document.getElementById('modal-confirmacion');

const vista = { x: 0, y: 0, escala: 1 };
const notas = new Map(); // id -> { el, datos }
const pools = new Map(); // id -> { el, datos }
const conexiones = new Map(); // id -> { de, para }
let refsFirebase = null;
let contadorZ = 10;
let notaEnfocada = null;
let poolEnfocado = null;

const ESTILO_NS = 'http://www.w3.org/2000/svg';
let ultimoToqueLinea = 0,
  ultimoToqueLineaX = 0,
  ultimoToqueLineaY = 0;

/* -------------------------------------------------------------------------
 * Loader de arranque
 * ----------------------------------------------------------------------- */
const ocultarCargador = () => {
  if (!cargador || cargador.classList.contains('oculto')) return;
  cargador.classList.add('oculto');
  setTimeout(() => cargador.remove(), 450);
};

/* -------------------------------------------------------------------------
 * 3) INICIO: conectar Firebase o usar localStorage
 * ----------------------------------------------------------------------- */
const iniciar = async () => {
  if (USAR_FIREBASE) {
    try {
      const app = initializeApp(FIREBASE_CONFIG);
      const db = getFirestore(app);
      refsFirebase = { db, collection, doc, onSnapshot, setDoc, deleteDoc };

      // Muestra el tablero aunque Firebase no contesta en 5 s
      setTimeout(ocultarCargador, 5000);

      const fallbackLocal = (clave, aplicar) => {
        try {
          aplicar(JSON.parse(localStorage.getItem(clave) || '{}'));
        } catch (e) {
          console.warn('No se pudo leer el respaldo local:', e);
        }
      };

      onSnapshot(
        collection(db, 'notes'),
        (snap) => {
          const datos = {};
          snap.forEach((d) => {
            datos[d.id] = d.data();
          });
          aplicarDatosRemotos(datos);
          ocultarCargador();
        },
        (error) => {
          console.warn('Firestore notes:', error);
          fallbackLocal(CLAVE_NOTAS, aplicarDatosRemotos);
          ocultarCargador();
        },
      );

      onSnapshot(
        collection(db, 'pools'),
        (snap) => {
          const datos = {};
          snap.forEach((d) => {
            datos[d.id] = d.data();
          });
          aplicarPoolsRemotos(datos);
        },
        (error) => {
          console.warn('Firestore pools:', error);
          fallbackLocal(CLAVE_POOLS, aplicarPoolsRemotos);
        },
      );

      onSnapshot(
        collection(db, 'conexiones'),
        (snap) => {
          const datos = {};
          snap.forEach((d) => {
            datos[d.id] = d.data();
          });
          aplicarConexionesRemotos(datos);
        },
        (error) => {
          console.warn('Firestore conexiones:', error);
          fallbackLocal(CLAVE_CONEXIONES, aplicarConexionesRemotos);
        },
      );
    } catch (error) {
      console.error(error);
      reiniciarModoLocal();
      ocultarCargador();
    }
  } else {
    reiniciarModoLocal();
    ocultarCargador();
  }
};

const reiniciarModoLocal = () => {
  aplicarDatosRemotos(JSON.parse(localStorage.getItem(CLAVE_NOTAS) || '{}'));
  aplicarPoolsRemotos(JSON.parse(localStorage.getItem(CLAVE_POOLS) || '{}'));
  aplicarConexionesRemotos(JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || '{}'));
};

/* -------------------------------------------------------------------------
 * 4) SINCRONIZACION: pintar lo que llega de Firebase/localStorage
 * ----------------------------------------------------------------------- */
const aplicarDatosRemotos = (datos) => {
  for (const id in datos) {
    if (!notas.has(id)) crearElementoNota(id, datos[id]);
    else actualizarElementoNota(id, datos[id]);
  }
  for (const id of [...notas.keys()]) {
    if (!(id in datos)) eliminarElementoNota(id);
  }
  pintarConexiones();
};

const aplicarPoolsRemotos = (datos) => {
  for (const id in datos) {
    if (!pools.has(id)) crearElementoPool(id, datos[id]);
    else actualizarElementoPool(id, datos[id]);
  }
  for (const id of [...pools.keys()]) {
    if (!(id in datos)) eliminarElementoPool(id);
  }
  pintarConexiones();
};

const aplicarConexionesRemotos = (datos) => {
  for (const id in datos) {
    const d = datos[id];
    if (!d) continue;
    conexiones.set(id, { ...d, id });
  }
  for (const id of [...conexiones.keys()]) {
    if (!(id in datos)) conexiones.delete(id);
  }
  pintarConexiones();
};

/* -------------------------------------------------------------------------
 * 5) PERSISTENCIA (notas / pools / conexiones)
 * ----------------------------------------------------------------------- */
const persistirNota = (id, datos) => {
  // Copia local siempre: asi aunque la regla de Firestore deniegue la escritura,
  // los datos se conservan en este navegador.
  const all = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || '{}');
  all[id] = datos;
  localStorage.setItem(CLAVE_NOTAS, JSON.stringify(all));
  if (refsFirebase) {
    refsFirebase.setDoc(refsFirebase.doc(refsFirebase.db, 'notes', id), datos).catch((e) => console.warn('Firebase write failed:', e));
  }
};

const persistirPool = (id, datos) => {
  // Copia local siempre
  const all = JSON.parse(localStorage.getItem(CLAVE_POOLS) || '{}');
  all[id] = datos;
  localStorage.setItem(CLAVE_POOLS, JSON.stringify(all));
  if (refsFirebase) {
    refsFirebase.setDoc(refsFirebase.doc(refsFirebase.db, 'pools', id), datos).catch((e) => console.warn('Firebase write failed:', e));
  }
};

const guardarConexion = (id, datos) => {
  const all = JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || '{}');
  all[id] = datos;
  localStorage.setItem(CLAVE_CONEXIONES, JSON.stringify(all));
  if (refsFirebase) {
    refsFirebase.setDoc(refsFirebase.doc(refsFirebase.db, 'conexiones', id), datos).catch((e) => console.warn('Firebase write failed:', e));
  }
};

const persistirBorradoNota = (id) => {
  {
    const all = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || '{}');
    delete all[id];
    localStorage.setItem(CLAVE_NOTAS, JSON.stringify(all));
  }
  if (refsFirebase) {
    refsFirebase.deleteDoc(refsFirebase.doc(refsFirebase.db, 'notes', id)).catch((e) => console.warn('Firebase delete failed:', e));
  }
  for (const [idConexion, c] of [...conexiones]) {
    if (c.de === id || c.para === id) borrarConexion(idConexion, { llamarBackend: true });
  }
};

const persistirBorradoPool = (id) => {
  {
    const all = JSON.parse(localStorage.getItem(CLAVE_POOLS) || '{}');
    delete all[id];
    localStorage.setItem(CLAVE_POOLS, JSON.stringify(all));
  }
  if (refsFirebase) {
    refsFirebase.deleteDoc(refsFirebase.doc(refsFirebase.db, 'pools', id)).catch((e) => console.warn('Firebase delete failed:', e));
  }
};

const borrarConexion = (id, opciones = {}) => {
  const { llamarBackend = true } = opciones;
  conexiones.delete(id);
  pintarConexiones();
  if (!llamarBackend) return;
  {
    const all = JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || '{}');
    delete all[id];
    localStorage.setItem(CLAVE_CONEXIONES, JSON.stringify(all));
  }
  if (refsFirebase) {
    refsFirebase.deleteDoc(refsFirebase.doc(refsFirebase.db, 'conexiones', id)).catch((e) => console.warn('Firebase delete failed:', e));
  }
};

/* -------------------------------------------------------------------------
 * 6) VOTOS - a favor / en contra, un voto por navegador, en tiempo real
 * ----------------------------------------------------------------------- */
const obtenerIdUsuario = () => {
  let id = localStorage.getItem(CLAVE_USUARIO);
  if (!id) {
    id = 'u_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(CLAVE_USUARIO, id);
  }
  return id;
};

const idUsuarioActual = obtenerIdUsuario();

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

/* -------------------------------------------------------------------------
 * 7) MODAL DE CONFIRMACION
 * ----------------------------------------------------------------------- */
let confirmarCallback = null;

const cerrarModal = () => {
  modal.classList.add('oculto');
  confirmarCallback = null;
};

const abrirModal = (titulo, detalle, callback) => {
  document.getElementById('modal-titulo').textContent = titulo;
  document.getElementById('modal-detalle').textContent = detalle;
  confirmarCallback = callback;
  modal.classList.remove('oculto');
  const aceptar = modal.querySelector('[data-act="aceptar"]');
  aceptar && aceptar.focus();
};

modal.addEventListener('click', (e) => {
  const accion = e.target.closest('[data-act]')?.dataset.act;
  if (accion === 'cancelar') cerrarModal();
  else if (accion === 'aceptar') {
    const callback = confirmarCallback;
    cerrarModal();
    callback && callback();
  }
});

const enfocarNota = (id) => {
  notaEnfocada = id;
  poolEnfocado = null;
  pools.forEach((p) => p.el.classList.remove('pool-enfocado'));
  notas.forEach((n, nid) => {
    const on = nid === id;
    n.el.classList.toggle('nota-enfocada', on);
  });
};

const enfocarPool = (id) => {
  poolEnfocado = id;
  notaEnfocada = null;
  notas.forEach((n) => n.el.classList.remove('nota-enfocada'));
  pools.forEach((p, pid) => {
    if (p.el) p.el.classList.toggle('pool-enfocado', pid === id);
  });
};

const limpiarEnfoque = () => {
  notaEnfocada = null;
  poolEnfocado = null;
  notas.forEach((n) => n.el.classList.remove('nota-enfocada'));
  pools.forEach((p) => p.el.classList.remove('pool-enfocado'));
  // al arrastrar el lienzo, cierra el foco de texto (teclado) para que el movil
  // vuelva a la navegacion rapido
  const el = document.activeElement;
  if (el && typeof el.blur === 'function' && (el.classList.contains('texto') || el.classList.contains('pool-nombre'))) {
    el.blur();
  }
};

// Mueve una nota X px (con persistencia y refrescar conexones)
const moverNota = (id, dx, dy) => {
  const nota = notas.get(id);
  if (!nota) return;
  nota.datos.x = (nota.datos.x || 0) + dx;
  nota.datos.y = (nota.datos.y || 0) + dy;
  nota.el.style.left = nota.datos.x + 'px';
  nota.el.style.top = nota.datos.y + 'px';
  persistirNota(id, nota.datos);
  pintarConexiones();
};

// Mueve un pool X px junto con las notas contenidas
const moverPoolConNotas = (id, dx, dy) => {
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
    if (notaEnfocada && notas.has(notaEnfocada)) {
      e.preventDefault();
      moverNota(notaEnfocada, dx, dy);
      return;
    }
    if (poolEnfocado && pools.has(poolEnfocado)) {
      e.preventDefault();
      moverPoolConNotas(poolEnfocado, dx, dy);
      return;
    }
    return;
  }

  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (notaEnfocada && notas.has(notaEnfocada)) {
      e.preventDefault();
      const nota = notas.get(notaEnfocada);
      const id = notaEnfocada;
      abrirModal('¿Borrar nota?', 'Esta acción no se puede deshacer.', () => {
        nota.el.classList.add('nota-borrando');
        setTimeout(() => {
          persistirBorradoNota(id);
          eliminarElementoNota(id);
          if (notaEnfocada === id) notaEnfocada = null;
        }, 210);
      });
    }
    return;
  }
  if ((e.ctrlKey || e.metaKey) && (e.key === 'n' || e.key === 'N')) {
    e.preventDefault();
    agregarPool();
    return;
  }
});

/* -------------------------------------------------------------------------
 * 8) NOTAS: crear / editar / borrar
 * ----------------------------------------------------------------------- */
const PALETA_COLORES = ['#ffe27a', '#a7e8bd', '#9ec5ff', '#ffb3c1', '#d9b3ff'];

const ES_URL = /^\s*(https?:\/\/[^\s]+)/i;

const esEnlace = (texto) => {
  const match = (texto || '').match(ES_URL);
  return match ? match[1] : null;
};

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

const crearElementoNota = (id, datos) => {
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

  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return; // movil: el lienzo gestiona el gesto (tap para seleccionar, arrastrar al final)
    contadorZ += 1;
    nota.el.style.zIndex = contadorZ;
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
    persistirNota(id, nota.datos);
  });
  texto.addEventListener('blur', () => {
    nota.datos.text = texto.innerText;
    persistirNota(id, nota.datos);
    pintarNota(nota);
  });

  botonBorrar.addEventListener('click', () => {
    abrirModal('¿Borrar nota?', 'Esta acción no se puede deshacer.', () => {
      nota.el.classList.add('nota-borrando');
      setTimeout(() => {
        persistirBorradoNota(id);
        eliminarElementoNota(id);
      }, 210);
    });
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

const actualizarElementoNota = (id, datos) => {
  const nota = notas.get(id);
  if (!nota) return;
  nota.datos = { ...nota.datos, ...datos };
  nota.el.style.left = (nota.datos.x || 0) + 'px';
  nota.el.style.top = (nota.datos.y || 0) + 'px';
  nota.el.style.background = nota.datos.color || '#ffe27a';
  const textoEl = nota.el.querySelector('.texto');
  if (document.activeElement !== textoEl) {
    textoEl.innerText = nota.datos.text || '';
  }
  pintarReacciones(nota);
};

const eliminarElementoNota = (id) => {
  const nota = notas.get(id);
  if (nota) nota.el.remove();
  notas.delete(id);
  pintarConexiones();
};

// Núcleo de arrastre de una nota (compartido por mouse, tactil y pulsacion larga)
const hacerArrastreNota = (id, nota, startX, startY, origX, origY) => {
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
    registrarCancelar(null);
    persistirNota(id, nota.datos);
  };
  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
  registrarCancelar(() => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    registrarCancelar(null);
    persistirNota(id, nota.datos);
  });
};

const iniciarArrastreNota = (e, id) => {
  e.preventDefault();
  const nota = notas.get(id);
  if (!nota) return;
  hacerArrastreNota(id, nota, e.clientX, e.clientY, nota.datos.x || 0, nota.datos.y || 0);
};

const agregarNota = (pantallaX, pantallaY) => {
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

/* -------------------------------------------------------------------------
 * 9) POOLS: carril/contenedor con nombre, resizable y pegable arriba/abajo
 * ----------------------------------------------------------------------- */
const crearElementoPool = (id, datos) => {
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
      if (e.pointerType === 'touch' && poolEnfocado !== id) return;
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
    abrirModal('¿Borrar pool?', 'Las notas dentro del pool no se borran.', () => {
      pool.el.classList.add('pool-borrando');
      setTimeout(() => {
        persistirBorradoPool(id);
        eliminarElementoPool(id);
      }, 190);
    });
  });

  return pool;
};

const actualizarElementoPool = (id, datos) => {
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

const eliminarElementoPool = (id) => {
  const pool = pools.get(id);
  if (pool) pool.el.remove();
  pools.delete(id);
  pintarConexiones();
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

const puntoDentro = (notaDatos, poolDatos) => {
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
    if (overlapX < nw * 0.25) continue; // sin cierta superposicion horizontal no hay pega
    // Una sola regla: cuando el pool queda completamente por arriba/abajo del otro y
    // está dentro del rango de atraccion vertical, se acopla.
    if (ny + nh <= d.y) {
      // zona arriba (mi pool completamente encima del otro)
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
      // zona abajo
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

const iniciarArrastrePool = (e, id) => {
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
    persistirPool(id, pool.datos);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
    pintarConexiones();
  };

  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
  registrarCancelar(() => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    registrarCancelar(null);
    persistirPool(id, pool.datos);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  });
};

// Direcciones de resize: cada handle ajusta ejes distintos.
// dx/dy mueven la esquina, w/h ajustan el tamaño.
const DIRS_RESIZE = {
  br: { dx: 0, dy: 0, dw: 1, dh: 1 }, // esquina inferior derecha
  bl: { dx: -1, dy: 0, dw: -1, dh: 1 }, // esquina inferior izquierda
  tr: { dx: 0, dy: -1, dw: 1, dh: -1 }, // esquina superior derecha
  tl: { dx: -1, dy: -1, dw: -1, dh: -1 }, // esquina superior izquierda
  e: { dx: 0, dy: 0, dw: 1, dh: 0 }, // borde derecho
  w: { dx: -1, dy: 0, dw: -1, dh: 0 }, // borde izquierdo
  s: { dx: 0, dy: 0, dw: 0, dh: 1 }, // borde inferior
  n: { dx: 0, dy: -1, dw: 0, dh: -1 }, // borde superior
};

const iniciarArrastreResize = (e, id, dir) => {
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

  // Notas contenidas geométricamente: deben seguir al borde cuando el pool se
  // mueve por el lado/esquina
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

    // Mover contenido junto con el borde (delta de origen)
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
    registrarCancelar(null);
    pool.el.classList.remove('pool-resizando');
    persistirPool(id, pool.datos);
    ajustarAnchoHeader(id);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  };
  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
  registrarCancelar(() => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    registrarCancelar(null);
    pool.el.classList.remove('pool-resizando');
    persistirPool(id, pool.datos);
    ajustarAnchoHeader(id);
    contenidas.forEach((c) => persistirNota(c.id, c.nota.datos));
  });
};

const siguienteNombrePool = () => {
  // máximo número usado por pools actuales + 1 (nombres "Pool N")
  let max = pools.size;
  pools.forEach((p) => {
    const m = /Pool\s+(\d+)\s*$/.exec((p.datos.nombre || '').trim());
    if (m) max = Math.max(max, parseInt(m[1], 10));
  });
  return 'Pool ' + (max + 1);
};

const agregarPool = () => {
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

/* -------------------------------------------------------------------------
 * 10) MOVER Y ZOOM DEL LIENZO (pan & zoom) - raton y tactil
 * ----------------------------------------------------------------------- */
const aplicarTransformacion = () => {
  mundo.style.transform = `translate(${vista.x}px, ${vista.y}px) scale(${vista.escala})`;
  // Cuadricula tipo draw.io: cada cuadrado principal (40px) lleva una rejilla
  // fina de 4x4 cuadraditos (10px). En zoom bajo la rejilla fina se oculta
  // para no ensuciar.
  const tam = 40 * vista.escala;
  if (vista.escala >= 0.45) {
    const min = tam / 4; // 10px a escala 1 (4x4 por cuadrado)
    lienzo.style.backgroundImage =
      'linear-gradient(#3a3f50 1px, transparent 1px), linear-gradient(90deg, #3a3f50 1px, transparent 1px), linear-gradient(#242832 1px, transparent 1px), linear-gradient(90deg, #242832 1px, transparent 1px)';
    lienzo.style.backgroundSize = `${tam}px ${tam}px, ${tam}px ${tam}px, ${min}px ${min}px, ${min}px ${min}px`;
  } else {
    lienzo.style.backgroundImage = 'linear-gradient(#2a2d38 1px, transparent 1px), linear-gradient(90deg, #2a2d38 1px, transparent 1px)';
    lienzo.style.backgroundSize = `${tam}px ${tam}px`;
  }
  lienzo.style.backgroundPosition = `${vista.x}px ${vista.y}px`;
};

const pantallaAMundo = (pantallaX, pantallaY) => {
  const rect = lienzo.getBoundingClientRect();
  return {
    x: (pantallaX - rect.left - vista.x) / vista.escala,
    y: (pantallaY - rect.top - vista.y) / vista.escala,
  };
};

const punteros = new Map();
let pinzaDiametroInicial = 1;
let pinzaEscalaInicial = 1;
let panning = null;

const momentoCentro = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

// Cancelar el arrastre actualmente activo (nota/pool/redimensionar) si el
// usuario pone el segundo dedo o cancela la pantalla
let cancelarArrastreActivo = null;
const registrarCancelar = (fn) => {
  cancelarArrastreActivo = fn;
};
const cancelarArrastrePendiente = () => {
  if (cancelarArrastreActivo) {
    try {
      cancelarArrastreActivo();
    } catch (_) {}
    cancelarArrastreActivo = null;
  }
};

// Estado del gesto tactil en un dedo
// tipo: 'pend' (pendiente de seleccionar), 'pan' (fondo) o 'drag' (arrastrando objeto seleccionado)
let gestoTactil = null;

lienzo.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') {
    // Segundo dedo: se cancela el gesto anterior y Entra pinza de zoom
    if (punteros.size + 1 >= 2) {
      gestoTactil = null;
      panning = null;
      cancelarArrastrePendiente();
      try {
        lienzo.setPointerCapture(e.pointerId);
      } catch (_) {}
      punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (punteros.size === 2) {
        const p = [...punteros.values()];
        pinzaDiametroInicial = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
        pinzaEscalaInicial = vista.escala;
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
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const notaEl = e.target.closest('.nota');
    const poolEl = e.target.closest('.pool');
    const notaId = notaEl ? notaEl.dataset.id : null;
    const poolId = poolEl ? poolEl.dataset.id : null;
    const inTexto = e.target.closest('.texto') !== null;
    if (notaId && notaEnfocada === notaId) {
      // Nota YA seleccionada: se arrastra (si se mueve) o se toca (foco)
      gestoTactil = { tipo: 'pend', notaId, inTexto, startX: e.clientX, startY: e.clientY };
      return;
    }
    if (poolId && poolEnfocado === poolId) {
      // Pool YA seleccionado: se arrastra (si se mueve) o se toca
      gestoTactil = { tipo: 'pend', poolId, startX: e.clientX, startY: e.clientY };
      return;
    }
    // Elemento NO seleccionado o fondo: panear + toque candidato
    panning = { x: e.clientX, y: e.clientY, origenX: vista.x, origenY: vista.y };
    gestoTactil = { tipo: 'pan', notaId, poolId, inTexto, startX: e.clientX, startY: e.clientY };
    return;
  }
  // -------------------------------------------------------------------------
  // MOUSE: el fondo mueve el lienzo; nota/pool los manejan sus propios handlers
  // -------------------------------------------------------------------------
  if (e.target.closest('.nota')) return;
  if (e.target.closest('.conexiones')) return;
  if (e.target.closest('.pool-handle')) return;
  if (e.target.closest('.pool-header')) return;
  if (e.target.closest('.pool')) return;
  limpiarEnfoque();
  try {
    lienzo.setPointerCapture(e.pointerId);
  } catch (_) {}
  punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (punteros.size === 1) {
    panning = { x: e.clientX, y: e.clientY, origenX: vista.x, origenY: vista.y };
  } else if (punteros.size === 2) {
    const p = [...punteros.values()];
    pinzaDiametroInicial = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
    pinzaEscalaInicial = vista.escala;
    panning = null;
  }
});

lienzo.addEventListener('pointermove', (e) => {
  if (!punteros.has(e.pointerId)) return;
  punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (e.pointerType === 'touch') {
    if (gestoTactil && gestoTactil.tipo === 'pend' && punteros.size === 1) {
      const g = gestoTactil;
      const dist = Math.hypot(e.clientX - g.startX, e.clientY - g.startY);
      if (dist < 9) return; // toque no debe mover la vista
      // Activar el arrastre del objeto seleccionado
      gestoTactil = { tipo: 'drag' };
      if (g.notaId) {
        const nota = notas.get(g.notaId);
        if (nota) {
          contadorZ += 1;
          nota.el.style.zIndex = contadorZ;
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
    if (gestoTactil && gestoTactil.tipo === 'drag') return; // el arrastre corre por window
    if (punteros.size >= 2) {
      const p = [...punteros.values()];
      const diametro = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
      const rect = lienzo.getBoundingClientRect();
      const m = momentoCentro(p[0], p[1]);
      const mX = m.x - rect.left,
        mY = m.y - rect.top;
      const nuevaEscala = Math.min(3, Math.max(0.2, pinzaEscalaInicial * (diametro / pinzaDiametroInicial)));
      vista.x = mX - (mX - vista.x) * (nuevaEscala / vista.escala);
      vista.y = mY - (mY - vista.y) * (nuevaEscala / vista.escala);
      vista.escala = nuevaEscala;
      aplicarTransformacion();
      return;
    }
    if (panning) {
      vista.x = panning.origenX + (e.clientX - panning.x);
      vista.y = panning.origenY + (e.clientY - panning.y);
      aplicarTransformacion();
    }
    return;
  }
  if (punteros.size >= 2) {
    const p = [...punteros.values()];
    const diametro = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
    const rect = lienzo.getBoundingClientRect();
    const m = momentoCentro(p[0], p[1]);
    const mX = m.x - rect.left,
      mY = m.y - rect.top;
    const nuevaEscala = Math.min(3, Math.max(0.2, pinzaEscalaInicial * (diametro / pinzaDiametroInicial)));
    vista.x = mX - (mX - vista.x) * (nuevaEscala / vista.escala);
    vista.y = mY - (mY - vista.y) * (nuevaEscala / vista.escala);
    vista.escala = nuevaEscala;
    aplicarTransformacion();
  } else if (panning) {
    vista.x = panning.origenX + (e.clientX - panning.x);
    vista.y = panning.origenY + (e.clientY - panning.y);
    aplicarTransformacion();
  }
});

const finalizarPuntero = (e) => {
  punteros.delete(e.pointerId);
  if (punteros.size < 2) pinzaDiametroInicial = 1;
  if (e.pointerType === 'touch') {
    const g = gestoTactil;
    gestoTactil = null;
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
            contadorZ += 1;
            nota.el.style.zIndex = contadorZ;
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
  if (punteros.size === 0) panning = null;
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
    // Pan normal: vertical y horizontal según deltaY / deltaX
    vista.y -= e.deltaY;
    vista.x -= e.deltaX;
    aplicarTransformacion();
  },
  { passive: false },
);

const aplicarZoomEnPunto = (mx, my, factor) => {
  const nuevaEscala = Math.min(3, Math.max(0.2, vista.escala * factor));
  vista.x = mx - (mx - vista.x) * (nuevaEscala / vista.escala);
  vista.y = my - (my - vista.y) * (nuevaEscala / vista.escala);
  vista.escala = nuevaEscala;
  aplicarTransformacion();
};

const hacerZoomPor = (factor) => {
  const rect = lienzo.getBoundingClientRect();
  aplicarZoomEnPunto(rect.width / 2, rect.height / 2, factor);
};

/* -------------------------------------------------------------------------
 * 11) BOTONES DE LA BARRA
 * ----------------------------------------------------------------------- */
document.getElementById('boton-nueva-nota').addEventListener('click', () => {
  const rect = lienzo.getBoundingClientRect();
  agregarNota(rect.left + rect.width / 2, rect.top + rect.height / 2);
});
document.getElementById('boton-pool').addEventListener('click', agregarPool);
document.getElementById('boton-zoom-mas').addEventListener('click', () => hacerZoomPor(1.2));
document.getElementById('boton-zoom-menos').addEventListener('click', () => hacerZoomPor(1 / 1.2));

const centralizarEnLienzo = () => {
  const rect = lienzo.getBoundingClientRect();
  vista.escala = 1;
  vista.x = rect.width / 2;
  vista.y = rect.height / 2;
  aplicarTransformacion();
};

document.getElementById('boton-centralizar').addEventListener('click', centralizarEnLienzo);

/* -------------------------------------------------------------------------
 * 12) CONEXIONES ENTRE NOTAS (circulo de la esquina superior izquierda)
 *     Encima: linea recta + flecha al final de la linea (junto a la nota destino).
 * ----------------------------------------------------------------------- */
const obtenerRectNota = (datos, el) => ({
  x: datos.x || 0,
  y: datos.y || 0,
  w: el ? el.offsetWidth : 200,
  h: el ? el.offsetHeight : 120,
});

const puntoBorde = (rect, cx, cy) => {
  const centroX = rect.x + rect.w / 2;
  const centroY = rect.y + rect.h / 2;
  const dx = cx - centroX,
    dy = cy - centroY;
  if (dx === 0 && dy === 0) return { x: centroX, y: centroY };
  const factorX = dx !== 0 ? rect.w / 2 / Math.abs(dx) : Infinity;
  const factorY = dy !== 0 ? rect.h / 2 / Math.abs(dy) : Infinity;
  const t = Math.min(factorX, factorY);
  return { x: centroX + dx * t, y: centroY + dy * t };
};

// Ruta recta entre dos puntos. cx/cy apuntan a la nota origen para que el
// grosor de la linea sea la direccion real (no un punto de control).
const rutaLinea = (a, b) => ({
  d: `M ${a.x} ${a.y} L ${b.x} ${b.y}`,
  cx: a.x,
  cy: a.y,
});

// Punta de flecha triangular al final de una curva
const construirPunta = (b, cx, cy, longitud = 15, ancho = 11) => {
  const ang = Math.atan2(b.y - cy, b.x - cx);
  const tipx = b.x,
    tipy = b.y;
  const bx = tipx - Math.cos(ang) * longitud;
  const by = tipy - Math.sin(ang) * longitud;
  const px = Math.cos(ang + Math.PI / 2) * (ancho / 2);
  const py = Math.sin(ang + Math.PI / 2) * (ancho / 2);
  return `M ${tipx} ${tipy} L ${bx + px} ${by + py} L ${bx - px} ${by - py} Z`;
};

// Ajuste de la punta hacia adentro de la nota destino para que no se vea por fuera
const ajustarPuntoFinal = (b, hacia, margen) => {
  const dx = hacia.x - b.x,
    dy = hacia.y - b.y;
  const d = Math.hypot(dx, dy) || 1;
  return { x: b.x + (dx / d) * margen, y: b.y + (dy / d) * margen };
};

const dibujarConexion = (id, a, b, flags = {}) => {
  const { temporaria = false, cargarPunta = true } = flags;
  const ruta = rutaLinea(a, b);
  const hit = document.createElementNS(ESTILO_NS, 'path');
  hit.setAttribute('d', ruta.d);
  hit.setAttribute('class', 'conexion-hit');
  hit.setAttribute('fill', 'none');
  hit.setAttribute('data-id', id);
  const linea = document.createElementNS(ESTILO_NS, 'path');
  linea.setAttribute('d', ruta.d);
  linea.setAttribute('class', temporaria ? 'conexion-linea conexion-temporal' : 'conexion-linea');
  linea.setAttribute('fill', 'none');
  linea.setAttribute('data-id', id);

  capaConexiones.appendChild(hit);
  capaConexiones.appendChild(linea);

  if (cargarPunta && !temporaria) {
    const punta = construirPunta(b, ruta.cx, ruta.cy);
    const tip = document.createElementNS(ESTILO_NS, 'path');
    tip.setAttribute('d', punta);
    tip.setAttribute('class', 'conexion-tip');
    tip.setAttribute('fill', '#cfe0ff');
    tip.setAttribute('data-id', id);
    capaConexiones.appendChild(tip);
  }
  if (!temporaria) {
    hit.addEventListener('dblclick', () => borrarConexion(id));
    hit.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'touch') return;
      const ahora = Date.now();
      if (ahora - ultimoToqueLinea < 320 && Math.hypot(e.clientX - ultimoToqueLineaX, e.clientY - ultimoToqueLineaY) < 40) {
        borrarConexion(id);
        ultimoToqueLinea = 0;
      } else {
        ultimoToqueLinea = ahora;
        ultimoToqueLineaX = e.clientX;
        ultimoToqueLineaY = e.clientY;
      }
    });
  }
};

const pintarConexiones = () => {
  for (const el of capaConexiones.querySelectorAll('.conexion-hit, .conexion-linea, .conexion-tip')) {
    el.remove();
  }
  for (const [id, c] of conexiones) {
    const notaDe = notas.get(c.de);
    const notaPara = notas.get(c.para);
    if (!notaDe || !notaPara) continue;
    const rectDe = obtenerRectNota(notaDe.datos, notaDe.el);
    const rectPara = obtenerRectNota(notaPara.datos, notaPara.el);
    const centroPara = { x: rectPara.x + rectPara.w / 2, y: rectPara.y + rectPara.h / 2 };
    const centroDe = { x: rectDe.x + rectDe.w / 2, y: rectDe.y + rectDe.h / 2 };
    const a = puntoBorde(rectDe, centroPara.x, centroPara.y);
    const b = puntoBorde(rectPara, centroDe.x, centroDe.y);
    const bAjustado = ajustarPuntoFinal(b, centroDe, 4);
    dibujarConexion(id, a, bAjustado, { cargarPunta: true });
  }
};

const crearConexion = (de, para) => {
  if (!de || !para || de === para) return;
  for (const [, c] of conexiones) {
    if ((c.de === de && c.para === para) || (c.de === para && c.para === de)) return;
  }
  const id = 'c_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  conexiones.set(id, { de, para, id });
  pintarConexiones();
  guardarConexion(id, { de, para });
};

const iniciarConexion = (e, id) => {
  e.preventDefault();
  e.stopPropagation();
  const nota = notas.get(id);
  if (!nota) return;
  const asa = e.currentTarget;
  try {
    asa.setPointerCapture(e.pointerId);
  } catch (_) {}
  document.body.classList.add('conectando');

  // Arco temporal: curva suave + punta hacia la nota destino
  const arco = {
    linea: document.createElementNS(ESTILO_NS, 'path'),
    punta: document.createElementNS(ESTILO_NS, 'path'),
  };
  arco.linea.setAttribute('class', 'conexion-temporal');
  arco.linea.setAttribute('fill', 'none');
  arco.punta.setAttribute('class', 'conexion-tip-temporal');
  arco.punta.setAttribute('fill', '#cfe0ff');
  capaConexiones.appendChild(arco.linea);
  capaConexiones.appendChild(arco.punta);

  let alMover = null,
    alSoltar = null;

  const paso = (ev) => {
    const { x: cx, y: cy } = pantallaAMundo(ev.clientX, ev.clientY);
    const rect = obtenerRectNota(nota.datos, nota.el);
    const inicio = puntoBorde(rect, cx, cy);
    const ruta = rutaLinea(inicio, { x: cx, y: cy });
    arco.linea.setAttribute('d', ruta.d);
    // punta temporal apuntando al cursor
    arco.punta.setAttribute('d', construirPunta({ x: cx, y: cy }, ruta.cx, ruta.cy, 13, 9));
    // resaltar la nota destino
    const bajo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.('.nota');
    const destinoId = bajo ? bajo.dataset.id : null;
    notas.forEach((n, nid) => {
      n.el.classList.toggle('nota-destino', nid === destinoId && nid !== id);
    });
  };

  alMover = (ev) => paso(ev);

  alSoltar = (ev) => {
    window.removeEventListener('pointermove', alMover);
    window.removeEventListener('pointerup', alSoltar);
    window.removeEventListener('pointercancel', alSoltar);
    arco.linea.remove();
    arco.punta.remove();
    document.body.classList.remove('conectando');
    notas.forEach((n) => n.el.classList.remove('nota-destino'));
    const bajo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.('.nota');
    const destinoId = bajo ? bajo.dataset.id : null;
    if (destinoId && destinoId !== id) crearConexion(id, destinoId);
  };

  window.addEventListener('pointermove', alMover);
  window.addEventListener('pointerup', alSoltar);
  window.addEventListener('pointercancel', alSoltar);
};

/* -------------------------------------------------------------------------
 * 13) ARRANQUE
 * ----------------------------------------------------------------------- */
centralizarEnLienzo();
iniciar();
