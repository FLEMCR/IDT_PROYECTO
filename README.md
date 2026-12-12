<p align="center">
  <img src="ideas/image-1.png" alt="Portada del proyecto IDAT" width="280">
</p>

<h1 align="center">IDT — "El Sustitutorio"</h1>

<p align="center">
  <b>Un juego de terror cooperativo / sigilo y supervivencia en 2D, ambientado en la institución IDAT:</b>
  examenes, plagio, profesores que patrullan y la tentacion de usar el celular
  (y la IA) para aprobar. Hecho con <b>Godot</b> (2D).
</p>

---

## ¿Qué es este proyecto?

**El Sustitutorio** es un juego 2D de terror cooperativo + sigilo y supervivencia
en la institución IDAT. Los jugadores deben:

1. **Aprobar el examen** dentro del aula, evitando cámaras y la mirada del profesor.
2. **Infiltrarse de noche** para alterar notas en la sala de sistemas.
3. **Escapar** antes de que el cierre de emergencia de la institución los atraque.

El tono es de terror escolar: la presión por aprobar, el plagio, el fraude con
el celular/IA, las delaciones entre compañeros y las persecuciones finales.

> Nombre: **IDT** (*Institución de Desarrollo y Tecnología*) — nombre ficticio
> elegido para evitar conflictos de derechos de autor o marcas registradas, con
> temática universal comprensible para cualquier jugador. El instituto "IDAT"
> es el escenario dentro del juego.

---

## PAGINA WEB PARA DAR IDEAS (cualquier idea que se te ocurra así no sea tan relacionada)

- https://ideas-idt-proyecto.netlify.app/

---

## Visión general

| Aspecto | Detalle |
|---------|---------|
| Nombre | IDT / El Sustitutorio |
| Género | Terror cooperativo, sigilo y supervivencia 2D |
| Perspectiva | 2D lateral (*side-scroller*) con plataformas, capas de profundidad y iluminación/sombras |
| Modo de juego | Multijugador cooperativo/competitivo (Host / Cliente: un jugador crea la sala e invita a otros) |
| Jugadores | Grupo de compañeros (1 vs. varios) — alta rejugabilidad: eventos, ubicaciones de objetos y roles secretos aleatorios por partida |
| Stack | 100% gratuito (Godot, Git, GitHub, Krita/GIMP, Audacity, itch.io …) |

**Stack tecnológico (100% gratuito):**

