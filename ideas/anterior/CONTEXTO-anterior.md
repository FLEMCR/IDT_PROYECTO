# CONTEXTO — Briefing completo del proyecto (para la IA y el equipo)

> **Cómo usarlo:** copiá este documento (o su bloque principal) y pasáselo a la IA
> (o a cualquier compañero del equipo) para darle el "ancho y alto" del proyecto
> **antes** de empezar. Este es el documento maestro — **todo lo que hemos
> decidido hasta ahora** vive aquí, organizado por fases y por temas.

---

## 1. Qué es

**El Sustitutorio** — un juego de terror escolar 2D (sigilo + supervivencia +
terror escolar) en la institución **IDT** (_Institución de Desarrollo y
Tecnología_ — nombre ficticio).

- **Plataforma:** PC (Win/Mac/Linux)
- **Motor:** Godot 4.8 (2D, GL Compatibility)
- **Jugadores:** solo (1 jugador + NPCs) · multijugador hasta **4 jugadores**
- **Tono:** escolar, silencioso, tenso — examen, plagio, celular/IA
- **Stack:** Godot 4.8 · Git/GitHub · Krita/GIMP · Audacity · itch.io
- **Tablero de ideas:** `NOTOCAR/` (web, separado del juego)

---

## 2. Visión general

| Aspecto    | Detalle                                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------------------- |
| Nombre     | IDT / El Sustitutorio                                                                                    |
| Género     | Terror escolar 2D + sigilo cooperativo + traición (Among Us-style)                                      |
| Mecánica   | Examen → nota → escape (estetyka DBD)                                                                    |
| Vista      | Nivel 1: **cenital exterior** → **primera persona FNAF** → **cenital Among Us**. Nivel 2/3: **cenital** (infiltración). |
| Niveles    | 1 (FNAF + manivela) · 2 (cambio de nota en computadora) · 3 (skill check → 7 computadoras + escape) |
| Jugadores  | Solo (1 + NPCs) · Multiplayer hasta 4 jugadores                                                          |
| Plataforma | PC (Win/Mac/Linux)                                                                                       |
| Estilo     | Synthwave / pixel-art (de CANVA) — no es un Side-Scroller puro: capas de cenital + primera persona |

---

## 3. Motor y estilo visual

- **Motor:** Godot 4.8 (2D, GL Compatibility).
- **Vista:** Nivel 1 — **cenital exterior** (afuera, exploración) → **primera persona FNAF** (examen) → **cenital Among Us** (lobby/salida). Nivel 2/3 — **cenital** (infiltración top-down).
- **Ambientación:** terror escolar, sigilo cooperativo, posibles traiciones (waves de trampa).
- **Multijugador:** Host invita a amigos — lobby estilo Among Us.
- **Eventos y objetos aleatorios:** apagones, monedas en pisos aleatorios, gestos de nervios — eventos spawnean aleatoriamente.
- **Estilo visual:** synthwave / pixel-art (CANVA). Interfaz = móvil estilo arcade.

---

## 4. Flujo de la partida (resumen)

1. **Menú** (Among Us) — elegir **solo** o **multiplayer** (máx. 4 jugadores).
2. **Lobby** — esperar a los compañeros antes de empezar.
3. **FASE 1 — Nivel 1 (Examen FNAF):** exterior cenital → salón random (idéntico para todos) → examen obligatorio + bonus (manivela) → pago → decisión.
4. **Decisión tras el examen:** aprobar limpio → salir seguro (espectador) o quedarse a ayudar — quedarse + escapar con el grupo = **bono extra**. Quedarse y ser atrapado → 0 puntos + castigation.
5. **FASE 2 — Nivel 2 (Infiltración nocturna):** volver al instituto de noche → cambiar la nota en la computadora → evitar cámaras/láseres/rondas → 3ª captura = perder → opción "aplicar para ser guardia" en el siguiente nivel.
6. **FASE 3 — Nivel 3 (Escape final — estilo DBD):** al salir de sistemas tocar un láser → cierre de emergencia → activar 7 computadoras con skill check circular → puerta principal se abre → escapar.
7. **Desaprobar / atrapado / dormido → espectador** (ver la vista de los demás).

