# CONTEXTO — Briefing completo del proyecto (para la IA y el equipo)

> **Cómo usarlo:** copia este bloque y pásalo a la IA (o a cualquier compañero
> del equipo) para darle el "ancho y alto" del proyecto **antes** de empezar.
> Este es el documento maestro — **todo lo que hemos decidido hasta ahora** vive
> aquí. Cualquier cambio se añade a la parte que corregiste antes de pasar lo
> a main.

---

## 1. Qué es

**El Sustitutorio** — un juego de terror escolar 2D (sigilo + supervivencia +
terror escolar) en la institución **IDT** (_Institución de Desarrollo y
Tecnología_ — nombre ficticio).

- **Plataforma:** PC (Win/Mac/Linux)
- **Motor:** Godot 4.8 (2D, GL Compatibility)
- **Jugadores:** solo (1 jugador + NPCs) · multijugador hasta 4
- **Tono:** escolar, silencioso, tenso — examen, plagio, celular/IA
- **Stack:** Godot 4.8 · Git/GitHub · Krita/GIMP · Audacity · itch.io
- **Tablero de ideas:** `NOTOCAR/` (web, separado del juego)

---

## 2. Visión general

| Aspecto    | Detalle                                                                                                   |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| Nombre     | IDT / El Sustitutorio                                                                                     |
| Género     | Terror escolar 2D + sigilo + supervivencia                                                                |
| Vista      | Nivel 1: **cenital (afuera del instituto)** → **primera persona** (examen) → **cenital Among Us** (lobby) |
| Jugadores  | Solo (1 + NPCs) · Multiplayer hasta 4 jugadores                                                           |
| Plataforma | PC (Win/Mac/Linux)                                                                                        |
| Estado     | MVP sin arrancar (stub `main.tscn`) — decisión del equipo pendiente                                       |

---

## 3. Flujo de la partida (resumen)

1. **Menú** (estilo Among Us) — elegir **solo** o **multiplayer**.
2. **Lobby** — esperar a los compañeros (máx. 4 jugadores).
3. **Nivel 1 — Escenario exterior (cenital):** todos fuera del instituto.
   Hay **~30 segundos** de exploración para buscar monedas y consumibles secretos
   en el pasillo/sala de exámenes.
4. **Al entrar al salón → primera persona** (estando sentados). El aula es
   **aleatoria pero la misma para todos**.
5. **Examen obligatorio + bonus** (1er y 2º).
6. **Después del examen** — explorar un poco + salir.
7. **Pago + phone screen** ("TRABAJO") — ver que te pagan del trabajo/exam.
8. **Volver al lobby** (todos deben estar fuera y en el lobby para salir).
   En el lobby se pueden comprar cosas en la tienda.
9. **Desaprobar / atrapado → espectador** (ver el resto de la partida).

---

## 4. Nivel 1 — diseño detallado

### Escenario exterior (antes del examen)

- Todos aparecen **fuera del instituto**, en **vista cenital**.
- Hay que caminar hasta el **salón de examen**.
- El salón es **aleatorio, pero la misma para todos los jugadores** de la partida.
- **Exploración de monedas/consumibles secretos** — solo ~30 segundos antes de que empiece el examen.
- **Si llegas tarde** → se reducen los puntos de examen (penalización — ver tabla de valores).
- Si nadie llega a tiempo → se reduce en la parte de bonificación.

### Nivel de exámenes

- Primer examen **obligatorio** — el segundo es **bonus extra** (bonus paga la bonificación final).
- Volumen y ritmo: cada examen tiene **10 preguntas**; solo hay **4 tokens** de IA (Claude) para usar.
- **Si tardías** → se te reducen puntos (penalización — ver tabla de valores).
- **NPC Guillermo** justo detrás del jugador: dice **frases graciosas** y a veces te da la respuesta.
- Cuando todos están **sentados**, la vista se pone **primera persona (FNAF)** y se ve **el móvil** en vez de cámaras.
- **Manivela del sueño:** sin darle a la pantalla, se oscurece de arriba a abajo como los ojos cerrándose; si se apaga totalmente → fallas.

### Después del examen

