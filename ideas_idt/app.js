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
 *    Usamos Cloud Firestore (no Realtime Database), asi que NO hace falta
 *    databaseURL. La configuracion es la que te dio Firebase para la Web App.
 * ----------------------------------------------------------------------- */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDuOJYc67s9LMYOPZVzXJqSgnqNBr-jLRU",
  authDomain: "ideas-idt-proyecto.firebaseapp.com",
  projectId: "ideas-idt-proyecto",
  storageBucket: "ideas-idt-proyecto.firebasestorage.app",
  messagingSenderId: "1017173061139",
  appId: "1:1017173061139:web:7ca37472573bc25af999e6"
};

const USE_FIREBASE = FIREBASE_CONFIG.apiKey.startsWith("AIza");

/* -------------------------------------------------------------------------
 * 2) ESTADO Y REFERENCIAS DEL DOM
 * ----------------------------------------------------------------------- */
const viewport = document.getElementById("viewport");
const world    = document.getElementById("world");
const statusEl = document.getElementById("status");

const view = { x: 0, y: 0, scale: 1 };   // posición y zoom del lienzo
const notes = new Map();                 // id -> { el, data }
let firebaseRefs = null;                 // se llena si usamos Firebase

/* -------------------------------------------------------------------------
 * 3) INICIO: conectar Firebase o usar localStorage
 * ----------------------------------------------------------------------- */
async function init() {
  if (USE_FIREBASE) {
    try {
      const app = initializeApp(FIREBASE_CONFIG);
      const db = getFirestore(app);
      firebaseRefs = { db, collection, doc, onSnapshot, setDoc, deleteDoc };
      statusEl.textContent = "Firebase conectado";
      // Escucha cambios en tiempo real (para colaborar varios a la vez)
      onSnapshot(collection(db, "notes"), (snap) => {
        const data = {};
        snap.forEach((d) => { data[d.id] = d.data(); });
        applyRemote(data);
      });
    } catch (err) {
      console.error(err);
      statusEl.textContent = "Error Firebase -> uso local";
      const local = JSON.parse(localStorage.getItem("ideas_idt") || "{}");
      applyRemote(local);
    }
  } else {
    statusEl.textContent = "Modo local (sin Firebase)";
    const local = JSON.parse(localStorage.getItem("ideas_idt") || "{}");
    applyRemote(local);
  }
}

/* -------------------------------------------------------------------------
 * 4) SINCRONIZACION: pintar lo que llega de Firebase/localStorage
 * ----------------------------------------------------------------------- */
function applyRemote(data) {
  for (const id in data) {
    const d = data[id];
    if (!notes.has(id)) createNoteEl(id, d);
    else updateNoteEl(id, d);
  }
  for (const id of [...notes.keys()]) {
    if (!(id in data)) removeNoteEl(id);
  }
}