---

## 5. FASE 1 — Nivel 1: El examen (FNAF 2)

### 5.1 Exterior (cenital)

- Todos aparecen **fuera del instituto**, en **vista cenital**.
- Hay que caminar hasta el **salón de examen** (aleatorio, pero **la misma para todos**).
- **Exploración de ~30 segundos** — busca consumibles secretos (poco — casi nada).
- **Penalización por llegar tarde:** -10% por cada 5 s de retraso, tope -50%.

### 5.2 El examen (primera persona FNAF)

- **Manivela del sueño (FNAF 2) — SOLO NIVEL 1:**
  - Hay un **círculo en la parte del móvil** — manteniendo el click se recarga.
  - Si el círculo se acaba → **te duermes** → fallas.
  - La pantalla **se oscurece progresivamente en los bordes** (vignette).
- **2 exámenes:** 1 obligatorio + 1 bonus (bonus paga la bonificación final).
- **Cada examen: 10 preguntas · 3 minutos · 4 tokens de IA (Claude)** (con consumible Claude: +2, máx 6).
- **Nota mínima para aprobar: 13/20** (65%). Con menos → desapruebas → espectador o Nivel 2.
- **Problemas muy difíciles tipo admisión** — forzar el riesgo de copiar.
- **Si resuelves 2 muy rápido → el profesor vigila tu fila desde el borde de la pantalla.**
- **NPC Guillermo** justo detrás del jugador: dice **frases graciosas** y a veces **gira la respuesta**.
- **AI = Claude** siempre que usemos IA en el juego — el límite es los tokens, no la conexión.

### 5.3 EVA — app de idea (solo Nivel 1)

- **EVA** — app del móvil donde presentas tu idea.
- **Solo funciona en Nivel 1.** En Nivel 2/3, si presentas tu idea, la app responde:
  *"Ya es demasiado tarde para el ingreso de alumnos"*.

### 5.4 Valores por defecto — Nivel 1

| Parámetro                          | Valor por defecto | Notas                               |
| ---------------------------------- | ----------------- | ----------------------------------- |
| Tiempo de exploración pre-examen  | **30 s**          | Configurable                        |
| Penalización por llegar tarde      | **-10% por 5 s**   | Tope **-50%** en los puntos del examen |
| Tiempo por examen                 | **3 minutos**     | Configurable                        |
| Preguntas por examen             | **10**            | 4 tokens de IA inicialmente         |
| Tokens de IA (Claude)             | **4**             | Con consumible Claude: +2 (máx 6)   |
| Nota mínima para aprobar         | **13/20**          | Bonus examen → bonificación final   |
| Batería por pregunta de IA        | **2%**            | Configurable                        |
| Consumibles máximo por partida    | **2**             | Claude (+2 tokens) y / o Correr más |
| Máx. jugadores                  | **4**             | Solo = 1 + NPCs                     |
| Dinero inicial                   | **100**           | +50 por ronda/mano                  |
| Monedas en Nivel 1               | **0-1**           | Casi nada (la exploración exterior trae consumibles, no monedas masivas) |

---

## 6. Decisión tras el examen (nuevo — tras Fase 1)

- **Si apruebas limpio** (nota ≥ 13/20 en el examen obligatorio):
  - Opción A — **salir seguro** (pasar a espectar).
  - Opción B — **quedarse a ayudar** al grupo. Saldando con el grupo = **bono extra de dinero** (+80).
- **Si te quedas y te atrapan → te ponen 0 y vas a castigo** (la sala de castigo § 18).
- Si **desapruebas** (nota < 13/20) → espectador. Única vía de recuperar nota: **Nivel 2** (cambio de calificación).

---

## 7. FASE 2 — Nivel 2: Infiltración nocturna (cambio de nota)

### 7.1 Objetivo y premisa

