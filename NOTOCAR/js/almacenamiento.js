/* =========================================================================
 * almacenamiento.js - Persistencia: localStorage (respaldo) + Firestore
 * ========================================================================= */

import { estado } from './estado.js';
import { CLAVE_NOTAS, CLAVE_POOLS, CLAVE_CONEXIONES } from './configuracion.js';

const leerLocal = (clave) => {
  try {
    return JSON.parse(localStorage.getItem(clave) || '{}');
  } catch (e) {
    return {};
  }
};

/* -------------------------------------------------------------------------
 * Notas
 * ----------------------------------------------------------------------- */
export const persistirNota = (id, datos) => {
  // Copia local siempre: asi aunque la regla de Firestore deniegue la escritura,
  // los datos se conservan en este navegador.
  const all = leerLocal(CLAVE_NOTAS);
  all[id] = datos;
  localStorage.setItem(CLAVE_NOTAS, JSON.stringify(all));
  if (estado.refsFirebase) {
    estado.refsFirebase
      .setDoc(estado.refsFirebase.doc(estado.refsFirebase.db, 'notes', id), datos)
      .catch((e) => console.warn('Firebase write failed:', e));
  }
};

export const persistirBorradoNota = (id) => {
  const all = leerLocal(CLAVE_NOTAS);
  delete all[id];
  localStorage.setItem(CLAVE_NOTAS, JSON.stringify(all));
  if (estado.refsFirebase) {
    estado.refsFirebase
      .deleteDoc(estado.refsFirebase.doc(estado.refsFirebase.db, 'notes', id))
      .catch((e) => console.warn('Firebase delete failed:', e));
  }
};

/* -------------------------------------------------------------------------
 * Pools
 * ----------------------------------------------------------------------- */
export const persistirPool = (id, datos) => {
  const all = leerLocal(CLAVE_POOLS);
  all[id] = datos;
  localStorage.setItem(CLAVE_POOLS, JSON.stringify(all));
  if (estado.refsFirebase) {
    estado.refsFirebase
      .setDoc(estado.refsFirebase.doc(estado.refsFirebase.db, 'pools', id), datos)
      .catch((e) => console.warn('Firebase write failed:', e));
  }
};

export const persistirBorradoPool = (id) => {
  const all = leerLocal(CLAVE_POOLS);
  delete all[id];
  localStorage.setItem(CLAVE_POOLS, JSON.stringify(all));
  if (estado.refsFirebase) {
    estado.refsFirebase
      .deleteDoc(estado.refsFirebase.doc(estado.refsFirebase.db, 'pools', id))
      .catch((e) => console.warn('Firebase delete failed:', e));
  }
};

/* -------------------------------------------------------------------------
 * Conexiones
 * ----------------------------------------------------------------------- */
export const almacenarConexion = (id, datos) => {
  const all = leerLocal(CLAVE_CONEXIONES);
  all[id] = datos;
  localStorage.setItem(CLAVE_CONEXIONES, JSON.stringify(all));
  if (estado.refsFirebase) {
    estado.refsFirebase
      .setDoc(estado.refsFirebase.doc(estado.refsFirebase.db, 'conexiones', id), datos)
      .catch((e) => console.warn('Firebase write failed:', e));
  }
};

export const eliminarConexionRemoto = (id) => {
  const all = leerLocal(CLAVE_CONEXIONES);
  delete all[id];
  localStorage.setItem(CLAVE_CONEXIONES, JSON.stringify(all));
  if (estado.refsFirebase) {
    estado.refsFirebase
      .deleteDoc(estado.refsFirebase.doc(estado.refsFirebase.db, 'conexiones', id))
      .catch((e) => console.warn('Firebase delete failed:', e));
  }
};
