/* =========================================================================
 * NOTOCAR - Tablero de notas infinito (lienzo que se mueve y hace zoom)
 * Guarda las notas en Firebase Cloud Firestore para que cualquiera
 * pueda colaborar en la nube. Si Firebase falla, usa localStorage.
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
      const local = JSON.parse(localStorage.getItem("notocar") || "{}");
      applyRemote(local);
    }
  } else {
    statusEl.textContent = "Modo local (sin Firebase)";
    const local = JSON.parse(localStorage.getItem("notocar") || "{}");
    applyRemote(local);
  }
}

/* -------------------------------------------------------------------------
 * 4) SINCRONIZACION: pintar lo que llega de Firebase/localStorage
 * ----------------------------------------------------------------------- */
function applyRemote(data) {
  // Crear/actualizar notas que llegaron
  for (const id in data) {
    const d = data[id];
    if (!notes.has(id)) createNoteEl(id, d);
    else updateNoteEl(id, d);
  }
  // Borrar notas que ya no existen
  for (const id of [...notes.keys()]) {
    if (!(id in data)) removeNoteEl(id);
  }
}

/* Guardar una nota en el backend activo (Firestore o localStorage) */
function persist(id, data) {
  if (firebaseRefs) {
    // Escribimos el documento notes/<id>
    setDoc(firebaseRefs.doc(firebaseRefs.db, "notes", id), data)
      .catch((e) => console.warn("Firebase write failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem("notocar") || "{}");
    all[id] = data;
    localStorage.setItem("notocar", JSON.stringify(all));
  }
}

/* Borrar una nota del backend activo */
function persistDelete(id) {
  if (firebaseRefs) {
    deleteDoc(firebaseRefs.doc(firebaseRefs.db, "notes", id))
      .catch((e) => console.warn("Firebase delete failed:", e));
  } else {
    const all = JSON.parse(localStorage.getItem("notocar") || "{}");
    delete all[id];
    localStorage.setItem("notocar", JSON.stringify(all));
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

  // Mover la nota arrastrando la barra
  bar.addEventListener("mousedown", (e) => startDragNote(e, id));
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
let dragNote = null;
function startDragNote(e, id) {
  e.preventDefault();
  const note = notes.get(id);
  const startX = e.clientX, startY = e.clientY;
  const origX = note.data.x, origY = note.data.y;
  dragNote = { id, startX, startY, origX, origY };

  const move = (ev) => {
    const dx = (ev.clientX - startX) / view.scale;
    const dy = (ev.clientY - startY) / view.scale;
    note.data.x = origX + dx;
    note.data.y = origY + dy;
    note.el.style.left = note.data.x + "px";
    note.el.style.top  = note.data.y + "px";
  };
  const up = () => {
    window.removeEventListener("mousemove", move);
    window.removeEventListener("mouseup", up);
    persist(id, note.data);
    dragNote = null;
  };
  window.addEventListener("mousemove", move);
  window.addEventListener("mouseup", up);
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
 * 7) MOVER Y ZOOM DEL LIENZO (pan & zoom)
 * ----------------------------------------------------------------------- */
function applyTransform() {
  world.style.transform =
    `translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
}

// Pan: arrastrar el fondo
let panning = null;
viewport.addEventListener("mousedown", (e) => {
  if (e.target.closest(".note")) return; // si es una nota, no movemos el lienzo
  panning = { x: e.clientX, y: e.clientY, ox: view.x, oy: view.y };
});
window.addEventListener("mousemove", (e) => {
  if (!panning) return;
  view.x = panning.ox + (e.clientX - panning.x);
  view.y = panning.oy + (e.clientY - panning.y);
  applyTransform();
});
window.addEventListener("mouseup", () => (panning = null));

// Doble clic en el fondo -> nueva nota
viewport.addEventListener("dblclick", (e) => {
  if (e.target.closest(".note")) return;
  addNote(e.clientX, e.clientY);
});

// Zoom con la rueda, manteniendo el punto bajo el cursor
viewport.addEventListener("wheel", (e) => {
  e.preventDefault();
  const rect = viewport.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1;
  const newScale = Math.min(3, Math.max(0.2, view.scale * factor));
  // Ajusta el desplazamiento para hacer zoom hacia el cursor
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
  view.x = view.y = 0; view.scale = 1; applyTransform();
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