- **Objetivo:** cambiar tu **calificación** en una computadora (estar en la
  sala de sistemas).
- **Cada jugador tiene una computadora aleatoria** (ubicación privada).
- Debe **acceder con minijuegos** y cambiar la nota.
- **Contexto:** volviste al instituto de noche tras sacar **mala nota** para
  cambiar la calificación.

### 7.2 Entradas (creativas)

- **Saltar un muro** — habilidad "Salto de muro" (tienda) + consumible.
- **Ventana rota / techo** — habilidad "Escalada" (tienda) o consumible.
- **Puerta rota / ventilación** — habilidad "Acceso forzoso" o consumible + linterna.
- **Artefacto de auto-salto** — consumible "Pico de techo".

### 7.3 Escáner: evitar cámaras, láseres y rondas

- **Cámaras:** visibles como mapa — sigilo (caminar/agachado) para no verlos.
- **Láseres:** línea activa — saltar/evadir o desactivar con habilidad (tienda).
- **Profesores/guardias patrullando:** rutas aleatorias — esconderse.

### 7.4 Catch mechanics (estilo DBD)

- **1ª captura → confinado** (encerrado / mini-modo — compañeros pueden rescatar).
- **2ª captura → confinado.**
- **3ª captura → pierdes** → te da la opción de **aplicar para ser guardia** en Nivel 3.
  - Si aceptas → guardia en Nivel 3 (plaza: capturar a los jugadores).
  - Si lo rechazas → espectador en Nivel 3 y final.

### 7.5 Monedas + misiones SAE (mismo principio que Nivel 1)

- **Salones aleatorios piso 2+** — monedas (6$-25$), 2-3 por partida, no en nivel 1.
- **Misiones económicas del SAE:** se obtienen en planta 1 (primer piso) y se
  completan durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- **EVA expirado** — mismo mensaje que Nivel 1.

### 7.6 Valores por defecto — Nivel 2

| Parámetro                      | Valor por defecto | Notas                               |
| ------------------------------ | ----------------- | ----------------------------------- |
| Computadoras                    | **1**             | Ubicación aleatoria por jugador     |
| Monedas por partida            | **2-3**           | Salones aleatorios piso 2+           |
| Stun / usos por partida        | **2-3**           | Incapacitador (5-10 s)               |
| Misiones económicas del SAE    | **3-4**           | Bonus de dinero/monedas              |
| Tiempo patrulla (guardia)      | **medio**         | Configuración                       |

---

## 8. FASE 3 — Nivel 3: Escape final (estilo DBD)

### 8.1 Objetivo y premisa

- **Objetivo:** completar **7 computadoras** en el mapa — cuando se completen las 7,
  **la puerta principal se abre** y se puede **escapar** del edificio.
- **Al salir de sistemas, tocar un láser → se activa el cierre de emergencia.**
- **Skill check circular tipo Dead by Daylight** — cada computadora requiere activarlo
  con skill check (una barra se llena mientras activas). Al completarse → computadora
  lista → **1/7**.
- **Panel×X:** activar paneles/computadoras con **minijuegos** para abrir la puerta principal.
- **Manivela del sueño NO aplica** (solo Nivel 1).
- **EVA expirado** — mismo mensaje que Nivel 2.

### 8.2 Enemigos — guardia de la puerta + seguridad

- **Guardia de la puerta** — parte del patrón (patrulla, persigue, busca).
- **Otros guardianes de seguridad** — patrullan con rutas aleatorias.
- **Guardia de redención** — si aceptaste para ser guardia en Nivel 2 → eres guardia
  (la plaza es **capturar a los jugadores**).
- **Cámaras** — visibles como mapa; habilidad **"Desactivar"** (tienda) para anular una.

### 8.3 Catch mechanics + mini-rounds

- **1ª captura → mini-ronda** — ciertos puntos del mapa (cualquier piso) — recibiendo
  la atención de cualquier guardia del mapa. Los compañeros pueden rescatar al jugador.
