/* =========================================================================
 * configuracion.js - Constantes y configuracion (Firebase + lienzo)
 * =========================================================================
 * Todo lo configurable del tablero vive aqui: llaves de localStorage,
 * URLs de Firebase, colores, distancias de snap, etc.
 * Editar este archivo es la forma correcta de cambiar el comportamiento.
 * ========================================================================= */

/* -------------------------------------------------------------------------
 * Firebase (proyecto "ideas-idt-proyecto")
 * ----------------------------------------------------------------------- */
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDuOJYc67s9LMYOPZVzXJqSgnqNBr-jLRU',
  authDomain: 'ideas-idt-proyecto.firebaseapp.com',
  projectId: 'ideas-idt-proyecto',
  storageBucket: 'ideas-idt-proyecto.firebasestorage.app',
  messagingSenderId: '1017173061139',
  appId: '1:1017173061139:web:7ca37472573bc25af999e6',
};

export const USAR_FIREBASE = FIREBASE_CONFIG.apiKey.startsWith('AIza');

/* -------------------------------------------------------------------------
 * localStorage - llaves del respaldo local
 * ----------------------------------------------------------------------- */
export const CLAVE_NOTAS = 'ideas_idt';
export const CLAVE_POOLS = 'ideas_idt_pools';
export const CLAVE_CONEXIONES = 'ideas_idt_conexiones';
export const CLAVE_USUARIO = 'ideas_idt_uid';

/* -------------------------------------------------------------------------
 * Pools: snap entre pools
 * ----------------------------------------------------------------------- */
export const GAP_POOL = 14; // separacion entre pools pegados
export const RADIO_SNAP = 130; // distancia de atraccion para los pools

/* -------------------------------------------------------------------------
 * Notas: colores de la paleta
 * ----------------------------------------------------------------------- */
export const PALETA_COLORES = ['#ffe27a', '#a7e8bd', '#9ec5ff', '#ffb3c1', '#d9b3ff'];

/* -------------------------------------------------------------------------
 * Conexiones / URLs
 * ----------------------------------------------------------------------- */
export const ES_URL = /^\s*(https?:\/\/[^\s]+)/i;

/* -------------------------------------------------------------------------
 * Zoom (lienzo)
 * ----------------------------------------------------------------------- */
export const ZOOM_MIN = 0.2;
export const ZOOM_MAX = 3;

/* -------------------------------------------------------------------------
 * Rejilla del lienzo (estilo draw.io: 4x4 por cuadrado principal)
 * ----------------------------------------------------------------------- */
export const GRID_SIZE = 40; // tamano del cuadrado principal (px)
export const GRID_SUB = 4; // sub-cuadrados por lado (4x4)
export const GRID_PASO = GRID_SIZE / GRID_SUB; // paso de snap (10px)