- El **examen pasa** la fase anterior: `peores` items en esta fase — la idea es que sean **pocos items en Nivel 1** (casi nada); los siguientes niveles **deben** tener más.
- El jugador puede **salir del aula** y volver a explorar (pero no hay mucho que encontrar en Nivel 1).
- Si **desapruebas** o te atrapan haciendo trampa → **desapruebas** y solo te queda como **espectador** (ver la vista de los demás).

### Pago final y retorno al lobby

- **Acción final** — el pago se ve en **phone screen** (como apps, ejemplo: "trabajo", "exámenes", etc.) con el motivo (aprobaste el examen, aprobaste el segundo examen, etc.).
- Tras aceptar la pantalla → **todos vuelven al lobby**.
- Para **irse** — todos deben estar **fuera** del instituto y en el lobby.
- En el lobby se puede comprar en la tienda — ropa, accesorios, habilidades pasivas.

---

## 5. El edificio y sus pisos

- **2 pisos de estacionamiento + 11 hacia arriba** — 13 pisos totales. No todos se usan; son como pasillos para correr por ahí.
- Cada piso: **pasillos, acceso a baños, posibles apariciones de consumibles**.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
- **Planta 1 (primer piso)**: sin salones. Contiene:
  - Área donde se encuentran **misiones** — se llama **SAE**.
  - Otro habitación para **preguntas**.
  - Área con **mesas para descansar** y relajarse.
- Los **eventos** ocurren en diversos pisos; se puede acceder a los salones para buscar **monedas**.

---

## 6. Exámenes (detalle)

- **2 exámenes por partida:** 1 **obligatorio** + 1 **bonus extra**.
- El **bonus** da la **bonificación final** (más dinero).
- Ambos ocurren en **primera persona** (FNAF).
- **Cada examen:** 10 preguntas · 4 tokens de IA (Claude).
- **Late penalty** aplicado cuando llegas tarde a entrar (ver tabla de valores).
- **Cuenta de tiempo:** 3 minutos máximo por examen (configurable).

---

## 7. Economía y pago

- **Al inicio:** un monto alto de dinero (por partida) para empezar.
- **Por ronda/mano:** +50 de dinero.
- **Si al final no tienes dinero** → la deuda se muestra **en rojo**.
- **Monedas** colocadas por ahí (encuentro por partida — salones, SAE, pasillos):
  - **Cantidad:** 2 monedas por partida, 5-25 puntos por moneda (aleatorio).
  - Las monedas se usan en **máquinas expendedoras** → consumibles.
  - Opción (multiplayer): las monedas se envían a una **app de pago tipo "Ape"** (Yape/Plin) y se pueden **dar a compañeros**.
- **Pago final (phone screen)**: en el teléfono verás que te pagan del trabajo (fuente: **TRABAJO**) + el motivo del pago (aprobaste examen, aprobaste el segundo examen, etc.). **La pantalla se acepta para poder volver al lobby.**
- **Exámenes:** máximo 2 — 1 obligatorio + 1 bonus extra. El bonus paga la bonificación final.

---

## 8. Modo solo — NPCs

Al jugar **solo** (1 jugador + NPCs), aparecen:

| NPC                     | Personalidad                                                       |
| ----------------------- | ------------------------------------------------------------------ |
| **Guillermo** (siempre) | En el examen dice frases graciosas y a veces te gira la respuesta. |
| **Makyo**               | Se nota que no sabe.                                               |
| **Xiomara**             | Alterada / agitada.                                                |
| **Erick**               | Durmiendo.                                                         |

> **En Nivel 1 no importa la IA de estos NPCs ni sus notas** — solo le importa la nota del jugador.

---

## 9. Menú y lobby

Estilo **Among Us**:

- Esperar a los compañeros antes de empezar.
- Elegir **solo** (1 + NPCs) o **multiplayer** (invitar gente).
- Máximo **4 jugadores** (confirmado 2026-12).
- En el lobby también se puede entrar a la tienda.

---

## 10. Tienda y personalización