- **2ª captura → mini-ronda.**
- **3ª captura → pierdes definitivamente** — el jugador queda como espectador.

### 8.4 Redención — guardias (post-Nivel 2)

- Si **perdiste en Nivel 2** (3ª captura) → opción **"aplicar para ser guardia?"**
  (contexto: como no aprobaste, decides aplicar).
- Si eres aceptado → guardia en Nivel 3 (plaza: **capturar a los jugadores**).
- **Si al final ganan los guardias** → los guardias ganan dinero por su pago — **menor**
  que ganar como estudiante — es la redención para los que pierden en el segundo nivel.
- **Skin del guardia (player-controlled):** skin diferente + personalizable con
  cosmetics de tienda → los estudiantes puedan saber quién es el guardia.
- **Los guardias NO pueden ver** a los espectadores fantasmas — sino sería injusto.

### 8.5 Valores por defecto — Nivel 3

| Parámetro                       | Valor por defecto | Notas                                |
| ------------------------------- | ----------------- | ------------------------------------ |
| Computadoras a completar        | **7**             | Skill check circular (DBD-style)     |
| Monedas por partida             | **2-3**           | Salones aleatorios piso 2+           |
| Stun / usos por partida         | **2-3**           | Incapacitador                        |
| Misiones del SAE pendientes     | **1-3**           | Económicas (bonus de dinero)         |
| 3ª captura                      | derrota definitiva | → espectador                          |

---

## 9. El edificio y sus pisos

- **2 pisos de estacionamiento + 11 hacia arriba** — 13 pisos totales.
- **Planta 1 (primer piso)** — sin salones. Contiene:
  - **SAE** (área de misiones económicas) — primera habitación del primer piso.
  - Habitación para **preguntas**.
  - Área con **mesas para descansar**.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
  - Salones en **pisos 2+** (no en piso 1).
- **Nivel 2 — computadoras:** cada jugador tiene una computadora en una ubicación
  aleatoria (cualquier piso, piso 2+).
- **Nivel 3 — computadoras + puerta:** 7 computadoras en el mapa + **puerta principal**
  — al completarse las 7 → puerta se abre.
- **Nivel 3 — mini-rondas:** ciertos puntos del mapa (cualquier piso) son mini-rondas.

---

## 10. Reloj del instituto

- **Contador visible** en una esquina de la pantalla.
- **Timbre cada hora** — timbre suena para disimular ruido, etc.
- **Rondas nocturnas** de limpieza/sistemas (con normalidad).
- **Al llegar la hora límite de la noche** — las salidas principales se cierran.
- **Nivel 3 (escape final)** — el cierre de emergencia activa los láseres y cierra las salidas.

---

## 11. Esccondites y agitación

- **Visión reducida:** al ocultarse (esconderse en **casilleros/muebles**), la pantalla
  se oscurece dejando **un círculo difuminado**.
- **Minijuego de respiración / equilibrio:** cuando un enemigo pasa cerca.
- **Agitación:** si **corriste** para llegar al escondite, entras agitado → cuesta más
  mantener la calma.

---

## 12. IA inteligente de enemigos

- **Falsa distracción:** simulan pasar de largo y regresan rápido a abrir el escondite.
- **Respuesta a falsas alarmas (láser):** si activas un láser a propósito para
  distraer, el guardia revisará **los escondites** a fondo.
- **Oído resonante:** escuchan ruidos de celulares y puertas — cuanto más fuerte
  o lejano esté el sonido, más lento llegan. Falsa conexión Wi-Fi no es un factor.

---

## 13. Mecánica del soplón

- **Al ser atrapado**, hay **probabilidad** de que el enemigo te ofrezca delatar
  a un compañero.
- **Eliges a quién vender** — el enemigo te suelta y va a cazarlo.
- *"No esperaba que fueras tan soplón"* — estilo Among Us.
- **Si tu amigo cambia de escondite** — el enemigo patrulla **muy de cerca** esa zona.

---

## 14. IA del instituto — tokens, no conectividad