- **Motor:** Godot Engine 4.8 (2D, licencia MIT sin regalías).
- **Multijugador:** `ENetMultiplayerPeer` / sistema Host-Cliente directo (sin servidores dedicados).
- **Control de versiones:** Git + GitHub (repositorio privado gratuito).
- **Arte:** Krita / GIMP / LibreSprite / Inkscape + nodos `Control` nativos de Godot.
- **Audio:** Audacity + bancos con licencia libre ([Freesound.org](http://Freesound.org), [Kenney.nl](http://Kenney.nl)).
- **Distribución / pruebas:** [itch.io](http://itch.io) (gratuito).

---

## Estructura y flujo de la partida

### Fase 1 — El Examen
- **Objetivo:** Resolver un examen dentro del aula evitando las cámaras de
  seguridad y la línea de visión del profesor.
- La dificultad es intencional: preguntas accesibles mezcladas con problemas
  muy complejos (nivel examen de admisión), diseñados para que sea casi imposible
  resolver todo a tiempo de forma convencional. Fuerza el riesgo de hacer trampa.
- **Detección por velocidad:** si un jugador resuelve 2 ejercicios demasiado
  rápido, el profesor sospecha y se acerca a vigilar su fila, permaneciendo en
  el borde de la pantalla (apenas visible) durante un tiempo. Si el jugador es
  observador, disimula; si sigue usando el móvil, es atrapado.
- **Decisión post-examen:**
  - *Aprobar limpiamente:* el jugador puede abandonar la institución de forma
    segura (modo espectador) o quedarse para ayudar a sus compañeros.
  - *Quedarse:* permite ayuda/escape cooperativo y da un **bono extra de dinero**.
    Pero si es atrapado, recibe calificación `0` y va a castigo.
  - *Reprobar:* deben regresar a infiltrarse de noche para alterar su calificación.

### Fase 2 — Infiltración Nocturna
- **Objetivo:** Ingresar la institución fuera de horario, navegar pasillos y pisos
  evitando guardias, profesores, cámaras y láseres, y llegar a la sala de sistemas.
- **Manipulación de la computadora:** alterar calificaciones requiere superar un
  minijuego interactivo de cierta complejidad (no un Skill Check trivial). Un
  error activa un **sonido de alarma corto** en la terminal que alerta a los
  enemigos cercanos para que inspeccionen la sala.

### Fase 3 — El Escape Final (cierre de emergencia)
- **Detonante:** al terminar de modificar las notas y abandonar la sala de
  sistemas, los jugadores activan accidentalmente un láser de seguridad,
  provocando el **cierre de emergencia** de la institución.
- **Objetivo (inspirado en *Dead by Daylight*):** para desbloquear la salida
  principal, los jugadores deben activar paneles eléctricos o terminales
  repartidas por el mapa mediante minijuegos de precisión (*Skill Checks*),
  evadiendo persecuciones y patrones de láseres activos.

---

## Mecánicas principales

### Movimiento, ruido y disfraces
- **Sigilo vs. velocidad:** caminar o agachado minimiza ruido; correr genera
  ondas sonoras que alertan a enemigos cercanos y hace que puertas pesadas golpeen.
- **Plataformas:** usar altura, obstáculos y saltos para evadir láseres o ganar
  ventaja en persecuciones.
- **Disfraz (inspirado en *Hitman*):** encontrar una bata de profesor o uniforme
  de conserje permite pasar frente a un enemigo **una sola vez** antes de que
  este sospeche y rompa el engaño.

### Escondites y agitación
- **Visión reducida:** al ocultarse en casilleros, debajo de escritorios o detrás
  de muebles (capa de fondo), la pantalla se oscurece, dejando solo un círculo central difuminado.
- **Control de respiración y agitación:** si un enemigo pasa cerca del escondite,
  activa una mecánica de equilibrio/respiración. Si el jugador entró al escondite
  tras correr, entra **agitado**: más inestabilidad y más difícil mantener la calma.

### Inteligencia artificial de enemigos
- **Falsa distracción:** simulan pasar de largo sin notar al jugador y regresan
  a abrir el escondite para atraparlo.
- **Respuesta a falsas alarmas:** si un jugador toca un láser a propósito en un
  sector para distraer y atraer a un guardia, este acudirá al punto, pero al no
  ver a nadie corriendo **revisará exhaustivamente los escondites cercanos**.
- **Rastreo de red:** el personal de sistemas monitorea la red; el uso excesivo de
  herramientas en red alerta su posición.

### Delación ("El Soplón")
- **Negociación al ser atrapado:** cuando un enemigo captura a un jugador, hay
  una probabilidad de que le ofrezca libertad a cambio de información.
- **Ejecución:** al jugador capturado se muestran los nombres de sus compañeros
  activos. Si delata a uno, el enemigo pronuncia una línea contextual
  (ej. *"No esperaba que fueras tan soplón..."*), lo libera y se dirige a cazar
  al jugador delatado.
- **Búsqueda dinámica:** si el jugador delatado permanece en su sitio, es
  encontrado; si cambia de ubicación, el enemigo patrulla agresivamente y de
  cerca esa nueva zona.

### Reloj de la institución y eventos aleatorios
- **Contador de tiempo:** reloj visible en una esquina de la pantalla (mañana → noche).
- **Timbres y rondas:** timbre cada hora en punto (día de examen); aprovechable
  para disimular ruidos. De noche, el reloj activa rondas (limpieza, revisión
  de servidores) y establece la hora límite de cierre.
- **Eventos aleatorios y objetos:** apagones repentinos (linterna del móvil),
  objetos tirables (borradores para ruido a distancia), líquidos para derramar
  en el suelo y hacer resbalar a los perseguidores, y reubicación aleatoria
  de objetivos/llaves entre partidas.

---

## El sistema del celular

> Nombres de aplicaciones ficticias propios (ej. "Instachat", "EstudIA") para
> evitar conflictos de marca.

- **Asistente de IA:** resolver preguntas difíciles durante el examen, pero al
  usar la red de la institución (siendo los únicos conectados) alerta al
  personal de sistemas. A mayor uso o reenvío de datos, más rápido acuden a
  interceptar al jugador.
- **Mensajería privada (1 a 1):** no existe chat grupal. Toda comunicación,
  solicitud de ayuda o envío de respuestas es usuario a usuario, fomentando la
  coordinación por voz externa (Discord) y decisiones tácticas individuales.
- **Sonido vs. vibración:** modo sonido = notificaciones emergentes (esquina
  inferior derecha) + audio real en el entorno; modo vibración = oculta las
  notificaciones (obliga a abrir el teléfono) pero evita alertas sonoras.
- **Stickers con audio:** enviar un sticker con audio de alto volumen puede
  delatar el escondite o atraer al profesor hacia la ubicación del remitente.
- **Mensajes trampa con contexto:** la app envía notificaciones falsas
  verosímiles (ej. *"Aviso de seguridad: puertas del estacionamiento
  desbloqueadas por revisión de rutina"*) para inducir errores.
- **Señuelo físico:** dejar el teléfono en el suelo o dentro de un escondite
  y pedir a un compañero que lo llame para atraer a un enemigo a ese punto.
- **Batería y carga:** linterna, IA y envío de mensajes consumen batería; los
  cables cargadores enchufados en puntos del mapa se pueden usar para recargar.
- **Recolección y intercambio:** recoger móviles de compañeros (caídos o
  dejados cargando), alternar móviles con **botón rápido** y soltar cualquiera
  en el escenario.
- **Identificación visual:** cada teléfono se distingue por un **color único de
  pantalla/interfaz asignado a cada jugador**, además de los cosméticos equipados.

---

## Castigos, espectador, roles y economía

- **Sala de castigo:** al ser atrapado, ventanas emergentes aleatorias con el
  mensaje *"No haré trampa"*. Debe cerrarlas rápidamente; si llenan toda la
  pantalla, pierde el atajo y debe escribir manualmente *"no trampa"* 100 veces
  para salir, a menos que un compañero se infiltre y lo rescate.
- **Modo espectador ("Booo"):** ver sin el filtro oscuro de los escondites;
  emiten un sonido *"Booo"* para advertir tácticamente a los compañeros
  escondidos; si un enemigo está cerca, escuchará y acudirá a investigar.
- **Roles secretos por partida** (misiones secundarias ocultas):
  - *El Becado:* aprobar el examen **sin utilizar la IA** una sola vez.
  - *El Hacktivista:* robar un pendrive de la sala de sistemas (registros de
    auditoría de red y respaldos de notas — borra rastro de uso de IA y da
    bonificación).
  - *(Abierto a expansión de roles).*
- **Economía, regla de cobro y cosméticos:**
  - Al superar la partida se recibe el pago del trabajo de medio tiempo.
  - **Regla crítica del celular:** para recibir el abono, el jugador debe
    llevar **su propio celular consigo y con batería >0%**. Si escapa sin el
    móvil o sin batería, pierde su pago.
  - **Rescate de pago cooperativo:** si uno escapa llevando el móvil de un
    compañero atrapado o retirado, el dueño original recibe su pago y quien
    rescató obtiene un bono extra.
  - **Tienda de cosméticos:** el dinero se invierte en personalización visual y
    sonora (gorras, mochilas, fundas de móvil, colores de interfaz, tonos de llamada).

---

## Cómo empezar (para nuevos)

No hace falta saber programar para arrancar.

### 1) Probar la base de aprendizaje (`proyecto/`)

Para entender los conceptos básicos de Godot. La base **está anclada a Godot 4.8**:

1. Descargá **Godot 4.8** desde https://godotengine.org/download (.exe/.app/.x86_64).
2. Abrí Godot → pantalla de inicio → **Import** → elegí `proyecto/` (el folder o el `project.godot`).
3. Pressioná **F5** o el botón ▶.

Ahí se ve: un **fondo de color**, un **círculo personaje** y el movimiento con
`W A S D` o las flechas (con límite en los bordes). Los detalles están en
[`proyecto/README.md`](proyecto/README.md).

### 2) Probar el MVP de Godot (`tests/proyecto_prueba_G/`)

Para ver un mini-juego de sigilo completo. Detalle en
[`tests/proyecto_prueba_G/README.md`](tests/proyecto_prueba_G/README.md).

> En el MVP ya hay: jugador que se mueve, un profesor que patrulla, muros, una
> meta y la mecánica de "usar el celular" (más lento + te descubren de lejos).
> El MVP está anclado a **Godot 4.8** (`config/features="4.8"`, renderer
> GL Compatibility) al igual que la base de aprendizaje.

**Controles MVP:** `WASD`/flechas para moverte · `ESPACIO` (mantener) para "usar el celular" · `R` para reiniciar. Meta: llegar al cuadrado **verde** sin que el profesor **rojo** te toque.

---

## Plan de trabajo — Scrum por sprints (1 semana)

Organización del equipo por **sprints semanales** — un mismo ritmo para todos:

- **Sprint = 1 semana** (Lunes → Viernes).
- **Planning (lunes):** priorizar qué entra en el sprint. Objetivo del sprint =
  una sola cosa visible (ej. "el personaje se mueve con WASD").
- **Daily (15–20 min, diarios):** cada uno dice _qué hizo ayer / qué hará hoy /_
  _qué le bloquea_. Respuesta corta.
- **Review (viernes):** mostrar lo que se completó (build/GIF/video) y qué falta.
- **Retro (viernes):** 3 cosas que salieron bien, 3 que hay que mejorar.
- **Done (definición):** la feature funciona en Godot (4.8), se puede ver en la
  pantalla de juego y no rompió nada de lo anterior.

### Sprints por fases

| Sprint | Objetivo | Entregable |
| ------ | -------- | ---------- |
| **1** (semana 1) | Base de aprendizaje (`proyecto/`) + MVP corriente (`tests/proyecto_prueba_G/`) — ya hechos | Ambos proyectos funcionan en Godot 4.8 |
| **2** (semana 2) | Fase 1: escondites con máscara de visión oscura + agitación | MVP v0.2 |
| **3** (semana 3) | Fase 1: arte (sprites) + cámara `Camera2D` + plataformas | MVP v0.3 |
| **4** (semana 4) | Fase 1: sonido + enemigo mejorado (revisión/escondite tras pasada) | MVP v0.4 |
| **5** (semana 5) | Fase 1: multijugador Host/Cliente (`ENetMultiplayerPeer`) | MVP v0.5 |
| **6** (semana 6) | Fase 2: reloj de institución + interfaz celular (batería, sonido/vibración, intercambio) | Fase 2 parcial |
| **7** (semana 7) | Fase 2: minijuego de computadora + alerta + delación ("soplón") | Fase 2 parcial |
| **8** (semana 8) | Fase 3: eventos aleatorios, sala de castigo, espectador, roles secretos | Fase 3 parcial |

*(El backlog se revisa cada planificación del lunes; si el sprint es más que una
semana, lo cortamos en dos.)*

---

## Hoja de ruta (desarrollo iterativo)

1. **Fase 1 — Prototipo base (MVP):** movimiento lateral 2D, esconderse con
   máscara de visión oscura y agitación, 1 enemigo con patrulla y revisión
   básica, y conexión multijugador Host/Cliente funcional.
   — *Estado actual:* `proyecto/` (base de aprendizaje, Godot 4.8) y `tests/proyecto_prueba_G/` (MVP anclado a Godot 4.8) existen.
2. **Fase 2 — Sistemas centrales:** reloj de la institución, interfaz del
   celular (batería, sonido/vibración, chat 1 a 1, intercambio de móviles con
   botón rápido y colores por jugador), minijuego de computadora con alarma,
   mecánica de delación ("soplón").
3. **Fase 3 — Contenido, caos y pulido:** fase de examen con IA/Wi-Fi, sala de
   castigo con pop-ups, modo espectador con *"Booo"*, roles secretos, eventos
   aleatorios, cosméticos y balanceo general.
   *(Nota: un modo de dificultad avanzada con deudas por derrota queda reservado para actualizaciones posteriores.)*

---

## Creditos y notas

- Idea y concepto: grupo de compañeros del instituto IDAT.
- Motor: **Godot 4.8** (2D, para la base de aprendizaje y el MVP).
- Este repositorio es el punto de partida y está pensado para ir creciendo poco a poco.
- **No** tocar el tablero web (`NOTOCAR/`) ni las decisiones de diseño del juego
  sin consultar al equipo.