- **Tienda** (comprar con dinero): accesorios, ropa, **habilidades pasivas**.
- **Ropa por defecto = descuidada:** el look "normal" es descuidado; vas obligado a usarla.
- **Mascota (Claude):** el mascota/fantasma del espectador es **Claude** —
  un robot/avatar de Claude que indica cuándo alguien te está mirando.
- Items típicos de tienda: gorras, mochilas, fundas de móvil, colores de interfaz, tonos de llamada, habilidades pasivas, mascota decorada, accesorios.

---

## 11. Mecánicas principales

### Movimiento, ruido y disfraces

- **Sigilo vs. velocidad:** caminar o agachado minimiza ruido; correr genera ondas sonoras y alerta a enemigos cercanos.
- **Plataformas:** altura, obstáculos y saltos para evadir láseres u ganar ventaja.
- **Disfraz (Hitman):** bata de profesor o uniforme de conserje permite pasar frente a un enemigo **una sola vez**.

### Escondites y agitación

- **Visión reducida:** al ocultarse, la pantalla se oscurece dejando solo un círculo central difuminado.
- **Respiración y agitación:** si un enemigo pasa cerca, mecánica de equilibrio. Si corriste antes, entras agitado — más inestabilidad.

### Inteligencia artificial de enemigos

- **Falsa distracción:** simulan pasar de largo y regresan a abrir el escondite.
- **Respuesta a falsas alarmas:** si un láser alerta a un guardia, este acudirá pero **revisará exhaustivamente los escondites**.
- **Rastreo de red:** el personal monitorea la red; el uso excesivo de herramientas en red alerta su posición.

### Delación ("El Soplón")

- **Negociación al ser capturado:** al ser atrapado, se te ofrecen libertad a cambio de información.
- **Búsqueda dinámica:** si el jugador delatado permanece en su sitio, es encontrado; si cambia de ubicación, el enemigo patrulla agresivamente.

### Reloj y eventos aleatorios

- **Contador de tiempo** (mañana → noche).
- **Timbres y rondas:** timbre cada hora en punto (día de examen); de noche activa rondas de limpieza/revisión.
- **Eventos aleatorios:** apagones repentinos (linterna del móvil), objetos tirables, líquidos para resbalar, reubicación aleatoria de objetivos.

### Indicación de celular (light cue)

- **Muy ligera** indicación de que el profesor está a punto de mirar: un pequeño
  temblor o brillo en la pantalla del móvil, y algo así — **NO debe ser algo
  visible o agresivo** porque la idea es que tenga **dificultad**.
- Es **solo una pista** para evitar ser atrapado, no una señal segura.

---

## 12. El sistema del celular (y la IA)

> Nombres de aplicaciones ficticias propios ("Instachat", "EstudIA") para evitar conflictos de marca.

- **Internet es implícito:** no es necesario un indicador — estar conectado es automático. Las apps en tu teléfono funcionan siempre.
- **Las apps en tu móvil** (IA, mensajería, juegos): disponibles al entrar.
- **IA = Claude** — siempre que usemos IA en el juego, se base en Claude (o equivalente); la mascot es **Claude**.
- **Tokens de IA** — 4 de 10 preguntas (por partida por defecto). Consumible Claude: +4 tokens.
- **Asistente de IA:** resolver preguntas difíciles durante el examen. El uso consume batería (2% por pregunta por defecto).
- **Mensajería privada (1 a 1):** sin chat grupal; todo contacto usuario a usuario.
- **Sonido vs. vibración:** modo sonido = notificaciones emergentes; modo vibración = ocultas.
- **Stickers con audio:** un sticker de alto volumen delata el escondite.
- **Señuelo físico:** dejar el móvil en el escenario y pedir a un compañero que lo llame.
- **Batería:** linterna, IA y envío de mensajes consumen batería; los cables cargadores recargan.
- **Identificación visual:** cada teléfono se distingue por un **color de pantalla/interfaz único** por jugador.
- **Indicador "saber cuándo te conectan a internet"** — **se corta**. El modo de indicación no debe generar el "truco". No se usa esa idea.

---

## 13. Roles, castigo y espectador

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
- **Desaprobar/atrapado → espectador:** el jugador que desaprueba o es atrapado haciendo trampa queda como **espectador** de la vista de los demás.