- **El problema con la IA es solo los tokens** — recibirás **4 tokens** (más **2** con el
  consumible Claude, máx 6), uno por pregunta — como máximo 4 preguntas con IA,
  6 con el consumible.
- **Estar conectado a internet NO es un problema** — la alerta de sistemas NO depende
  de la red. Si tienes Wi-Fi o señal, el examen sigue siendo igual de difícil.
- **Pedir respuestas 1 a 1 a un compañero por chat privado** — alternativa sigilosa
  a gastar tokens (sin depender de red ni de la IA).
- **Si ya gastaste tus tokens** — el examen sigue siendo difícil; no hay atajo.

---

## 15. Sonido vs. vibración y troleos

- **Modo sonido:** muestra mensajes emergentes abajo a la derecha + sonido cuando
  recibes algo.
- **Modo vibración:** sin ventanas emergentes (toca abrir el móvil manual), pero no hace ruido.
- **Stickers con audio:** puedes mandar stickers con audio a un amigo para que suena
  su móvil y lo atrapen.

---

## 16. Alertas trampa y distracciones

- **Mensajes falsos con contexto** — p.ej. *"Puertas del estacionamiento abiertas por revisión"*.
- **Señuelo físico:** dejar el móvil en un escondite y pedir que te llamen para distraer
  al enemigo.
- **Objetos tirables** (borradores) o **agua derramada** para hacer resbalar enemigos.
- **Eventos aleatorios:** apagones repentinos (linterna del móvil), objetos tirables,
  líquidos para resbalar, reubicación aleatoria de objetivos.

---

## 17. Gestión de móviles y batería

- **Usar IA, linterna o chats** consume batería; los **cables cargadores** en puntos
  del mapa recargan.
- **Puedes recoger móviles de compañeros** — puedes alternarlos con un botón o soltarlos.
- **Cada móvil se identifica** por el **color de pantalla** del dueño + **cosmetics** de su dueño.
- **Cable de carga** — puntos del mapa para recargar el móvil.

---

## 18. Sala de castigo (detención)

- **Sala de castigo:** ventanas emergentes aleatorias con *"No haré trampa"*.
- Si llenan la pantalla, debe escribir *"no trampa"* 100 veces para salir, a menos
  que un compañero lo rescate (infiltración).

---

## 19. Modo espectador (Booo) + ghost follower

- **Modo espectador ("Booo"):** ver sin el filtro oscuro de los escondites.
- **Sonido "Booo":** emitir sonido para avisar a un amigo cuándo es seguro salir.
- **Si un enemigo está cerca** — el "Booo" lo hace investigar esa zona.
- **Ghost follower:** los fantasmas/mitas de los espectadores **siguen al espectador**
  por el mapa — la mascot (fantasma) sigue al jugador que está spectating.
  Los guardias **no ven** a los espectadores fantasmas — sino sería injusto.

---

## 20. Roles secretos por partida

- **El Becado:** aprobar el examen **sin utilizar la IA** una sola vez.
- **El Hacktivista:** robar un pendrive de la sala de sistemas.
- **(Abierto a expansión de roles).**
- **Cumplir tu rol secreto otorga bonificaciones extra al final.**

---

## 21. Economía, pago y cosméticos

- **Al salir (escapar):** se paga el **pago de medio tiempo** para comprar gorras,
  fundas, tonos y skins.
- **Regla crítica:** recibir el pago requiere **tener tu propio móvil consigo y con
  batería >0%**.
- **Al rescatar a un compañero:** el compañero que rescató **gana un bono extra**.
- **Rescate cooperativo:** si uno escapa llevando el móvil de un compañero atrapado,
  el dueño original recibe su pago y quien rescató obtiene un bono extra.
- **Monedas moderadas** (2-3 por partida, valor 6$-25$, salones aleatorios piso 2+) —
  compras en máquinas expendedoras **y en tienda** → cosméticos (referencia a Dead by Daylight).
- **App Nope** (parodia de Yape/Plin) — envío de monedas a compañeros + depósito final
  TRABAJO.

---

