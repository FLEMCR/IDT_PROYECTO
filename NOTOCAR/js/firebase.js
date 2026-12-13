/* =========================================================================
 * firebase.js - Inicializacion de Firebase y sincronizacion con el tablero
 * =========================================================================
 * Si Firebase falla, se usa el respaldo local (localStorage).
 * ========================================================================= */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, doc, onSnapshot, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

import { estado, notas, pools, conexiones, ocultarCargador } from './estado.js';
import { FIREBASE_CONFIG, USAR_FIREBASE, CLAVE_NOTAS, CLAVE_POOLS, CLAVE_CONEXIONES } from './configuracion.js';
import { crearElementoNota, actualizarElementoNota, eliminarElementoNota } from './notas.js';
import { crearElementoPool, actualizarElementoPool, eliminarElementoPool } from './pools.js';
import { pintarConexiones } from './conexiones.js';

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

const reiniciarModoLocal = () => {
  aplicarDatosRemotos(JSON.parse(localStorage.getItem(CLAVE_NOTAS) || '{}'));
  aplicarPoolsRemotos(JSON.parse(localStorage.getItem(CLAVE_POOLS) || '{}'));
  aplicarConexionesRemotos(JSON.parse(localStorage.getItem(CLAVE_CONEXIONES) || '{}'));
};

export const iniciar = async () => {
  if (USAR_FIREBASE) {
    try {
      const app = initializeApp(FIREBASE_CONFIG);
      const db = getFirestore(app);
      estado.refsFirebase = { db, collection, doc, onSnapshot, setDoc, deleteDoc };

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
