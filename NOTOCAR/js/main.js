/* =========================================================================
 * main.js - Punto de entrada: conecta gestos, barra, teclado y Firebase
 * =========================================================================
 * Para arrancar el tablero, importa este archivo desde index.html (como
 * módulo ESM). Toda la lógica está dividida en módulos js/*.
 * ========================================================================= */

import { aplicarGestos } from './gestos.js';
import { configurarBarra, aplicarTeclas } from './ui.js';
import { centralizarEnLienzo } from './panzoom.js';
import { iniciar } from './firebase.js';

import './modal.js'; // registra el click del modal (side-effect)

import './notas.js'; // asegura que el módulo que crea notas (y su init) esté cargado
import './pools.js'; // ídem para pools

centralizarEnLienzo();
configurarBarra();
aplicarTeclas();
aplicarGestos();
iniciar();