## 22. Roster — 5 personajes + colores + La chica NPC

**4 jugadores (slots 1-4) + 1 NPC Guillermo obligatorio (slot 5) = 5 personajes.**
Cada personaje tiene un **color individual** que ayuda con la mecánica de saber
quién es el móvil / el mensaje / el avatar / la posición:

| Slot | Color | Personaje (solo = bot) | Función |
|------|-------|------------------------|---------|
| **1** | 🟠 naranja | Player 1 (humano en solo) | Slot 1 — inicia la partida |
| **2** | 🩷 rosa | Makyo (bot) | Slot 2 — bot o multiplayer |
| **3** | 🟦 azul | Xiomara (bot) | Slot 3 — bot o multiplayer |
| **4** | 🟩 verde | Erick (bot) | Slot 4 — bot o multiplayer |
| **5** | 🟪 morado | **Guillermo** (obligatorio NPC) | Slot 5 — siempre presente |

- **Solo mode:** el humano es Player 1 (🟠 naranja); Makyo/Xiomara/Erick ocupan slots 2/3/4.
- **Multiplayer:** los 4 slots humanos se asignan automáticamente en orden (1-4).
- **Mascota** (default Claude 🟨 amarillo) — item de tienda, NO un personaje. Otras opciones: perro, gato, etc.

### La chica (NPC ambiental)

- **La chica** — NPC ambiental que aparece por el edificio. Si te encuentras con ella,
  te mantiene **cautivado con sus preguntas y conversación**.
- **Hasta que termines de conversar con ella no puedes moverte.**
- **Si un compañero con un item tipo linterna estilo Dead by Daylight le apunta** → ella
  se queda aturdida por la luz → no puede escapar y el captador queda libre.
- **La linterna también puede apuntar directamente a enemigos (guardias)** — ayuda a stunearlos.
- **La linterna tiene solo un par de usos** (2-3 usos, configurable).

---

## 23. Manivela / skill check / stun — mecánicas por nivel

- **Nivel 1:** manivela del sueño (círculo click-to-recharge) — solo aquí.
- **Nivel 3:** skill check circular DBD-style — 7 computadoras → puerta principal → escape.
- **Nivel 2 + Nivel 3:** consumible **"Incapacitador"** — flash/flecha — incapacita al
  guardia por 5-10 s.

---

## 24. Misiones, SAE y apps del móvil

### Misiones Among Us (tipo sec. oculta)

- Revelar exámenes ocultos.
- Encontrar un objeto en un salón.
- Evitar un NPC sin ser visto.
- Completar antes de que la manivela se apague (solo Nivel 1).

### Misiones económicas del SAE (primer piso)

- **Obtener:** en el SAE (planta 1, primera habitación) — la lista de misiones está ahí.
- **Completar:** durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- Ejemplos: recolectar $25 en monedas, comprar en expendedora, llegar a $150,
  escapar sin ser detectado. Cada misión completada **paga un bono**.

### Apps del móvil

- **Claude** — asistente de IA; consume batería (4 tokens / partida; consumible: +2, máx 6).
- **EVA** (solo Nivel 1) — presentar tu idea. Nivel 2/3: *"Ya es demasiado tarde para el ingreso de alumnos"*.
- **Nope** — app de pago (parodia de Yape/Plín). Depósito TRABAJO + envío a compañeros.
- **Mensajería privada (1 a 1):** sin chat grupal.
- **Sonido vs. vibración:** sonido = notificaciones emergentes; vibración = ocultas.

---

## 25. Herramientas gratuitas (por nivel)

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

### Nivel 2+ (más contenido — cambio de nota, escape, misiones SAE)

| Herramienta | Uso | Link |
| ----------- | --- | ---- |
| Godot 4.8 | Motor 2D (igual) | godotengine.org |
| GIMP | Retoque de imágenes | gimp.org |
| Pixelorama | Sprites pixel-art avanzados | pixelorama.org |
| Audacity / Reaper | Edición de audio refinada | reaper.fm |
| Discord / Slack (tier gratuito) | Comunicación + coordinación | discord.com |
| Notion / Trello (tier gratuito) | Planificación / tablero | notion.so / trello.com |
| Google Drive | Storage (free) | drive.google.com |
| Netlify | Hosting páginas | netlify.com |
| itch.io / IndieDB | Distribución | itch.io |

