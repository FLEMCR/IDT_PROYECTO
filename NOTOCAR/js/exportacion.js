/* =========================================================================
 * exportacion.js - Exportacion del tablero (PNG de alta calidad + JSON)
 * =========================================================================
 * PNG: dibuja el tablero completo sobre un canvas a varios puntos por pixel
 *   (escala alta) para no perder calidad al hacer zoom.
 * JSON: descarga los datos crudos (notas, pools, conexiones) para respaldo/import.
 * ========================================================================= */

import { notas, pools, conexiones } from './estado.js';
import { GRID_SIZE, GRID_SUB } from './configuracion.js';

const FONDO = '#15171c';
const GRID_PRINCIPAL = '#2e3240';
const GRID_SECUNDARIA = '#242832';
const MOSTRAR_GRID_SUAVE = true;

const MAX_LADO = 8192; // limite de canvas por lado (px)
const ESCALA_MAX = 3; // maxima resolucion de salida

/* -------------------------------------------------------------------------
 * Toast (notificacion temporal)
 * ----------------------------------------------------------------------- */
let toastTimer = null;
export const mostrarToast = (mensaje) => {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
};

/* -------------------------------------------------------------------------
 * Caja del contenido (notas + pools)
 * ----------------------------------------------------------------------- */
export const cajaContenido = () => {
  let minx = Infinity,
    miny = Infinity,
    maxx = -Infinity,
    maxy = -Infinity;
  for (const [, n] of notas) {
    const el = n.el;
    if (!el || !el.offsetWidth) continue;
    const x = n.datos.x || 0,
      y = n.datos.y || 0;
    const w = el.offsetWidth,
      h = el.offsetHeight;
    if (x < minx) minx = x;
    if (y < miny) miny = y;
    if (x + w > maxx) maxx = x + w;
    if (y + h > maxy) maxy = y + h;
  }
  for (const [, p] of pools) {
    const x = p.datos.x || 0,
      y = p.datos.y || 0;
    const w = p.datos.w || 520,
      h = p.datos.h || 360;
    if (x < minx) minx = x;
    if (y < miny) miny = y;
    if (x + w > maxx) maxx = x + w;
    if (y + h > maxy) maxy = y + h;
  }
  if (!isFinite(minx) || !isFinite(maxx) || maxy - miny <= 0 || maxx - minx <= 0) return null;
  return { minx, miny, maxx, maxy };
};

const fechaISO = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

const descargar = (url, nombre) => {
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
};

const rrect = (ctx, x, y, w, h, r) => {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
};

const envolver = (ctx, texto, maxW) => {
  const lineas = [];
  for (const linea of (texto || '').split('\n')) {
    if (linea === '') {
      lineas.push('');
      continue;
    }
    let rest = linea;
    while (rest.length) {
      if (ctx.measureText(rest).width <= maxW) {
        lineas.push(rest);
        break;
      }
      let i = rest.length;
      while (i > 0 && ctx.measureText(rest.slice(0, i)).width > maxW) i--;
      if (i <= 0) {
        lineas.push(rest.slice(0, 1));
        rest = rest.slice(1);
        continue;
      }
      // pegar antes de la ultima palabra para que no se parta feo
      const espacio = rest.lastIndexOf(' ', i);
      if (espacio > 0 && i - espacio < Math.max(1, Math.floor(i * 0.4))) i = espacio;
      lineas.push(rest.slice(0, i));
      rest = rest.slice(i).trimStart();
    }
  }
  return lineas;
};

/* -------------------------------------------------------------------------
 * PNG
 * ----------------------------------------------------------------------- */
const dibujarGrilla = (ctx, minx, miny, maxx, maxy) => {
  if (!MOSTRAR_GRID_SUAVE) return;
  const paso = GRID_SIZE / GRID_SUB; // 10px
  ctx.lineWidth = 1;
  // sub-rejilla
  ctx.strokeStyle = GRID_SECUNDARIA;
  ctx.beginPath();
  for (let x = Math.floor(minx / paso) * paso; x <= maxx; x += paso) {
    ctx.moveTo(x, miny);
    ctx.lineTo(x, maxy);
  }
  for (let y = Math.floor(miny / paso) * paso; y <= maxy; y += paso) {
    ctx.moveTo(minx, y);
    ctx.lineTo(maxx, y);
  }
  ctx.stroke();
  // rejilla principal
  ctx.strokeStyle = GRID_PRINCIPAL;
  ctx.beginPath();
  for (let x = Math.floor(minx / GRID_SIZE) * GRID_SIZE; x <= maxx; x += GRID_SIZE) {
    ctx.moveTo(x, miny);
    ctx.lineTo(x, maxy);
  }
  for (let y = Math.floor(miny / GRID_SIZE) * GRID_SIZE; y <= maxy; y += GRID_SIZE) {
    ctx.moveTo(minx, y);
    ctx.lineTo(maxx, y);
  }
  ctx.stroke();
};