---

## 14. Misiones y items

**Misiones secundarias** (tipo Among Us, ocultas por partida):

- Revelar exámenes ocultos.
- Encontrar un objeto en un salón.
- Evitar un NPC sin ser visto.
- Completar antes de que la manivela se apague.

**Items:**

- **Monedas** — encontradas por la partida; usadas en máquinas expendedoras.
- **Consumibles** (aparición en los pisos + venta en máquinas): correr más rápido, IA del móvil sin WiFi por un tiempo, etc.
- **Accesorios** para decorar la mascota.
- **App de pago tipo "Ape"** (Yape/Plin) para enviar monedas a compañeros.

---

## 15. Inspiraciones

- **Among Us** — lobby, misiones, roles secretos, modo solo con NPCs.
- **FNAF** — vista primera persona, pantallas, mecánicas de supervivencia.
- **Dead by Daylight** — tensión, sigilo, persecución.
- **Puppetmaster / manivela** — la mecánica de la manivela del sueño.
- **Hitman** — disfraz, sigilo, evitar ser descubierto.
- **Terror escolar** — presión por aprobar, exámenes.

---

## 16. Herramientas gratuitas (por nivel)

### Nivel 1 (FNAF + cenital)

| Herramienta | Uso | Link |
| ----------- | --- | ---- |
| Godot 4.8 | Motor 2D | godotengine.org |
| Krita | Sprites pixel-art | krita.org |
| Audacity | Efectos de sonido | audacityteam.org |
| itch.io | Instalación / demo | itch.io |
| Git / GitHub | Control de versiones | github.com |
| LibreSprite | Animaciones de sprites | libresprite.org |
| Inkscape | Iconos/logos | inkscape.org |

### Nivel 2+ (más contenido)

| Herramienta | Uso | Link |
| ----------- | --- | ---- |
| Blender (2D/3D) | Si pasamos a 3D | blender.org |
| GIMP | Retoque de imágenes | gimp.org |
| Krita / Pixelorama | Sprites pixel-art avanzados | pixelorama.org |
| Audacity/Reaper | Audio refinado | reaper.fm |
| Discord / Slack (tier gratuito) | Comunicación + coordinación | discord.com |
| Notion / Trello (tier gratuito) | Planificación / tablero | notion.so / trello.com |
| Google Drive | Storage (free) | drive.google.com |
| Netlify | Hosting páginas | netlify.com |
| itch.io / IndieDB | Distribución | itch.io |

---

## 17. Estado actual del MVP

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

**Controles MVP:** `WASD`/flechas · `ESPACIO` (mantener) = usar el móvil · `R` = reiniciar. Meta: llegar al cuadrado **verde** sin que el profesor **rojo** te toque.

---

## 18. Scrum y hoja de ruta

**Sprint = 1 semana.** Planning (lunes) → Daily (15–20 min) → Review + Retro (viernes).
**Done** = funciona en Godot, se ve en pantalla y no rompió nada.

| Sprint   | Objetivo                                                          | Entregable              |
| -------- | ----------------------------------------------------------------- | ----------------------- |
| **1**    | Base + MVP corriente — ya hechos                                  | Ambos proyectos en Godot 4.8 |
| **2**    | Nivel 1 FNAF (móvil + manivela)                                   | Prototipo FNAF          |
| **3**    | 2 exámenes (obligatorio + bonus) + Guillermo                       | Prototipo exámenes      |
| **4**    | Vista cenital tras el examen + salón básico                        | MVP v0.2                |
| **5**    | Multijugador Host/Cliente (`ENetMultiplayerPeer`)                   | MVP v0.3                |
| **6**    | Monedas + máquinas expendedoras + SAE                              | MVP v0.4                |
| **7**    | Tienda + app de pago "Ape"                                        | MVP v0.5                |
| **8**    | Pulido, balance, sonidos, locura                                  | MVP v1.0                |

### Hoja de ruta

