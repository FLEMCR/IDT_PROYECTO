/* =========================================================================
 * modal.js - Modal de confirmacion
 * ========================================================================= */

import { modal } from './estado.js';

let confirmarCallback = null;

export const cerrarModal = () => {
  modal.classList.add('oculto');
  confirmarCallback = null;
};

export const abrirModal = (titulo, detalle, callback) => {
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