// Geometria de la conexion (mismas reglas que conexiones.js)
const cajaConexion = (datos, el) => ({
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
  const fx = dx !== 0 ? rect.w / 2 / Math.abs(dx) : Infinity;
  const fy = dy !== 0 ? rect.h / 2 / Math.abs(dy) : Infinity;
  const t = Math.min(fx, fy);
  return { x: centroX + dx * t, y: centroY + dy * t };
};

const ajustarPuntoFinal = (b, hacia, margen) => {
  const dx = hacia.x - b.x,
    dy = hacia.y - b.y;
  const d = Math.hypot(dx, dy) || 1;
  return { x: b.x + (dx / d) * margen, y: b.y + (dy / d) * margen };
};

const construirPunta = (b, cx, cy, longitud = 15, ancho = 11) => {
  const ang = Math.atan2(b.y - cy, b.x - cx);
  const bx = b.x - Math.cos(ang) * longitud;
  const by = b.y - Math.sin(ang) * longitud;
  const px = Math.cos(ang + Math.PI / 2) * (ancho / 2);
  const py = Math.sin(ang + Math.PI / 2) * (ancho / 2);
  return (
    `M ${b.x} ${b.y} L ${bx + px} ${by + py} L ${bx - px} ${by - py} Z`
  );
};

const dibujarConexion = (ctx, c) => {
  const notaDe = notas.get(c.de);
  const notaPara = notas.get(c.para);
  if (!notaDe || !notaPara) return;
  const rectDe = cajaConexion(notaDe.datos, notaDe.el);
  const rectPara = cajaConexion(notaPara.datos, notaPara.el);
  const centroDe = { x: rectDe.x + rectDe.w / 2, y: rectDe.y + rectDe.h / 2 };
  const centroPara = { x: rectPara.x + rectPara.w / 2, y: rectPara.y + rectPara.h / 2 };
  const a = puntoBorde(rectDe, centroPara.x, centroPara.y);
  const b0 = puntoBorde(rectPara, centroDe.x, centroDe.y);
  const b = ajustarPuntoFinal(b0, centroDe, 4);
  ctx.save();
  ctx.strokeStyle = '#89a7ff';
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.restore();
  // punta de flecha
  ctx.save();
  ctx.fillStyle = '#cfe0ff';
  ctx.fill(new Path2D(construirPunta(b, a.x, a.y)));
  ctx.restore();
};

const dibujarPool = (ctx, p) => {
  const d = p.datos;
  const x = d.x || 0,
    y = d.y || 0;
  const w = d.w || 520,
    h = d.h || 360;
  // caja del pool (borde)
  rrect(ctx, x, y, w, h, 12);
  ctx.strokeStyle = '#f0f1f5';
  ctx.lineWidth = 2;
  ctx.stroke();
  const headerW = d.headerW || (window.innerWidth <= 560 ? 110 : 128);
  const headerX = x + 4;
  const headerY = y + 4;
  const headerH = h - 8;
  // nombre (centrado en el header, con wrap)
  const nombre = (d.nombre || 'Pool').trim();
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 14px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#ffffff';
  const maxW = headerW - 28;
  const lineas = envolver(ctx, nombre, maxW);
  const lineH = 19;
  const totalH = lineas.length * lineH;
  lineas.forEach((ln, i) => {
    ctx.fillText(ln, headerX + (headerW - 8) / 2, y + h / 2 - totalH / 2 + i * lineH + lineH / 2);
  });
  ctx.restore();
  // divisor
  const dX = x + headerW + 6;
  ctx.save();
  ctx.strokeStyle = 'rgba(240, 241, 245, 0.35)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(dX, y + 10);
  ctx.lineTo(dX, y + h - 10);
  ctx.stroke();
  ctx.restore();
};

const dibujarNota = (ctx, n) => {
  const el = n.el;
  const x = n.datos.x || 0,
    y = n.datos.y || 0;
  const w = el.offsetWidth || 200;
  const h = el.offsetHeight || 130;
  const color = n.datos.color || '#ffe27a';
  // caja con sombra
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  rrect(ctx, x, y, w, h, 8);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
  // texto
  const textoEl = el.querySelector('.texto');
  const texto = (textoEl ? textoEl.innerText : '') || n.datos.text || '';
  const barra = el.querySelector('.barra');
  const reacciones = el.querySelector('.reacciones');
  const barraH = barra ? barra.offsetHeight : 28;
  const reaccionesH = reacciones ? reacciones.offsetHeight : 34;
  const padX = 10;
  const maxTextW = w - padX * 2;
  const regionY = y + barraH + 4;
  const regionH = Math.max(0, h - barraH - reaccionesH - 8);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 2, regionY, maxTextW + 2, regionH);
  ctx.clip();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.font = '15px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = '#1a1a1a';
  const lineas = envolver(ctx, texto, maxTextW);
  const lineH = 21;
  lineas.forEach((ln, i) => {
    ctx.fillText(ln, x + padX, regionY + 6 + i * lineH);
  });
  ctx.restore();
  // reacciones (favor / contra)
  if (reacciones) {
    const lineY = y + h - reaccionesH;
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.10)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 6, lineY);
    ctx.lineTo(x + w - 6, lineY);
    ctx.stroke();
    ctx.restore();
    const votos = n.datos.votos || n.datos.votes || {};
    let favor = 0,
      contra = 0;
    for (const k in votos) {
      if (votos[k] === 'favor') favor++;
      if (votos[k] === 'contra') contra++;
    }
    const pillH = 26;
    const pillW = (w - 18) / 2;
    const pillY = y + h - reaccionesH + (reaccionesH - pillH) / 2;
    ctx.save();
    ctx.font = '12px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // favor
    rrect(ctx, x + 8, pillY, pillW, pillH, 999);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#333';
    ctx.fillText(`👍 ${favor}`, x + 8 + pillW / 2, pillY + pillH / 2 + 1);
    // contra
    const contraX = x + 10 + pillW;
    rrect(ctx, contraX, pillY, pillW, pillH, 999);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.stroke();
    ctx.fillStyle = '#333';
    ctx.fillText(`👎 ${contra}`, contraX + pillW / 2, pillY + pillH / 2 + 1);
    ctx.restore();
  }
};

