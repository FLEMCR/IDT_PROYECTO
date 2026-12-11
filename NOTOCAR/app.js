/* =========================================================================
 * IDEAS IDT - Tablero de notas infinito (lienzo que se mueve y hace zoom)
 * Guarda las notas en Firebase Cloud Firestore para que cualquiera
 * pueda colaborar en la nube. Si Firebase falla, usa localStorage.
 * Funciona con raton y con tactil (un dedo = mover, pellizco = zoom,
 * doble toque = nueva nota).
 * ========================================================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore, collection, doc,
  onSnapshot, setDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* -------------------------------------------------------------------------
 * 1) CONFIGURACION DE FIREBASE (proyecto "ideas-idt-proyecto")
 * ----------------------------------------------------------------------- */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDuOJYc67s9LMYOPZVzXJqSgnqNBr-jLRU",
  authDomain: "ideas-idt-proyecto.firebaseapp.com",
  projectId: "ideas-idt-proyecto",
  storageBucket: "ideas-idt-proyecto.firebasestorage.app",
  messagingSenderId: "1017173061139",
  appId: "1:1017173061139:web:7ca37472573bc25af999e6"
};

const USAR_FIREBASE = FIREBASE_CONFIG.apiKey.startsWith("AIza");

const CLAVE_NOTAS = "ideas_idt";
const CLAVE_CONEXIONES = "ideas_idt_conexiones";
const CLAVE_USUARIO = "ideas_idt_uid";
const INTERVALO_BORRAR = 320;

/* -------------------------------------------------------------------------
 * 2) ESTADO Y REFERENCIAS DEL DOM
 * ----------------------------------------------------------------------- */
const lienzo = document.getElementById("lienzo");
const mundo = document.getElementById("mundo");
const capaConexiones = document.getElementById("conexiones");
const estado = document.getElementById("estado");

const vista = { x: 0, y: 0, escala: 1 };     // posición y zoom del lienzo
const notas = new Map();                     // id -> { el, datos }
const conexiones = new Map();                // id -> { de, para }
let refsFirebase = null;                     // { db, collection, doc, onSnapshot, setDoc, deleteDoc }
let contadorZ = 10;                          // para que las notas se apoyen unas sobre otras

const ESTILO_NS = "http://www.w3.org/2000/svg";

/* -------------------------------------------------------------------------
 * 3) INICIO: conectar Firebase o usar localStorage
 * ----------------------------------------------------------------------- */
const iniciar = async () => {
  if (USAR_FIREBASE) {
    try {
      const app = initializeApp(FIREBASE_CONFIG);
      const db = getFirestore(app);
      refsFirebase = { db, collection, doc, onSnapshot, setDoc, deleteDoc };
      estado.textContent = "Firebase conectado";

      onSnapshot(collection(db, "notes"), (snap) => {
        const datos = {};
        snap.forEach((d) => { datos[d.id] = d.data(); });
        aplicarDatosRemotos(datos);
      });

      onSnapshot(collection(db, "conexiones"), (snap) => {
        const datos = {};
        snap.forEach((d) => { datos[d.id] = d.data(); });
        aplicarConexionesRemotos(datos);
      });
    } catch (error) {
      console.error(error);
      estado.textContent = "Error Firebase -> modo local";
      reiniciarModoLocal();
    }
  } else {
    estado.textContent = "Modo local (sin Firebase)";
    reiniciarModoLocal();
  }
};

const reiniciarModoLocal = () => {
  const locales = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || "{}");
  aplicarDatosRemotos(locales);
  const localesConexiones = JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || "{}");
  aplicarConexionesRemotos(localesConexiones);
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

