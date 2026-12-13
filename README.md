<p align="center">
  <img src="ideas/image-1.png" alt="Portada del proyecto IDAT" width="280">
</p>

<h1 align="center">IDT — "El Sustitutorio"</h1>

<p align="center">
  <b>Un juego de terror escolar 2D, ambientado en la institución IDT:</b><br>
  examenes, plagio, profesores que patrullan y la tentacion de usar el celular<br>
  (y la IA) para aprobar. Hecho con <b>Godot</b>.
</p>

> Nombre: **IDT** (*Institución de Desarrollo y Tecnología*) — nombre ficticio.

---

## Qué es este proyecto

**El Sustitutorio** es un juego 2D de terror escolar + sigilo + supervivencia
en la institución IDT. Los jugadores deben:

1. **Aprobar el examen** dentro del aula, evitando cámaras y la mirada del profesor.
2. **Infiltrarse de noche** para alterar notas en la sala de sistemas.
3. **Escapar** antes de que el cierre de emergencia de la institución los atraque.

El tono es de terror escolar: la presión por aprobar, el plagio, el fraude con
el celular/IA, las delaciones entre compañeros y las persecuciones finales.

---

## Visión general

| Aspecto | Detalle |
|---------|---------|
| Nombre | IDT / El Sustitutorio |
| Género | Terror escolar 2D + sigilo + supervivencia |
| Niveles | 1: examen FNAF 2 (exterior cenital → primera persona) · 2: infiltración del edificio · 3: administración + escape |
| Vista | Nivel 1: **cenital exterior** → **primera persona FNAF** (examen) → **cenital Among Us** · Nivel 2/3: **cenital** (infiltración) |
| Jugadores | Solo (1 + NPCs) · Multijugador (hasta 4 jugadores) |
| Plataforma | PC (Win/Mac/Linux) |
| Motor | Godot 4.8 (2D, GL Compatibility) |
| Estado | MVP sin arrancar vía `main_scene` (ver [Estado actual](#estado-actual--mvp)) |

**Stack tecnológico (100% gratuito):**

- **Motor:** Godot Engine 4.8 (2D, licencia MIT sin regalías).
- **Multijugador:** `ENetMultiplayerPeer` / sistema Host-Cliente directo (sin servidores dedicados) — planificado para Sprint 5+.
- **Arte:** Krita / GIMP / LibreSprite / Inkscape + nodos `Control` de Godot.
- **Audio:** Audacity + bancos con licencia libre.
- **Distribución / pruebas:** itch.io (gratuito).
- **Control de versiones:** Git + GitHub.

---

## Cómo se ve la partida (flujo)

1. **Menú** (estilo Among Us) — elegir **solo** o **multiplayer**.
2. **Lobby** — esperar a los compañeros (máx. 4).
3. **Nivel 1 — Escenario exterior (cenital):** todos fuera del instituto. Hay
   **~30 segundos** de exploración para buscar consumibles.
4. **Al entrar al salón → primera persona** (sentados); el salón es aleatorio pero
   **la misma para todos**.
5. **Examen obligatorio + bonus** (1er y 2º) — manivela FNAF 2 en el móvil.
6. **Después del examen** — explorar un poco + salir.
7. **Pago final (phone screen en la app Nope)** — el motivo ("aprobaste el examen", etc.).
8. **Volver al lobby** (todos deben estar fuera y en el lobby para salir).
9. **Nivel 2 — Infiltración del edificio** (por la noche):
   entrar (salto de muro / ventana / puente / ventilación), esconder del guardia,
   evitar gente dentro, monedas en salones aleatorios, EVA expirado,
   misiones económicas del SAE (obtener en planta 1, completar en el trayecto).
10. **Nivel 3 — Administración + escape** — alcanzar la sala de administración,
    completar misiones del SAE pendientes, escapar antes del cierre.
11. **Desaprobar, atrapado o dormido → espectador** (ver la vista de los demás).

---

## Nivel 1 — diseño detallado (primera persona FNAF)

### Escenario exterior (antes del examen)

- Todos aparecen **fuera del instituto**, en **vista cenital**.
- Hay que caminar hasta el salón de examen.
- El salón es **aleatorio, pero la misma para todos** en la partida.
- **Exploración de consumibles secretos** — ~30 segundos antes del examen (poco — casi nada).
- **Si llegas tarde** → se reducen los puntos de examen (-10% por cada 5 s tarde, máx -50%).

### Fase A — Examen en primera persona (FNAF)

- **Vista primera persona** en el examen.
- En vez de cámaras, se ve **el móvil** (la pantalla del móvil es la vista).
- **Manivela del sueño (estilo FNAF 2):** hay un **círculo en el móvil** —
  **mantén el click para recargarlo**. Si el círculo se acaba → **te duermes** → **fallas**.
  La pantalla **se oscurece progresivamente en los bordes** (vignette) — cada vez que el
  círculo baja, los bordes se vuelven más oscuros poco a poco.
- **2 exámenes:** 1 **obligatorio** + 1 **bonus extra**. El bonus paga la bonificación final.
- **NPC Guillermo** justo detrás del jugador: dice **frases graciosas** y a veces
  gira la respuesta de la pregunta actual.
- **Cuando están sentados**, la vista se pone **primera persona (FNAF)** y se ve
  el móvil; se pueden ver las direcciones/movimientos de todos.
- **Cada examen:** 10 preguntas · 4 tokens de IA (Claude).
- **Tokens de IA** = 4 de 10 (por partida). Los consumibles Claude **aumentan** los tokens.
- **AI = Claude** siempre que usemos IA en el juego — la **mascota** (item de tienda, default Claude) es la mascot del móvil.
- Internet es implícito — no hay indicador "conectado a internet" — las apps en
  el móvil funcionan siempre.
- **EVA** (solo Nivel 1) — la app del móvil donde presentas tu idea. En Nivel 2/3,
  si la presentas, la app responde: *"Ya es demasiado tarde para el ingreso de alumnos"*.

### Fase B — Vista cenital (Among Us)

- Al salir del examen, la vista cambia a **cenital** (top-down) tipo Among Us.
- El próximo examen vuelve a **primera persona**; luego vuelve a cenital.
- Al **bajar la escalera** (cambio de piso), la vista se adapta.

---

## Nivel 2 — infiltración del edificio

**Objetivo:** infiltrarte en el edificio por la **noche** (fuera del horario de clases),
cumplir las **misiones económicas del SAE** (obtenidas en planta 1) y escapar antes
del cierre.

### Entradas (creativas)
- **Saltar un muro** — habilidad pasiva **"Salto de muro"** (tienda) + consumible
  (cuerda improvisada).
- **Ventana rota / techo** — habilidad **"Escalada"** (tienda) o consumible
  (cuerdas/escalera improvisada).
- **Puerta rota / ventilación** — habilidad **"Acceso forzoso"** o consumible
  **"Clavado"** + linterna para evitar cámaras.
- **Artefacto/robot de auto-salto** — consumible **"Pico de techo"** (lanzador/visera).

### Guardia + stun
- El guardia patrulla (si lo dejamos en Nivel 1, también aparece aquí).
- **Consumibles:** **"Incapacitador"** (flash / flecha) — incapacita al guardia
  por **5-10 s** → escapar más fácilmente.

### Personas dentro + rondas
- Los habitantes (profesores/conserjes) patrullan con **rutas aleatorias**.
- **Cámaras:** visibles como mapa, muestran la ruta de patrulla. Con habilidad
  **"Desactivar"** (tienda) se puede desactivar una cámara.

### EVA expirado
- **EVA solo funciona en Nivel 1.** En Nivel 2 y 3, si presentas tu idea, la app
  responde: *"Ya es demasiado tarde para el ingreso de alumnos"*.

### Monedas en salones aleatorios
- **Salones aleatorios en pisos 2+** (nunca piso 1 — SAE).
- Valor aleatorio por moneda: **ej. 6$, 13$, 25$**.
- **Cantidad:** 2-3 monedas por partida (configurable).
- Consumibles → máquinas expendedoras.

### Misiones económicas del SAE
- **Obtener** en planta 1 (primer piso, SAE) — primera habitación del primer piso.
- **Completar** durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- Ejemplos: recolectar $25 en monedas, comprar en expendedora, llegar a $150,
  escapar sin ser detectado.
- Cada misión completada **paga un bono**.

### Manivela / carga del móvil
- La manivela del sueño es Nivel 1; en Nivel 2 no hay examen.
- El móvil **agota batería** — cables cargadores en puntos del mapa recargan.
- **Linterna** del móvil (consume batería).

### Valores por defecto Nivel 2

| Parámetro | Valor por defecto |
| --------- | --------------- |
| Monedas por partida | 2-3 (6$-25$, aleatorio) |
| Stun / usos por partida | 2-3 |
| Misiones económicas del SAE | 3-4 |

---

## Nivel 3 — administración + escape

**Objetivo:** alcanzar el **salón de administración** (cámaras, control) y **escapar**
del edificio antes del cierre.

- **EVA expirado** — el mensaje es el mismo que en Nivel 2.
- **Personas dentro:** profesores y conserjes con rutas aleatorias (siguen patrullando).
- **Guardia:** si aparece, igual.
- **Cámaras:** sistema de vigilancia — ver la ruta de patrulla; habilidad
  **"Desactivar"** (tienda) para anular una.
- **Misiones del SAE:** si quedaron pendientes en Nivel 2, se completan aquí.
- **Escape:** nivel termina al alcanzar el objetivo final (la salida). El jugador
  recibe el **bonus de dinero** por las misiones del SAE completadas.

### Valores por defecto Nivel 3

| Parámetro | Valor por defecto |
| --------- | --------------- |
| Monedas por partida | 2-3 (6$-25$, aleatorio) |
| Stun / usos por partida | 2-3 |
| Misiones del SAE pendientes | 1-3 |

---

## El edificio y sus pisos

- **2 pisos de estacionamiento + 11 hacia arriba** — 13 pisos totales. No todos se usan; son como pasillos para correr por ahí.
- Cada piso: **pasillos, acceso a baños, posibles apariciones de consumibles**.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
- **Planta 1 (primer piso)**: sin salones. Contiene:
  - Área donde se encuentran **misiones** — se llama **SAE**.
  - Otro habitación para **preguntas**.
  - Área con **mesas para descansar** y relajarse.
- Los **eventos** ocurren en diversos pisos; se puede acceder a los salones para buscar **monedas**.

---

## Exámenes

- **2 exámenes por partida:** 1 **obligatorio** + 1 **bonus extra**.
- El **bonus** da la **bonificación final** (más dinero).
- Cada examen ocurre en **primera persona** (FNAF).
- Al pasar el obligatorio → se conserva la vista/estado para pasar al segundo.

---

## Economía y pago

- **Al inicio:** un monto alto (por defecto **100**) en los inicios de la partida.
- **Por ronda/mano:** **+50** de dinero.
- **Si al final no tienes dinero**, la deuda se muestra **en rojo**.
- **Monedas** en salones aleatorios (pisos 2+, nunca en piso 1) — cantidad **2-3**
  por partida; valor aleatorio por moneda (**ej. 6$, 13$, 25$**).
  - Las monedas se usan en **máquinas expendedoras** → consumibles.
  - Multiplayer: enviar monedas a compañeros desde la app **Nope**.
- **Pago final (phone screen en la app Nope)**: recibís el depósito **TRABAJO**
  (parodia de Yape/Plín) con el motivo ("aprobaste el examen", "aprobaste el segundo examen", etc.).
- **Exámenes:** máximo 2 — 1 obligatorio + 1 bonus extra. El bonus da la bonificación final.

---

## Modo solo — NPCs / 5 personajes + colores

**4 jugadores (slots 1-4) + 1 NPC Guillermo obligatorio (slot 5) = 5 personajes.**

Cada personaje tiene un **color individual** que ayuda con la mecánica de
**saber quién es el móvil / el mensaje / el avatar / la posición** (la pantalla del
móvil, los mensajes y el HUD usan el color del personaje):

| Slot | Color | Personaje (solo = bot) | Función |
|------|-------|------------------------|---------|
| **1** | 🟠 naranja | Player 1 (humano en solo) | Slot 1 — inicia la partida |
| **2** | 🩷 rosa | Makyo (+ bot) | Slot 2 — bot o multiplayer |
| **3** | 🟦 azul | Xiomara (+ bot) | Slot 3 — bot o multiplayer |
| **4** | 🟩 verde | Erick (+ bot) | Slot 4 — bot o multiplayer |
| **5** | 🟪 morado | **Guillermo** (obligatorio NPC) | Slot 5 — siempre presente |

- **Solo mode:** el humano es Player 1 (🟠 naranja); Makyo/Xiomara/Erick ocupan slots 2/3/4.
- **Multiplayer:** los 4 slots humanos se asignan automáticamente en orden (1-4).
- La **mascota** NO es un personaje — es un item de tienda (ver § Tienda).

> **En Nivel 1 no importa la IA de estos NPCs ni sus notas** — solo le importa la nota del jugador.

---

## Menú y lobby

Estilo **Among Us**:
- Esperar a los compañeros antes de empezar.
- Elegir **solo** (1 + NPCs) o **multiplayer** (invitar gente).
- Máximo 4 jugadores — el multiplayer arranca con 4. Modo solo = 1 jugador + NPCs.

---

## Tienda y personalización

- **Tienda** (comprar con dinero): accesorios, ropa, **habilidades pasivas** y **mascota**.
- **Mascota:** item de tienda — **default = Claude** (🟨 amarillo); puede ser otra cosa (perro, gato, etc.). Se compra con dinero/monedas.
- **Ropa por defecto = descuidada:** el look "normal" es descuidado; vas obligado a usarla.
- **Mascota/fantasma de espectador (item de tienda):** visible al lado; te indica cuándo alguien te está mirando. **Default = Claude** (🟨 amarillo); otras opciones: perro, gato, etc. — decorable con accesorios.

---

## Mecánicas principales

### Movimiento, ruido y disfraces
- **Sigilo vs. velocidad:** caminar o agachado minimiza ruido; correr genera ondas sonoras y alerta a enemigos cercanos.
- **Plataformas:** usar altura, obstáculos y saltos para evadir láseres u ganar ventaja.
- **Disfraz (inspirado en *Hitman*):** una bata de profesor o uniforme de conserje permite pasar frente a un enemigo **una sola vez** antes de que sospeche.
- **Manivela del sueño (Nivel 1):** círculo en el móvil; mantén click para recargar; si se acaba → duermes → falla. La pantalla oscurece progresivamente en los bordes (vignette).
- **Stun/Incapacitador (Nivel 2+):** consumible que incapacita al guardia por 5-10 s.
- **Cable de carga:** los puntos de carga del mapa recargan el móvil (Nivel 2+).

### Escondites y agitación
- **Visión reducida:** al ocultarse, la pantalla se oscurece dejando solo un círculo central difuminado.
- **Respiración y agitación:** si un enemigo pasa cerca, una mecánica de equilibrio. Si corriste antes, entras agitado — más inestabilidad.

### Inteligencia artificial de enemigos
- **Falsa distracción:** simulan pasar de largo y regresan a abrir el escondite.
- **Respuesta a falsas alarmas:** si un láser alerta a un guardia, este acudirá pero **revisará exhaustivamente los escondites**.
- **Rastreo de red:** el personal monitorea la red; el uso excesivo de herramientas en red alerta su posición.

### Delación ("El Soplón")
- **Negociación al ser capturado:** al ser atrapado, se te ofrecen libertad a cambio de información.
- **Búsqueda dinámica:** si el jugador delatado permanece en su sitio, es encontrado; si cambia de ubicación, el enemigo patrulla agresivamente.

### Reloj y eventos aleatorios
- **Contador de tiempo** (mañana → noche).
- **Timbres y rondas:** timbre cada hora en punto (día de examen); de noche el reloj activa rondas de limpieza/revisión y establece la hora límite.
- **Eventos aleatorios:** apagones repentinos (linterna del móvil), objetos tirables, líquidos para resbalar, reubicación aleatoria de objetivos.

---

## El sistema del celular (y la IA)

> Nombres de aplicaciones ficticias propios ("Instachat", "EstudIA") para evitar conflictos de marca.

- **Internet es implícito** — no necesitamos un indicador; las apps en el móvil funcionan siempre.
- **IA = Claude** — siempre que usemos IA en el juego, se basa en Claude (o equivalente).
- **Apps del móvil:**
  - **Claude** (asistente de IA) — para resolver preguntas en el examen; consume batería.
  - **EVA** (solo Nivel 1) — presentas tu idea. Nivel 2/3: *"Ya es demasiado tarde para el ingreso de alumnos"*.
  - **Nope** — app de pago (parodia de Yape/Plín). Depósito final TRABAJO + envío a compañeros.
  - **Mensajería privada (1 a 1).**
- **Tokens de IA** — 4 de 10 preguntas (por defecto). Con un consumible Claude → +4 tokens (máx 8).
- **Asistente de IA:** resolver preguntas difíciles durante el examen. El uso consume batería (2% por pregunta).
- **Mensajería privada (1 a 1):** sin chat grupal; todo contacto usuario a usuario.
- **Sonido vs. vibración:** modo sonido = notificaciones emergentes; modo vibración = ocultas (obliga a abrir el teléfono).
- **Stickers con audio:** un sticker de alto volumen delata el escondite.
- **Mensajes trampa con contexto:** notificaciones falsas verosímiles.
- **Señuelo físico:** dejar el móvil en el escenario y pedir a un compañero que lo llame.
- **Batería:** linterna, IA y envío de mensajes consumen batería; los cables cargadores en puntos del mapa recargan.
- **Identificación visual:** cada teléfono se distingue por un **color de pantalla/interfaz único por slot** (naranja/rosa/azul/verde/morado de Guillermo). El **color del mensaje** coincide con el **color del remitente**. El **color del avatar/HUD** también sigue el color del personaje.

---

## Roles secretos, castigo y espectador

> (Estos son los roles secretos del **juego**, no los roles del equipo de proyecto.)

- **Roles secretos por partida** (misiones secundarias ocultas):
  - *El Becado:* aprobar el examen **sin utilizar la IA** una sola vez.
  - *El Hacktivista:* robar un pendrive de la sala de sistemas.
  - *(Abierto a expansión de roles).*
- **Sala de castigo:** al ser atrapado, ventanas emergentes aleatorias con *"No haré trampa"*. Si llenan la pantalla, debe escribir *"no trampa"* 100 veces para salir, a menos que un compañero lo rescate.
- **Modo espectador ("Booo"):** ver sin el filtro oscuro de los escondites; emiten un sonido *"Booo"* para advertir.
- **Economía, regla de cobro y cosméticos:**
  - Al superar la partida se recibe el pago del trabajo de medio tiempo.
  - **Regla crítica del celular:** para recibir el pago, el jugador debe **tener su propio móvil consigo y con batería >0%**.
  - **Rescate cooperativo:** si uno escapa llevando el móvil de un compañero atrapado, el dueño original recibe su pago y quien rescató obtiene un bono extra.
  - **Tienda de cosméticos:** gorras, mochilas, fundas, colores de interfaz, tonos de llamada.

---

## Misiones y items

**Misiones secundarias** (tipo Among Us, ocultas por partida):

- Revelar exámenes ocultos.
- Encontrar un objeto en un salón.
- Evitar un NPC sin ser visto.
- Completar antes de que la manivela se apague.

### Misiones económicas del SAE (primer piso)

- **Obtener** en SAE (planta 1, primera habitación) — la lista está ahí.
- **Completar** durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- Ejemplos: recolectar $25 en monedas, comprar un consumible en expendedora,
  llegar a $150 de dinero, escapar sin ser detectado. Cada misión paga un bono.

**Items:**

- **Monedas** — encontradas en salones (pisos 2+); usadas en máquinas expendedoras.
- **Consumibles** (aparición en pisos + venta en máquinas): correr más rápido,
  IA sin WiFi por un tiempo, incapacitador, linterna.
- **Accesorios** para decorar la mascota.
- **App de pago = Nope** — envío de monedas a compañeros (multiplayer).

---

## Inspiraciones

- **Among Us** — lobby, misiones, roles secretos, modo solo con NPCs.
- **FNAF** — vista primera persona, pantallas, mecánicas de supervivencia.
- **Dead by Daylight** — tensión, sigilo, persecución.
- **Puppetmaster / manivela** — la mecánica de la manivela del sueño.
- **Hitman** — disfraz, sigilo, evitar ser descubierto.
- **Historia de Terror Escolar** — presión por aprobar, exámenes.

---

## Estado actual — MVP

> ⚠️ **El MVP no arranca todavía.** El `run/main_scene` en
> `tests/proyecto_prueba_G/project.godot` apunta a `scenes/main.tscn` — que es
> **un stub vacío** de 3 líneas.
>
> La **escena real con sprites** está en `scenes/mvp.tscn` (tracked en git).
> `tests/proyecto_prueba_G/sprites/` tiene los 4 assets pixel-art (background,
> player, teacher, goal) — tracked en git. Los scripts
> (`game.gd`/`player.gd`/`teacher.gd`) funcionan pero **sin economía ni
> nombre** — pendiente.
>
> **Decisión del equipo:** apuntar `main_scene` a `mvp.tscn` o reconstruir
> `main.tscn` con los sprites. Requiere OK del equipo antes de tocar.

**Controles MVP:** `WASD`/flechas · `ESPACIO` (mantener) = usar el móvil · `R` = reiniciar.

---

## Cómo empezar

### 1) Probar la base de aprendizaje (`proyecto/`)

1. Descargá **Godot 4.8** desde https://godotengine.org/download
2. Abrí Godot → Import → elegí `proyecto/`
3. Pressioná **F5** o el botón ▶

Ahí se ve: un **fondo de color**, un **círculo personaje** y el movimiento con `W A S D` o las flechas.

### 2) Probar el MVP (`tests/proyecto_prueba_G/`)

> Ver [Estado actual — MVP](#estado-actual--mvp). Funciona con Godot 4.8.

---

## Sprints y hoja de ruta

**Sprint = 1 semana.** Planning (lunes) → Daily (15–20 min) → Review + Retro (viernes).
**Done** = funciona en Godot, se ve en pantalla y no rompió nada.

| Sprint | Objetivo | Entregable |
| ------ | -------- | ---------- |
| **1** | Base + MVP corriente — ya hechos | Ambos proyectos en Godot 4.8 |
| **2** | Nivel 1 FNAF (móvil + manivela) | Prototipo FNAF |
| **3** | 2 exámenes (obligatorio + bonus) + Guillermo | Prototipo exámenes |
| **4** | Vista cenital tras el examen + salón básico | MVP v0.2 |
| **5** | Multijugador Host/Cliente (`ENetMultiplayerPeer`) | MVP v0.3 |
| **6** | Monedas + máquinas expendedoras + SAE | MVP v0.4 |
| **7** | Tienda + app de pago Nope | MVP v0.5 |
| **8** | Pulido, balance, sonidos, locura | MVP v1.0 |
| **9** | **Nivel 2 — infiltración del edificio** | MVP v1.1 |
| **10** | **Nivel 3 — administración + escape** | MVP v1.2 |

### Hoja de ruta

1. **Fase 1 — Nivel 1 (FNAF + 2 exámenes + Guillermo):** menú/lobby → examen FNAF → vista cenital → edificio.
2. **Fase 2 — Sistemas centrales:** multiplayer, móvil/batería, monedas + máquinas expendedoras, SAE, Nope, lobby.
3. **Fase 3 — Contenido y pulido:** Nivel 2 (infiltración), Nivel 3 (administración + escape), tienda, espectador, balanceo.

---

## Creditos y notas

- Idea y concepto: grupo de compañeros de la institución IDT.
- Motor: **Godot 4.8**.
- Este repositorio es el punto de partida y está pensado para ir creciendo poco a poco.
- **No** tocar el tablero web (`NOTOCAR/`) ni las decisiones de diseño del juego sin consultar al equipo.