/* Guardar una nota en el backend activo (Firestore o localStorage) */
function persist(id, data) {
  if (firebaseRefs) {
    setDoc(firebaseRefs.doc(firebaseRefs.db, "notes", id), data)
      .catch((e) => console.warn("Firebase write failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem("ideas_idt") || "{}");
    all[id] = data;
    localStorage.setItem("ideas_idt", JSON.stringify(all));
  }
}

/* Borrar una nota del backend activo */
function persistDelete(id) {
  if (firebaseRefs) {
    deleteDoc(firebaseRefs.doc(firebaseRefs.db, "notes", id))
      .catch((e) => console.warn("Firebase delete failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem("ideas_idt") || "{}");
    delete all[id];
    localStorage.setItem("ideas_idt", JSON.stringify(all));
  }
}

/* -------------------------------------------------------------------------
 * 5) CREAR Y EDITAR NOTAS EN PANTALLA
 * ----------------------------------------------------------------------- */
function createNoteEl(id, data) {
  const el = document.createElement("div");
  el.className = "note";
  el.dataset.id = id;

  const bar = document.createElement("div");
  bar.className = "bar";
  const del = document.createElement("button");
  del.className = "del";
  del.textContent = "X";
  del.title = "Borrar nota";
  bar.appendChild(del);

  const text = document.createElement("div");
  text.className = "text";
  text.contentEditable = "true";

  el.appendChild(bar);
  el.appendChild(text);
  world.appendChild(el);

  const note = { el, data: { ...data } };
  notes.set(id, note);
  updateNoteEl(id, data);

  // Mover la nota arrastrando la barra (puntero)
  bar.addEventListener("pointerdown", (e) => startDragNote(e, id));
  // Editar texto
  text.addEventListener("input", () => {
    note.data.text = text.innerText;
    persist(id, note.data);
  });
  // Borrar
  del.addEventListener("click", () => {
    persistDelete(id);
    removeNoteEl(id);
  });

  return note;
}

function updateNoteEl(id, data) {
  const note = notes.get(id);
  if (!note) return;
  note.data = { ...note.data, ...data };
  note.el.style.left = note.data.x + "px";
  note.el.style.top  = note.data.y + "px";
  note.el.style.background = note.data.color || "#ffe27a";
  // No pisamos el texto mientras el usuario está escribiendo ahí
  const textEl = note.el.querySelector(".text");
  if (document.activeElement !== textEl) {
    textEl.innerText = note.data.text || "";
  }
}

function removeNoteEl(id) {
  const note = notes.get(id);
  if (note) note.el.remove();
  notes.delete(id);
}

/* -------------------------------------------------------------------------
 * 6) MOVER NOTAS (drag) y AÑADIR NOTAS
 * ----------------------------------------------------------------------- */
function startDragNote(e, id) {
  e.preventDefault();
  const note = notes.get(id);
  const startX = e.clientX, startY = e.clientY;
  const origX = note.data.x, origY = note.data.y;

  const move = (ev) => {
    const dx = (ev.clientX - startX) / view.scale;
    const dy = (ev.clientY - startY) / view.scale;
    note.data.x = origX + dx;
    note.data.y = origY + dy;
    note.el.style.left = note.data.x + "px";
    note.el.style.top  = note.data.y + "px";
  };
  const up = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    persist(id, note.data);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
}

function addNote(screenX, screenY) {
  const id = "n_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  // Convertir coordenadas de pantalla a coordenadas del mundo
  const rect = viewport.getBoundingClientRect();
  const wx = (screenX - rect.left - view.x) / view.scale;
  const wy = (screenY - rect.top  - view.y) / view.scale;
  const colors = ["#ffe27a", "#a7e8bd", "#9ec5ff", "#ffb3c1", "#d9b3ff"];
  const data = {
    x: Math.round(wx), y: Math.round(wy),
    text: "Nueva idea...",
    color: colors[Math.floor(Math.random() * colors.length)],
  };
  const note = createNoteEl(id, data);
  persist(id, data);
  note.el.querySelector(".text").focus();
  // Selecciona el texto para reemplazarlo fácil
  const range = document.createRange();
  range.selectNodeContents(note.el.querySelector(".text"));
  const sel = window.getSelection();
  sel.removeAllRanges(); sel.addRange(range);
}

/* -------------------------------------------------------------------------
 * 7) MOVER Y ZOOM DEL LIENZO (pan & zoom) - raton y tactil
 * ----------------------------------------------------------------------- */
function applyTransform() {
  world.style.transform =
    `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
  // Cuadricula infinita: se dibuja en el viewport y se desplaza con pan/zoom
  const size = 40 * view.scale;
  viewport.style.backgroundSize = `${size}px ${size}px`;
  viewport.style.backgroundPosition = `${view.x}px ${view.y}px`;
}

// Pan con un dedo/raton y zoom con pellizco (dos punteros)
const pointers = new Map();
let pinchStartDist = 1;
let pinchStartScale = 1;
let panning = null;

function midOf(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }

viewport.addEventListener("pointerdown", (e) => {
  if (e.target.closest(".note")) return; // la nota maneja su propio arrastre
  try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 1) {
    panning = { x: e.clientX, y: e.clientY, ox: view.x, oy: view.y };
  } else if (pointers.size === 2) {
    const p = [...pointers.values()];
    pinchStartDist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
    pinchStartScale = view.scale;
    panning = null;
  }
});

viewport.addEventListener("pointermove", (e) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size >= 2) {
    const p = [...pointers.values()];
    const dist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
    const rect = viewport.getBoundingClientRect();
    const m = midOf(p[0], p[1]);
    const mx = m.x - rect.left, my = m.y - rect.top;
    const newScale = Math.min(3, Math.max(0.2, pinchStartScale * (dist / pinchStartDist)));
    view.x = mx - (mx - view.x) * (newScale / view.scale);
    view.y = my - (my - view.y) * (newScale / view.scale);
    view.scale = newScale;
    applyTransform();
  } else if (panning) {
    view.x = panning.ox + (e.clientX - panning.x);
    view.y = panning.oy + (e.clientY - panning.y);
    applyTransform();
  }
});

function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinchStartDist = 1;
  if (pointers.size === 0) panning = null;
}
viewport.addEventListener("pointerup", endPointer);
viewport.addEventListener("pointercancel", endPointer);

// Doble clic (raton) -> nueva nota en el punto
viewport.addEventListener("dblclick", (e) => {
  if (e.target.closest(".note")) return;
  addNote(e.clientX, e.clientY);
});

// Doble toque (tactil) -> nueva nota
let lastTap = 0, lastTapX = 0, lastTapY = 0;
viewport.addEventListener("pointerup", (e) => {
  if (e.pointerType !== "touch") return;
  if (e.target.closest(".note")) return;
  const now = Date.now();
  if (now - lastTap < 320 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 30) {
    addNote(e.clientX, e.clientY);
    lastTap = 0;
  } else {
    lastTap = now; lastTapX = e.clientX; lastTapY = e.clientY;
  }
});

// Zoom con la rueda (raton), manteniendo el punto bajo el cursor
viewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  const rect = viewport.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
  const newScale = Math.min(3, Math.max(0.2, view.scale * factor));
  view.x = mx - (mx - view.x) * (newScale / view.scale);
  view.y = my - (my - view.y) * (newScale / view.scale);
  view.scale = newScale;
  applyTransform();
}, { passive: false });

/* -------------------------------------------------------------------------
 * 8) BOTONES DE LA BARRA
 * ----------------------------------------------------------------------- */
document.getElementById("addNote").addEventListener("click", () => {
  // Crea la nota en el centro de la vista actual
  const rect = viewport.getBoundingClientRect();
  addNote(rect.left + rect.width / 2, rect.top + rect.height / 2);
});
document.getElementById("zoomIn").addEventListener("click", () => zoomBy(1.2));
document.getElementById("zoomOut").addEventListener("click", () => zoomBy(1 / 1.2));
document.getElementById("resetView").addEventListener("click", () => {
  // Va al centro literal del lienzo: el origen (0,0) queda en el centro de la pantalla
  const rect = viewport.getBoundingClientRect();
  view.scale = 1;
  view.x = rect.width / 2;
  view.y = rect.height / 2;
  applyTransform();
});

function zoomBy(factor) {
  const rect = viewport.getBoundingClientRect();
  const mx = rect.width / 2, my = rect.height / 2;
  const newScale = Math.min(3, Math.max(0.2, view.scale * factor));
  view.x = mx - (mx - view.x) * (newScale / view.scale);
  view.y = my - (my - view.y) * (newScale / view.scale);
  view.scale = newScale;
  applyTransform();
}

/* -------------------------------------------------------------------------
 * 9) ARRANQUE
 * ----------------------------------------------------------------------- */
applyTransform();
init();