1. **Fase 1 — Nivel 1 (FNAF + 2 exámenes + Guillermo):** menú/lobby → examen FNAF → vista cenital → edificio.
2. **Fase 2 — Sistemas centrales:** multiplayer, móvil/batería, monedas + máquinas expendedoras, SAE, lobby.
3. **Fase 3 — Contenido y pulido:** salón de administración, misiones Among Us, tienda, espectador, balanceo.

---

## 19. Roles del equipo — quién hace qué

> ⚠️ **Pendiente:** rellenar los nombres de cada compañero antes de empezar.

| Rol                       | Quién (nombre) | Responsabilidad                                                                          |
| ------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
| Diseño / Narrativa       | ____           | Historia, estructura de niveles, diálogos, personajes (Guillermo, Makyo, Xiomara, Erick) |
| Código / Godot           | ____           | Nivel 1 (FNAF + manivela), vista cenital, escenas, economía, monedas                    |
| Arte                     | ____           | Sprites pixel-art (background, player, teacher, goal), UI/menu, icons                    |
| Audio                    | ____           | Sonido del examen, ambiente, música, recordatorio de celular                             |
| Diseño UI / Menú         | ____           | Menú Among Us, lobby, tienda, HUD (dinero + deuda)                                       |
| Docs / Marketing         | ____           | README, CONTEXTO, CANVA, redes, screenshots, itch.io                                     |

---

## 20. Valores por defecto del Nivel 1 (configurables)

| Parámetro                            | Valor por defecto | Notas                                                    |
| ------------------------------------ | ----------------- | -------------------------------------------------------- |
| Tiempo de exploración pre-examen     | **30 segundos**   | Configurable en el nivel                                  |
| Penalización por llegar tarde        | **-10% por 5 s**   | Tope **-50%** en los puntos del examen                   |
| Tiempo por examen                    | **3 minutos**     | Configurable                                              |
| Preguntas por examen                | **10**            | 4 tokens de IA inicialmente                              |
| Tokens de IA (Claude)                | **4**             | Con consumible Claude: +4 (hasta 8)                      |
| Batería por pregunta de IA           | **2%**            | Configurable                                              |
| Monedas — cantidad por partida       | **2**             | 5-25 puntos por moneda (aleatorio)                       |
| Consumibles máx. por partida          | **2**             | Claude (+4 tokens) y / o IA sin WiFi (30 s)               |
| Máx. jugadores                       | **4**             | Solo = 1 + NPCs                                           |
| Dinero inicial                       | **100**           | +50 por ronda exitosa                                      |

---

## 21. Convenciones de trabajo

- **Branch principal:** `main` (protegida — cambios solo por PR o con OK).
- **Branches de feature** por sprint/tarea: `feature/nivel-1`, `feature/menu`, ...
- **Sprints semanales** — planning lunes, daily 15-20 min, review + retro viernes.
- **PR review por pares** — nada se mergea sin 1 persona mirándote.
- **MVP = read-only** hasta que el equipo decida cambiarlo (no tocar `tests/proyecto_prueba_G/` sin OK).
- **Nada de assets pesados** sin antes optimizarlos (`.gitignore` cubre `.godot/`).
- **No se toca el tablero web** (`NOTOCAR/`) ni las decisiones de diseño sin preguntar al equipo.

---

## 22. Pendiente / por definir

- **Mecánica exacta de la manivela** — cómo se da (¿continuous? ¿por tick?) — **default: la pantalla se oscurece si no se le da a la pantalla**.
- **Guardia + ID** del primer diseño — pendiente de confirmar si sigue en Nivel 1.
- **Monedas en qué pisos** — por defecto: en el salón aleatorio (la misma para todos) + 1 moneda en pasillos.
- **App de pago tipo "Ape"** — por defecto Yape/Plin, solo flavor.
- **Nombres de los roles del equipo** (§ 19).

---

## ¿Cómo usar este documento con la IA?

1. Copia este bloque (o todo este documento) y pásalo a la IA antes de empezar el sprint.
2. La IA ya entiende el proyecto, el estado, las convenciones, roles y la especificación del Nivel 1 → ayuda a avanzar código, escenas, arte, documentos y misiones.
3. Si te preguntan "¿cómo va el proyecto?", la respuesta corta es este bloque.
