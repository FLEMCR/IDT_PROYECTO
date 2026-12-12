/* =========================================================================
 * conexiones.js - Lineas entre notas (circulo de la esquina superior izq.)
 * Encima: linea recta + flecha al final (junto a la nota destino).
 * ========================================================================= */

import { capaConexiones, estado, conexiones, notas } from './estado.js';
import { pantallaAMundo } from './panzoom.js';
import { almacenarConexion, eliminarConexionRemoto } from './almacenamiento.js';

const ESTILO_NS = 'http://www.w3.org/2000/svg';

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
      if (
        ahora - estado.ultimoToqueLinea < 320 &&
        Math.hypot(e.clientX - estado.ultimoToqueLineaX, e.clientY - estado.ultimoToqueLineaY) < 40
      ) {
        borrarConexion(id);
        estado.ultimoToqueLinea = 0;
      } else {
        estado.ultimoToqueLinea = ahora;
        estado.ultimoToqueLineaX = e.clientX;
        estado.ultimoToqueLineaY = e.clientY;
      }
    });
  }
};

export const pintarConexiones = () => {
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

export const crearConexion = (de, para) => {
  if (!de || !para || de === para) return;
  for (const [, c] of conexiones) {
    if ((c.de === de && c.para === para) || (c.de === para && c.para === de)) return;
  }
  const id = 'c_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
  conexiones.set(id, { de, para, id });
  pintarConexiones();
  almacenarConexion(id, { de, para });
};

export const borrarConexion = (id, opciones = {}) => {
  const { llamarBackend = true } = opciones;
  conexiones.delete(id);
  pintarConexiones();
  if (!llamarBackend) return;
  eliminarConexionRemoto(id);
};

export const iniciarConexion = (e, id) => {
  e.preventDefault();
  e.stopPropagation();
  const nota = notas.get(id);
  if (!nota) return;
  const asa = e.currentTarget;
  try {
    asa.setPointerCapture(e.pointerId);
  } catch (_) {}
  document.body.classList.add('conectando');

  // Arco temporal: linea recta + punta hacia el cursor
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