const persistirNota = (id, datos) => {
  if (refsFirebase) {
    refsFirebase.setDoc(refsFirebase.doc(refsFirebase.db, "notes", id), datos)
      .catch((e) => console.warn("Firebase write failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || "{}");
    all[id] = datos;
    localStorage.setItem(CLAVE_NOTAS, JSON.stringify(all));
  }
};

const persistirBorradoNota = (id) => {
  if (refsFirebase) {
    refsFirebase.deleteDoc(refsFirebase.doc(refsFirebase.db, "notes", id))
      .catch((e) => console.warn("Firebase delete failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem(CLAVE_NOTAS) || "{}");
    delete all[id];
    localStorage.setItem(CLAVE_NOTAS, JSON.stringify(all));
  }
  // Tambien borrar las conexiones que apuntan a esa nota
  for (const [idConexion, c] of [...conexiones]) {
    if (c.de === id || c.para === id) borrarConexion(idConexion, { llamarBackend: true });
  }
};

/* -------------------------------------------------------------------------
 * 5) VOTOS - a favor / en contra, un voto por navegador, en tiempo real
 * ----------------------------------------------------------------------- */
const obtenerIdUsuario = () => {
  let id = localStorage.getItem(CLAVE_USUARIO);
  if (!id) {
    id = "u_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(CLAVE_USUARIO, id);
  }
  return id;
};

const idUsuarioActual = obtenerIdUsuario();

const contarVotos = (votos) => {
  let favor = 0, contra = 0;
  if (votos) {
    for (const k in votos) {
      if (votos[k] === "favor") favor++;
      else if (votos[k] === "contra") contra++;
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
  if (actual === direccion) delete votos[idUsuarioActual];  // quitar voto
  else votos[idUsuarioActual] = direccion;                // poner o cambiar voto
  nota.datos.votos = votos;
  persistirNota(id, nota.datos);
  pintarReacciones(nota);
};

const pintarReacciones = (nota) => {
  if (!nota || !nota.el) return;
  const votos = nota.datos.votos || {};
  const { favor, contra } = contarVotos(votos);
  const mio = miVoto(votos);
  const botonFavor = nota.el.querySelector(".reacciones .favor");
  const botonContra = nota.el.querySelector(".reacciones .contra");
  if (!botonFavor || !botonContra) return;
  botonFavor.querySelector(".contador").textContent = favor;
  botonContra.querySelector(".contador").textContent = contra;
  botonFavor.classList.toggle("activo-favor", mio === "favor");
  botonContra.classList.toggle("activo-contra", mio === "contra");
};

/* -------------------------------------------------------------------------
 * 6) CREAR Y EDITAR NOTAS EN PANTALLA
 * ----------------------------------------------------------------------- */
const crearElementoNota = (id, datos) => {
  const el = document.createElement("div");
  el.className = "nota";
  el.dataset.id = id;

  // Circulo de conexion (esquina superior izquierda)
  const asa = document.createElement("button");
  asa.className = "asa";
  asa.type = "button";
  asa.title = "Arrastra para conectar esta nota con otra";
  asa.setAttribute("aria-label", "Conectar esta nota");
  asa.innerHTML = "<svg viewBox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/></svg>";
  el.appendChild(asa);

  // Barra superior (zona de arrastre)
  const barra = document.createElement("div");
  barra.className = "barra";
  const botonBorrar = document.createElement("button");
  botonBorrar.className = "borrar";
  botonBorrar.type = "button";
  botonBorrar.innerHTML = "<svg viewBox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M6 6l12 12M18 6 6 18\"/></svg>";
  botonBorrar.title = "Borrar nota";
  barra.appendChild(botonBorrar);
  el.appendChild(barra);

  // Cuerpo de texto editable
  const texto = document.createElement("div");
  texto.className = "texto";
  texto.contentEditable = "true";
  texto.setAttribute("spellcheck", "true");
  texto.setAttribute("aria-label", "Texto de la nota");
  el.appendChild(texto);

  // Barra de reacciones (a favor / en contra)
  const reacciones = document.createElement("div");
  reacciones.className = "reacciones";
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

  // Traer la nota al frente al enfocarse
  el.addEventListener("pointerdown", () => {
    contadorZ += 1;
    nota.el.style.zIndex = contadorZ;
  });

  // Arrastrar la nota desde la barra
  barra.addEventListener("pointerdown", (e) => iniciarArrastreNota(e, id));

  // Editar texto
  texto.addEventListener("input", () => {
    nota.datos.text = texto.innerText;
    persistirNota(id, nota.datos);
  });

  // Borrar
  botonBorrar.addEventListener("click", () => {
    persistirBorradoNota(id);
    eliminarElementoNota(id);
  });

  // Conexion por el circulo de la esquina
  asa.addEventListener("pointerdown", (e) => iniciarConexion(e, id));

  // Votos
  reacciones.querySelector(".favor").addEventListener("click", () => alternarVoto(id, "favor"));
  reacciones.querySelector(".contra").addEventListener("click", () => alternarVoto(id, "contra"));

  return nota;
};

const actualizarElementoNota = (id, datos) => {
  const nota = notas.get(id);
  if (!nota) return;
  nota.datos = { ...nota.datos, ...datos };
  nota.el.style.left = (nota.datos.x || 0) + "px";
  nota.el.style.top = (nota.datos.y || 0) + "px";
  nota.el.style.background = nota.datos.color || "#ffe27a";
  // No pisamos el texto mientras el usuario está escribiendo ahí
  const textoEl = nota.el.querySelector(".texto");
  if (document.activeElement !== textoEl) {
    textoEl.innerText = nota.datos.text || "";
  }
  pintarReacciones(nota);
};

const eliminarElementoNota = (id) => {
  const nota = notas.get(id);
  if (nota) nota.el.remove();
  notas.delete(id);
  pintarConexiones();
};

/* -------------------------------------------------------------------------
 * 7) MOVER NOTAS (drag) y AÑADIR NOTAS
 * ----------------------------------------------------------------------- */
const iniciarArrastreNota = (e, id) => {
  e.preventDefault();
  const nota = notas.get(id);
  if (!nota) return;
  const barInicialX = e.clientX, barInicialY = e.clientY;
  const origX = nota.datos.x || 0, origY = nota.datos.y || 0;

  const alMover = (ev) => {
    const dx = (ev.clientX - barInicialX) / vista.escala;
    const dy = (ev.clientY - barInicialY) / vista.escala;
    nota.datos.x = origX + dx;
    nota.datos.y = origY + dy;
    nota.el.style.left = nota.datos.x + "px";
    nota.el.style.top = nota.datos.y + "px";
    pintarConexiones();
  };
  const alSoltar = () => {
    window.removeEventListener("pointermove", alMover);
    window.removeEventListener("pointerup", alSoltar);
    window.removeEventListener("pointercancel", alSoltar);
    persistirNota(id, nota.datos);
  };
  window.addEventListener("pointermove", alMover);
  window.addEventListener("pointerup", alSoltar);
  window.addEventListener("pointercancel", alSoltar);
};

const PALETA_COLORES = ["#ffe27a", "#a7e8bd", "#9ec5ff", "#ffb3c1", "#d9b3ff"];

const agregarNota = (pantallaX, pantallaY) => {
  const id = "n_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  const { x: wx, y: wy } = pantallaAMundo(pantallaX, pantallaY);
  const datos = {
    x: Math.round(wx), y: Math.round(wy),
    text: "Nueva idea...",
    color: PALETA_COLORES[Math.floor(Math.random() * PALETA_COLORES.length)],
    votes: {},
  };
  const nota = crearElementoNota(id, datos);
  persistirNota(id, datos);
  nota.el.querySelector(".texto").focus();
  // Selecciona el texto para reemplazarlo fácil
  const range = document.createRange();
  range.selectNodeContents(nota.el.querySelector(".texto"));
  const sel = window.getSelection();
  sel.removeAllRanges(); sel.addRange(range);
};

/* -------------------------------------------------------------------------
 * 8) MOVER Y ZOOM DEL LIENZO (pan & zoom) - raton y tactil
 * ----------------------------------------------------------------------- */
const aplicarTransformacion = () => {
  mundo.style.transform = `translate(${vista.x}px, ${vista.y}px) scale(${vista.escala})`;
  // Cuadricula infinita: se dibuja en el lienzo y se desplaza con pan/zoom
  const tam = 40 * vista.escala;
  lienzo.style.backgroundSize = `${tam}px ${tam}px`;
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

lienzo.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".nota")) return; // la nota maneja su propio arrastre
  try { lienzo.setPointerCapture(e.pointerId); } catch (_) {}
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

lienzo.addEventListener("pointermove", (e) => {
  if (!punteros.has(e.pointerId)) return;
  punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (punteros.size >= 2) {
    const p = [...punteros.values()];
    const diametro = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
    const rect = lienzo.getBoundingClientRect();
    const m = momentoCentro(p[0], p[1]);
    const mX = m.x - rect.left, mY = m.y - rect.top;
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
  if (punteros.size === 0) panning = null;
};
lienzo.addEventListener("pointerup", finalizarPuntero);
lienzo.addEventListener("pointercancel", finalizarPuntero);

// Doble clic (raton) -> nueva nota en el punto
lienzo.addEventListener("dblclick", (e) => {
  if (e.target.closest(".nota")) return;
  agregarNota(e.clientX, e.clientY);
});

// Doble toque (tactil) -> nueva nota
let ultimoToque = 0, ultimoToqueX = 0, ultimoToqueY = 0;
lienzo.addEventListener("pointerup", (e) => {
  if (e.pointerType !== "touch") return;
  if (e.target.closest(".nota")) return;
  const ahora = Date.now();
  if (ahora - ultimoToque < INTERVALO_BORRAR && Math.hypot(e.clientX - ultimoToqueX, e.clientY - ultimoToqueY) < 30) {
    agregarNota(e.clientX, e.clientY);
    ultimoToque = 0;
  } else {
    ultimoToque = ahora; ultimoToqueX = e.clientX; ultimoToqueY = e.clientY;
  }
});

// Zoom con la rueda (raton), manteniendo el punto bajo el cursor
lienzo.addEventListener("wheel", (e) => {
  e.preventDefault();
  const rect = lienzo.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
  aplicarZoomEnPunto(mx, my, factor);
}, { passive: false });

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
 * 9) BOTONES DE LA BARRA
 * ----------------------------------------------------------------------- */
document.getElementById("boton-nueva-nota").addEventListener("click", () => {
  const rect = lienzo.getBoundingClientRect();
  agregarNota(rect.left + rect.width / 2, rect.top + rect.height / 2);
});
document.getElementById("boton-zoom-mas").addEventListener("click", () => hacerZoomPor(1.2));
document.getElementById("boton-zoom-menos").addEventListener("click", () => hacerZoomPor(1 / 1.2));
const centralizarEnLienzo = () => {
  // Va al centro literal del lienzo: el origen (0,0) queda en el centro de la pantalla
  const rect = lienzo.getBoundingClientRect();
  vista.escala = 1;
  vista.x = rect.width / 2;
  vista.y = rect.height / 2;
  aplicarTransformacion();
};

document.getElementById("boton-centralizar").addEventListener("click", centralizarEnLienzo);

/* -------------------------------------------------------------------------
 * 10) CONEXIONES ENTRE NOTAS (circulo de la esquina superior izquierda)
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
  const dx = cx - centroX, dy = cy - centroY;
  if (dx === 0 && dy === 0) return { x: centroX, y: centroY };
  const factorX = dx !== 0 ? (rect.w / 2) / Math.abs(dx) : Infinity;
  const factorY = dy !== 0 ? (rect.h / 2) / Math.abs(dy) : Infinity;
  const t = Math.min(factorX, factorY);
  return { x: centroX + dx * t, y: centroY + dy * t };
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

const pintarConexiones = () => {
  for (const el of capaConexiones.querySelectorAll(".conexion-hit, .conexion-linea")) {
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
    dibujarConexion(id, a, b);
  }
};

const dibujarConexion = (id, a, b) => {
  const hit = document.createElementNS(ESTILO_NS, "path");
  hit.setAttribute("d", `M ${a.x} ${a.y} L ${b.x} ${b.y}`);
  hit.setAttribute("class", "conexion-hit");
  hit.setAttribute("fill", "none");
  hit.setAttribute("data-id", id);
  hit.addEventListener("dblclick", () => borrarConexion(id));

  const linea = document.createElementNS(ESTILO_NS, "path");
  linea.setAttribute("d", `M ${a.x} ${a.y} L ${b.x} ${b.y}`);
  linea.setAttribute("class", "conexion-linea");
  linea.setAttribute("fill", "none");
  linea.setAttribute("data-id", id);

  capaConexiones.appendChild(hit);
  capaConexiones.appendChild(linea);
};

const guardarConexion = (id, datos) => {
  if (refsFirebase) {
    refsFirebase.setDoc(refsFirebase.doc(refsFirebase.db, "conexiones", id), datos)
      .catch((e) => console.warn("Firebase write failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || "{}");
    all[id] = datos;
    localStorage.setItem(CLAVE_CONEXIONES, JSON.stringify(all));
  }
};

const borrarConexion = (id, opciones = {}) => {
  const { llamarBackend = true } = opciones;
  conexiones.delete(id);
  pintarConexiones();
  if (!llamarBackend) return;
  if (refsFirebase) {
    refsFirebase.deleteDoc(refsFirebase.doc(refsFirebase.db, "conexiones", id))
      .catch((e) => console.warn("Firebase delete failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || "{}");
    delete all[id];
    localStorage.setItem(CLAVE_CONEXIONES, JSON.stringify(all));
  }
};

const crearConexion = (de, para) => {
  if (!de || !para || de === para) return;
  for (const [, c] of conexiones) {
    if ((c.de === de && c.para === para) || (c.de === para && c.para === de)) return;
  }
  const id = "c_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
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
  try { asa.setPointerCapture(e.pointerId); } catch (_) {}
  document.body.classList.add("conectando");

  const arco = document.createElementNS(ESTILO_NS, "path");
  arco.setAttribute("class", "conexion-temporal");
  arco.setAttribute("fill", "none");
  capaConexiones.appendChild(arco);

  const alMover = (ev) => {
    const { x: cx, y: cy } = pantallaAMundo(ev.clientX, ev.clientY);
    const rect = obtenerRectNota(nota.datos, nota.el);
    const inicio = puntoBorde(rect, cx, cy);
    arco.setAttribute("d", `M ${inicio.x} ${inicio.y} L ${cx} ${cy}`);
    // resaltar la nota destino
    const bajo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.(".nota");
    const destinoId = bajo ? bajo.dataset.id : null;
    notas.forEach((n, nid) => {
      n.el.classList.toggle("nota-destino", nid === destinoId && nid !== id);
    });
  };

  const alSoltar = (ev) => {
    window.removeEventListener("pointermove", alMover);
    window.removeEventListener("pointerup", alSoltar);
    window.removeEventListener("pointercancel", alSoltar);
    arco.remove();
    document.body.classList.remove("conectando");
    notas.forEach((n) => n.el.classList.remove("nota-destino"));
    const bajo = document.elementFromPoint(ev.clientX, ev.clientY)?.closest?.(".nota");
    const destinoId = bajo ? bajo.dataset.id : null;
    if (destinoId && destinoId !== id) crearConexion(id, destinoId);
  };

  window.addEventListener("pointermove", alMover);
  window.addEventListener("pointerup", alSoltar);
  window.addEventListener("pointercancel", alSoltar);
};

/* -------------------------------------------------------------------------
 * 11) ARRANQUE
 * ----------------------------------------------------------------------- */
centralizarEnLienzo();
iniciar();
