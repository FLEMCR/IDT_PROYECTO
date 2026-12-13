# Estructura de js/ — IDEAS IDT

La lógica está dividida en módulos ESM (importados desde `index.html` vía `js/main.js`).
Cada archivo tiene una responsabilidad única. Para encontrar algo:

| Archivo | Qué contiene |
|---|---|
| `configuracion.js` | **Todo lo configurable**: Firebase, localStorage keys, colores de la paleta, márgenes de snap, zoom, rejilla (`GRID_SIZE`, `GRID_SUB`). |
| `estado.js` | Referencias DOM, `vista` (pan & zoom), `notas`/`pools`/`conexiones` (Maps), focus de nota/pool, `cancelarArrastreActivo`, loader. Es el punto de estado compartido de todo el tablero. |
| `almacenamiento.js` | Persistencia: localStorage (respaldo local) + Firestore (nube). Sin lógica de render. |
| `panzoom.js` | Pan & zoom: `vista` (fuente de verdad), grid draw.io-style (4×4 por cuadrado), `aplicarTransformacion`, `pantallaAMundo`, `aplicarZoomEnPunto`, `centralizarEnLienzo`. La rueda NORMAL aplica 1:1 directo (sin lag). |
| `conexiones.js` | Líneas entre notas: `pintarConexiones`, `crearConexion`, `borrarConexion`, `iniciarConexion` (arco temporal). |
| `notas.js` | Notas: crear, editar, borrar (con modal), votar, arrastre (mouse/táctil), `.texto` editable, enlace detectado automáticamente. |
| `pools.js` | Pools: crear, redimensionar (handles), arrastrar, snap arriba/abajo, divisor de título arrastrable (`headerW`), auto-ajuste del título, `moverPoolConNotas`. |
| `gestos.js` | Gestos en lienzo: tap (seleccionar/enfocar), drag del fondo (paneo), pinza (zoom), wheel (pan / Shift/Ctrl = zoom), finalizar puntero. |
| `ui.js` | Barra de herramientas (Nota/Pool/PNG + Zoom +/-/Rejilla/Centrar) y atajos de teclado (flechas, Delete, Ctrl+N, Escape, +/-/=,1,G). |
| `exportacion.js` | Exportar tablero en PNG (canvas ~3x, fondo + rejilla + pools + conexiones + notas con iconos de reacciones). `cajaContenido` (cajas de contenido). Toasts de notificación. |
| `modal.js` | Modal de confirmación (abrir/cerrar + callback). |
| `firebase.js` | Inicialización de Firebase/Firestore y aplicación de datos remotos (fallback a localStorage). |
| `main.js` | Punto de entrada: registra gestos, barra, teclas, centra y arranca Firebase. |

**Cómo editar**:
- Cambiá el texto `Nueva idea...` o la paleta de colores → editar `configuracion.js`.
- Cambiá la grilla o el zoom → editar `configuracion.js` + `panzoom.js`.
- Cambiar comportamiento de paneo/zoom → editar `panzoom.js` + `gestos.js`.
- Cambiá cómo se crean/borran/editan notas o pools → editar `notas.js` o `pools.js`.
- Notas auto-redimensión: `ajustarAlturaNota` en `notas.js` (sigue el texto con tope 480px; min 130px).
- Exportar tablero: `exportacion.js` (PNG canvas de alta resolución). Botón PNG en la barra.

Las reglas de Firebase viven en la consola de Firebase (no están en el repo);
`almacenamiento.js` hace la escritura local siempre como respaldo.