---

## 26. Scrum y hoja de ruta

**Sprint = 1 semana.** Planning (lunes) → Daily (15–20 min) → Review + Retro (viernes).
**Done** = funciona en Godot, se ve en pantalla y no rompió nada.

| Sprint   | Objetivo                                                              | Entregable |
| -------- | --------------------------------------------------------------------- | ---------- |
| **1**    | Base + MVP corriente — ya hechos                                       | Ambos proyectos en Godot 4.8 |
| **2**    | Nivel 1 FNAF (móvil + manivela)                                         | Prototipo FNAF |
| **3**    | 2 exámenes (obligatorio + bonus) + Guillermo                          | Prototipo exámenes |
| **4**    | Vista cenital tras el examen + salón básico                           | MVP v0.2   |
| **5**    | Multijugador Host/Cliente (`ENetMultiplayerPeer`)                     | MVP v0.3   |
| **6**    | Monedas + máquinas expendedoras + SAE                                  | MVP v0.4   |
| **7**    | Tienda + app de pago Nope                                              | MVP v0.5   |
| **8**    | Pulido, balance, sonidos, locura                                      | MVP v1.0   |
| **9**    | **Nivel 2 — cambio de nota en computadora**                           | MVP v1.1   |
| **10**   | **Nivel 3 — skill check → 7 computadoras + escape**                   | MVP v1.2   |

### Hoja de ruta

1. **Fase 1 — Nivel 1 (FNAF + 2 exámenes + Guillermo):** menú/lobby → examen FNAF → vista cenital → edificio.
2. **Fase 2 — Sistemas centrales:** multiplayer, móvil/batería, monedas + máquinas expendedoras, SAE, Nope, lobby.
3. **Fase 3 — Contenido y pulido:** Nivel 2 (cambio de nota), Nivel 3 (skill check → 7 computadoras + escape), tienda, espectador, balanceo.

---

## 27. Valores por defecto (configurables)

### Nivel 1 (examen FNAF)

| Parámetro                          | Valor por defecto |
| ---------------------------------- | ----------------- |
| Tiempo de exploración pre-examen   | 30 s              |
| Penalización por llegar tarde      | -10% por 5 s (máx -50%) |
| Tiempo por examen                  | 3 min             |
| Preguntas por examen               | 10                |
| Tokens de IA (Claude)              | 4 (máx 6 con consumible) |
| Nota mínima para aprobar            | 13/20              |
| Batería por pregunta de IA         | 2%                |
| Consumibles máx. por partida       | 2                 |
| Máx. jugadores                    | 4                 |
| Dinero inicial                    | 100               |
| Ganancia por ronda                | +50               |

### Nivel 2 — Cambio de nota en computadora

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Computadoras                    | 1 por jugador     |
| Monedas por partida             | 2-3               |
| Valor por moneda                | 6$-25$ (aleatorio)|
| Stun / usos por partida         | 2-3               |
| Misiones del SAE                | 3-4               |
| 3ª captura                      | derrota → aplicar para guardia |

### Nivel 3 — Skill check circular → escape

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Computadoras a completar        | 7                 |
| Tiempo de fill por computadora  | ~6 s              |
| Monedas por partida             | 2-3               |
| Stun / usos por partida         | 2-3               |
| Misiones del SAE pendientes     | 1-3               |
| Linterna — usos por partida     | 2-3               |

### Global (todos los niveles)

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Máx. jugadores                 | 4                 |
| Mascotá default de la tienda   | Claude (🟨 amarillo) |
| Penas / Castigo               | Escribir "no trampa" 100 veces |
| Bonus extra por quedarse + escapar | +80 |
| Bono missión SAE               | +25               |