export const exportarPNG = () => {
  let caja = cajaContenido();
  if (!caja || !notas.size && !pools.size) {
    mostrarToast('El tablero está vacío: nada que exportar.');
    return;
  }
  const pad = 48;
  const w = caja.maxx - caja.minx;
  const h = caja.maxy - caja.miny;
  const scale = Math.max(0.5, Math.min(ESCALA_MAX, MAX_LADO / Math.max(w + pad * 2, h + pad * 2)));

  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil((w + pad * 2) * scale);
  canvas.height = Math.ceil((h + pad * 2) * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    mostrarToast('Canvas no disponible en este navegador.');
    return;
  }
  ctx.scale(scale, scale);
  ctx.translate(pad - caja.minx, pad - caja.miny);

  // fondo + rejilla
  ctx.fillStyle = FONDO;
  ctx.fillRect(caja.minx - pad, caja.miny - pad, w + pad * 2, h + pad * 2);
  dibujarGrilla(ctx, caja.minx - pad, caja.miny - pad, caja.maxx + pad, caja.maxy + pad);

  // pools (debajo de las conexiones)
  for (const [, p] of pools) dibujarPool(ctx, p);

  // conexiones (debajo de las notas)
  for (const [, c] of conexiones) dibujarConexion(ctx, c);

  // notas
  for (const [, n] of notas) dibujarNota(ctx, n);

  canvas.toBlob(
    (blob) => {
      if (!blob) {
        mostrarToast('No se pudo generar el PNG (toBlob fallo).');
        return;
      }
      const url = URL.createObjectURL(blob);
      descargar(url, `IDEAS-IDT-tablero-${fechaISO()}.png`);
      mostrarToast(`Tablero exportado · ${canvas.width}×${canvas.height}px (${scale.toFixed(2)}x)`);
    },
    'image/png'
  );
};

/* -------------------------------------------------------------------------
 * JSON
 * ----------------------------------------------------------------------- */
export const exportarJSON = () => {
  if (!notas.size && !pools.size) {
    mostrarToast('El tablero está vacío: nada que exportar.');
    return;
  }
  const notasObj = {},
    poolsObj = {},
    conObj = {};
  for (const [id, n] of notas) {
    const d = { ...n.datos };
    delete d.id;
    notasObj[id] = d;
  }
  for (const [id, p] of pools) {
    const d = { ...p.datos };
    delete d.id;
    poolsObj[id] = d;
  }
  for (const [id, c] of conexiones) {
    conObj[id] = { de: c.de, para: c.para };
  }
  const datos = {
    app: 'IDEAS IDT',
    version: 1,
    fecha: new Date().toISOString(),
    notas: notasObj,
    pools: poolsObj,
    conexiones: conObj,
  };
  const blob = new Blob([JSON.stringify(datos, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  descargar(url, `IDEAS-IDT-tablero-${fechaISO()}.json`);
  mostrarToast('Tablero exportado (JSON)');
};
