# CONTEXTO — Briefing completo del proyecto (para la IA y el equipo)

> **Cómo usarlo:** copiá este documento (o su bloque principal) y pasáselo a la IA
> (o a cualquier compañero del equipo) para darle el "ancho y alto" del proyecto
> **antes** de empezar. Este es el documento maestro — **todo lo que hemos
> decidido hasta ahora** vive aquí, organizado por niveles y por temas.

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
| Género     | Terror escolar 2D + sigilo + supervivencia                                                               |
| Vista      | Nivel 1: **cenital exterior** → **primera persona FNAF** | Nivel 2/3: **cenital** (cambio de nota / skill check)                                                                  |
| Niveles    | 1: examen FNAF 2 (manivela) · 2: cambio de nota en computadora · 3: skill check → 7 computadoras + escape |
| Jugadores  | Solo (1 + NPCs) · Multiplayer hasta 4 jugadores                                                          |
| Plataforma | PC (Win/Mac/Linux)                                                                                       |
| Estado     | MVP sin arrancar (stub `main.tscn`) — decisión del equipo pendiente                                      |

---

## 3. Flujo de la partida (resumen)

1. **Menú** (estilo Among Us) — elegir **solo** o **multiplayer** (máx. 4 jugadores).
2. **Lobby** — esperar a los compañeros antes de empezar.
3. **Nivel 1 — Exterior cenital:** todos fuera del instituto. Exploración de ~30 s
   para buscar consumibles y observar. Luego **salta el salón de examen**
   (aleatorio, pero **la misma para todos**) → **primera persona FNAF** → **manivela
   del sueño** → **2 exámenes** (1 obligatorio + 1 bonus) → **pago (app Nope/TRABAJO)**.
4. **Lobby final del Nivel 1** — todos deben estar fuera y en el lobby para salir.
5. **Nivel 2 — Cambio de nota en computadora** (ver § 5) — cada jugador tiene
   una computadora (ubicación aleatoria); acceder y cambiar la nota con
   minijuegos. 1ª/2ª captura = confinado; 3ª captura = pierdes →
   **opción de aplicar para ser guardia** en Nivel 3.
6. **Nivel 3 — Escape (skill check circular)** (ver § 6) — completar 7 computadoras
   (skill check circular tipo DBD) → la puerta principal se abre → escapar.
   Guardia de la puerta + gente de seguridad patrullan. 1ª/2ª captura = mini-ronda
   en puntos del mapa (compañeros pueden rescatar); 3ª captura = derrota
   definitiva → espectador.
7. **Desaprobar / atrapado / dormido → espectador** (ver la vista de los demás).

---

## 4. Nivel 1 — diseño detallado (examen FNAF)

### 4.1 Escenario exterior (cenital)

- Todos aparecen **fuera del instituto**, en **vista cenital**.
- Se camina hasta el **salón de examen** (aleatorio, pero **la misma para todos**).
- **Exploración de ~30 segundos** para buscar consumibles secretos (poco — casi nada);
  el ítem más común es el **consumible Claude (+4 tokens IA)**.
- **Si llegas tarde** → se reducen los puntos de examen.
  - **Penalización: -10% por cada 5 s de retraso, tope -50%.**

### 4.2 Primera persona (FNAF) — el examen

- Cuando todos están **sentados**, la vista cambia de cenital a **primera persona**
  (estilo FNAF / FNAF 2). En vez de cámaras, **se ve el móvil** — la pantalla del móvil
  es la vista.
- **2 exámenes:** 1 **obligatorio** + 1 **bonus extra** (el bonus paga la
  bonificación final).
- **Cada examen: 10 preguntas · 3 minutos · 4 tokens de IA (Claude)** —
  con consumible Claude: **+4** (máx 8).
- **Manivela del sueño (tipo FNAF 2) — SOLO NIVEL 1.** En Nivel 2/3 NO se aplica.
  - Hay un **círculo en la parte del móvil** — manteniendo el click se recarga el círculo.
  - Si el círculo se acaba → **te duermes** → fallas.
  - La pantalla **se oscurece progresivamente en los bordes** (vignette): cada vez que el
    círculo baja, los bordes se vuelven más oscuros, apagando progresivamente.
  - Si se llega al borde de quedarte dormido → fallas.
- **NPC Guillermo** justo detrás del jugador: dice **frases graciosas** y a veces
  te gira la respuesta de la pregunta actual.
- **Mascota** (item de tienda, default = Claude) — aparece en pantalla durante el examen (decoración/status del móvil).
- **Batería:** 2% por pregunta cuando se usa IA — batería baja → imposible recibir pago.

### 4.3 Después del examen

- El jugador puede **salir del aula y explorar un poco**, pero en Nivel 1 hay **casi nada**.
- Si **desapruebas** o te atrapan haciendo trampa → **desapruebas** y solo te queda
  como **espectador** (ver la vista de los demás).
- El guardia de caja / conserje puede estar activo en Nivel 1 — si lo está, también
  aparece en Nivel 2 (ver § 5.3).

### 4.4 Pago final + retorno al lobby

- **Pago (app Nope / TRABAJO):** la pantalla de pago final aparece en el móvil
  (app **Nope** — parodia de Yape/Plín) con motivo:
  - *"aprobaste el examen"*
  - *"aprobaste el segundo examen (bonus)"*
  - (etc.)
- Tras **aceptar la pantalla Nope** → **todos vuelven al lobby**.
- Para **irse** — todos deben estar fuera y en el lobby.
- En el lobby se puede comprar en la **tienda** — ropa, accesorios, habilidades pasivas.

### 4.5 EVA — app de idea (solo Nivel 1)

- **EVA** es una app del móvil donde presentas tu idea (pitch/plan).
- **Solo funciona en Nivel 1.** En el Nivel 2 (y Nivel 3), si presentas tu idea,
  la app responde: *"Ya es demasiado tarde para el ingreso de alumnos"*.

### 4.6 Valores por defecto del Nivel 1

| Parámetro                          | Valor por defecto | Notas                               |
| ---------------------------------- | ----------------- | ----------------------------------- |
| Tiempo de exploración pre-examen  | **30 s**          | Configurable                        |
| Penalización por llegar tarde      | **-10% por 5 s**   | Tope **-50%** en los puntos del examen |
| Tiempo por examen                 | **3 minutos**     | Configurable                        |
| Preguntas por examen             | **10**            | 4 tokens de IA inicialmente         |
| Tokens de IA (Claude)             | **4**             | Con consumible Claude: +4 (máx 8)   |
| Batería por pregunta de IA        | **2%**            | Configurable                        |
| Consumibles máximo por partida    | **2**             | Claude (+4 tokens) y / o IA sin WiFi (30 s) |
| Máx. jugadores                  | **4**             | Solo = 1 + NPCs                     |
| Dinero inicial                   | **100**           | +50 por ronda/mano                  |
| Monedas en Nivel 1               | **0-1**           | Casi nada (la exploración exterior trae consumibles, no monedas masivas) |
| Monedas en Niveles 2+            | **2-3 por partida** | Salones aleatorios piso 2+ (valor aleatorio 6$-25$) |

---

## 5. Nivel 2 — diseño detallado (cambio de nota en computadora)

### 5.1 Objetivo y premisa

- **Objetivo:** cambiar la **nota del examen** en una computadora (la nota
  del jugador).
- **Cada jugador tiene una ubicación de computadora aleatoria** (los 4 jugadores
  tienen sus propias computadoras, ubicaciones aleatorias).
- El jugador debe **acceder a su computadora con minijuegos** y cambiar la nota.
- **Flujo:** menú → lobby → Nivel 1 → **Nivel 2** → (**Nivel 3**) → lobby final.
- **EVA está expirada** — si presentas tu idea, la app responde:
  *"Ya es demasiado tarde para el ingreso de alumnos"*.
- El **guardia** (si lo dejaste en Nivel 1) también aparece en Nivel 2.

### 5.2 Entrada (creativas)

El edificio está cerrado — **hay que entrar por una ruta alternativa**. Entradas
posibles (dependiendo de lo que el jugador tenga):

- **Saltar un muro** — con la habilidad pasiva **"Salto de muro"** comprada en la
  tienda (+ consumible / cuerda improvisada).
- **Ventana rota / techo** — con la habilidad **"Escalada"** (comprada en tienda)
  o consumible (cuerdas/escalera improvisada).
- **Puerta rota / ventilación** — con la habilidad **"Acceso forzoso"** o el consumible
  **"Clavado"** + linterna para evitar cámaras.
- **Artefacto/robot de auto-salto** — consumible **"Pico de techo"** (lanzador/visera).

### 5.3 Guardia + stun

- **El guardia patrulla** — sigilo (caminar/agachado) para evitar ser visto.
- **Stun del guardia (consumible):** con un consumible **"Incapacitador"**
  (flash / flecha incapacitante) — el guardia queda **incapacitado por 5-10 s**.
- El guardia busca exhaustivamente los escondites (responden a las alarmas).

### 5.4 Personas dentro + rondas

- **Los habitantes del edificio** (profesores/conserjes por la noche) patrullan
  con **rutas aleatorias** — también hay que evitarlos.
- **Cámaras:** visibles como mapa — muestran la ruta de patrulla.

### 5.5 Visión reducida y escondites

- **Visión reducida:** al ocultarse, la pantalla se oscurece dejando solo un
  círculo central difuminado (ej. **"Tranquilidad"** habilidad — se oculta mejor).
- **Respiración / agitación:** si corriste antes, entrar agitado → más inestabilidad.

### 5.6 EVA expirado

- **EVA no funciona en Nivel 2** — si presentas tu idea, la app responde:
  *"Ya es demasiado tarde para el ingreso de alumnos"*. En Nivel 3, el mismo mensaje.

### 5.7 Monedas en salón aleatorios

- Las monedas pueden aparecer en **cualquier piso del edificio (piso 2+)** —
  **nunca en piso 1 (SAE/descanso)**.
- **Salones aleatorios** — cada moneda en un salón diferente, aleatorio.
- Valor aleatorio de cada moneda: **ej. 6$, 13$, 25$**.
- **Cantidad moderada** — ver § 9. **2-3 monedas por partida (configurable).**
- Las monedas se usan en **máquinas expendedoras** → consumibles.

### 5.8 Misiones económicas del SAE (en primer piso del edificio)

- **Obtener:** en el SAE hay una **lista de misiones económicas** (la primera
  habitación del primer piso).
- **Completar:** durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- Ejemplos:
  - **"Recolección de monedas"** — recolectar $25 de monedas en salones aleatorios.
  - **"Compra en expendedora"** — comprar un consumible en una máquina expendedora.
  - **"Dinero total"** — llegar a $150 de dinero total en la partida.
  - **"Escapar sin ser detectado"** — terminar la partida sin estar marcado.
- Cada misión completada **paga un bono** (dinero/monedas adicionales).

### 5.9 Catch mechanics (estilo DBD)

- **1ª captura → confinado** (encerrado en el mapa / mini-modo — compañeros pueden rescatar).
- **2ª captura → confinado.**
- **3ª captura → pierdes** — la partida termina — y **se te da la opción de aplicar
  para ser guardia en el siguiente nivel (Nivel 3)**.
  - Si aceptas → en Nivel 3 serás **guardia** (tu plaza: capturar a los jugadores).
  - Si lo rechazas → espectador en Nivel 3 y final.

### 5.10 Valores por defecto del Nivel 2

| Parámetro                      | Valor por defecto | Notas                               |
| ------------------------------ | ----------------- | ----------------------------------- |
| Monedas por partida            | **2-3**           | Salones aleatorios piso 2+ (valor 6$-25$) |
| Stun por partida               | **2-3 usos**      | Incapacitador (5-10 s)              |
| Valores de misiones del SAE    | **3-4**           | Económicas (dinero/monedas bonus)   |
| Tiempo patrulla (guardia)      | **medio**         | Configuración                       |

---

## 6. Nivel 3 — diseño detallado (7 computadoras + escape)

### 6.1 Objetivo y premisa

- **Objetivo:** completar **7 computadoras** en el mapa — cuando se completen las 7,
  **la puerta principal se abre** y se puede **escapar** del edificio.
- **Skill check circular tipo Dead by Daylight** — cada computadora requiere activarlo
  con skill check (circular). **Una barra circular se llena** cuando se activa la
  computadora — cuando se llena → la computadora está lista → cuenta **1/7**.
- **Estructura similar** al sistema de generadores de DBD, pero con **computadoras**
  en la institución.
- **Manivela del sueño NO aplica** — esto es Nivel 3 (no tiene examen).
- **EVA expirado** — si presentas tu idea: *"Ya es demasiado tarde para el ingreso de alumnos"*.
- **Sin monedas masivas** — las monedas se usan para cosméticos y máquinas expendedoras,
  no hay muchas (ver § 9).

### 6.2 Enemies patrullando

- **Guardia de la puerta** — además de patrullar, **persigue y busca** a los jugadores
  que no completan sus computadoras ni escapan.
- **Otros guardianes de seguridad** patrullan con **rutas aleatorias** por el edificio.
- **Cámaras** — sistema de vigilancia — visibles como mapa — con habilidad
  **"Desactivar"** (tienda) puede anular una.
- **Guardia de redención** (si fuiste capturado y aceptaste para ser guardia en Nivel 2) —
  su plaza es **capturar a los jugadores**.

### 6.3 Catch mechanics + mini-rounds

- **1ª captura → llevar a mini-ronda** — ciertos puntos en el mapa del Nivel 3 (cualquier
  piso) son **mini-rondas** por cualquier guardia del mapa. Los compañeros pueden
  rescatar al jugador.
- **2ª captura → mini-ronda.**
- **3ª captura → pierdes definitivamente** — el jugador sale de la partida como
  **espectador**.
- **Mini-rondas:** mini-actividades en puntos del mapa (cualquier piso) donde un guardia
  recibe la redención → los compañeros del jugador pueden rescatarlo.

### 6.4 Escape

- El nivel termina cuando se alcanza el objetivo final — completar las 7 computadoras
  → abrir la puerta principal → escapar del edificio.
- El jugador recibe el **bonus de dinero** por las misiones económicas del SAE
  completadas.

### 6.5 Redención (guardas)

- **Si perdiste en Nivel 2 (3ª captura)** — te da la opción de **aplicar para ser guardia**
  en el siguiente nivel (Nivel 3).
- Si eres aceptado → **serás guardia en Nivel 3** (tu plaza es **capturar a los jugadores**).
- **Si al final ganan los guardias** → el que era guardia o los que eran guardias
  **ganaran dinero por su pago al ser guardias** por cumplir esa labor.
- El pago como guardia es **menor** que ganar como estudiante — es la **manera de redención**
  para los que pierden en el segundo nivel.

### 6.6 Valores por defecto del Nivel 3

| Parámetro                       | Valor por defecto | Notas                                |
| ------------------------------- | ----------------- | ------------------------------------ |
| Computadoras a completar        | **7**             | Skill check circular (DBD-style)     |
| Monedas por partida             | **2-3**           | Salones aleatorios piso 2+           |
| Stun / usos por partida         | **2-3**           | Incapacitador                        |
| Misiones del SAE pendientes     | **1-3**           | Económicas (bonus de dinero)         |

---

## 7. El edificio y sus pisos

- **2 pisos de estacionamiento + 11 hacia arriba** — 13 pisos totales.
  No todos se usan; son como pasillos para correr por ahí.
- **Planta 1 (primer piso)** — sin salones. Contiene:
  - Área donde se encuentran **misiones** — se llama **SAE** (misiones económicas).
  - Habitación para **preguntas** (donde se resuelven las preguntas del examen).
  - Área con **mesas para descansar** y relajarse.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
  - Los salones están en **pisos 2+** (no en piso 1).
- Los **eventos** ocurren en diversos pisos; se puede acceder a los salones para
  buscar **monedas** (Pisos 2+).
- Las **máquinas expendedoras** se encuentran en salones/pasillos (Pisos 2+).
- **Nivel 2 — computadoras:** cada jugador tiene una **computadora** en una ubicación
  aleatoria (cualquier piso, piso 2+), donde se cambia la nota con minijuegos.
- **Nivel 3 — computadoras + puerta:** hay **7 computadoras** en el mapa (cada una en
  un punto conocido — en cualquier piso) + la **puerta principal** (en planta fina).
  Cuando se completen las 7 computadoras → la puerta se abre.
- **Nivel 3 — mini-rondas:** ciertos puntos del mapa (cualquier piso) son mini-rondas
  para cualquier guardia del mapa.

---

## 8. Exámenes (detalle)

- **2 exámenes por partida:** 1 **obligatorio** + 1 **bonus extra**.
- El **bonus** da la **bonificación final** (más dinero).
- Ambos ocurren en **primera persona** (estilo FNAF 2).
- **Cada examen:** 10 preguntas · 3 minutos · 4 tokens de IA (Claude).
- **Late penalty** aplicado cuando llegas tarde a entrar (ver tabla de valores).
- La manivela del sueño es parte central del examen (Nivel 1).
- **Cuando todos están sentados** → la vista cambia de cenital a **primera persona**.

---

## 9. Economía y pago

- **Al inicio:** **100** de dinero por partida (configurable).
- **Por ronda/mano:** **+50** de dinero.
- **Deuda insuficiente al final:** se muestra **en rojo**.
- **Monedas** — aparecen en **salones aleatorios** en pisos 2+ (**nunca en piso 1**):
  - **Cantidad moderada:** 2-3 monedas por partida (valor aleatorio: 6$, 13$, 25$, etc.).
  - Se usan en **máquinas expendedoras** → consumibles **Y en cosméticos** (tienda).
  - **Por qué moderado:** si las monedas se consiguen muy rápido o muy fáciles, no hay
    tanta rejugabilidad. Los **precios de las cosas son algo moderados** (no bajos ni exagerados)
    para poder **rejugable y conseguir suficientes monedas para los cosméticos**.
  - **Filosofía similar a Dead by Daylight:** poca cantidad, precios moderados.
- **App de pago = Nope (parodia de Yape/Plín):**
  - **Pago final (TRABAJO):** depósito en la app Nope en la pantalla del móvil, con motivo
    ("aprobaste el examen", "aprobaste el segundo examen", etc.).
  - **Envío a compañeros (multiplayer):** envía monedas a compañeros desde la app Nope.
- **Exámenes:** máximo 2 — 1 obligatorio + 1 bonus extra. El bonus paga la bonificación final.

---

## 10. Modo solo — NPCs

**4 jugadores (slots 1-4) + 1 NPC Guillermo obligatorio (slot 5) = 5 personajes.**
Cada personaje tiene un **color individual** — ayuda con la mecánica de
**saber quién es el móvil / el mensaje / el avatar / la posición** (pantalla
del móvil, mensajes y HUD usan el color del personaje):

| Slot | Color | Personaje (solo = bot) | Personalidad |
| ---- |-------|------------------------|--------------|
| **1** | 🟠 naranja | Player 1 (humano en solo) | Slot 1 — inicia la partida |
| **2** | 🩷 rosa | Makyo (bot) | Se nota que no sabe |
| **3** | 🟦 azul | Xiomara (bot) | Alterada / agitada |
| **4** | 🟩 verde | Erick (bot) | Durmiendo |
| **5** | 🟪 morado | **Guillermo** (obligatorio NPC) | En el examen — siempre; frases graciosas + respuesta a veces |

- **Solo mode:** el humano es Player 1 (🟠 naranja); Makyo/Xiomara/Erick ocupan slots 2/3/4.
- **Multiplayer:** los 4 slots humanos se asignan automáticamente en orden (1-4).
- La **mascota** NO es un personaje — es un item de tienda (default = Claude, otras opciones como perro/gato).

> **En Nivel 1 no importa la IA de estos NPCs ni sus notas** — solo le importa la nota del jugador.
>  **Guillermo siempre aparece en el examen.**

---

## 11. Menú y lobby

Estilo **Among Us**:

- Esperar a los compañeros antes de empezar.
- Elegir **solo** (1 + NPCs) o **multiplayer** (invitar gente).
- Máximo **4 jugadores** (confirmado 2026-12).
- En el lobby también se puede entrar a la tienda.

---

## 12. Tienda y personalización

- **Tienda** (comprar con dinero): accesorios, ropa, **habilidades pasivas**.
- **Ropa por defecto = descuidada:** el look "normal" es descuidado; vas obligado a usarla.
- **Mascota (item de tienda):** la mascota de espectador es default **Claude** (🟨 amarillo) —
  un robot/avatar que indica cuándo alguien te está mirando. Otras opciones: perro, gato, etc.
- **Habilidades pasivas (comprables):**
  - **Salto de muro** — permite saltar muros (Nivel 2+).
  - **Escalada** — saltar por ventanas/techos (Nivel 2+).
  - **Acceso forzoso** — abrir puertas/ventanas rotas (Nivel 2).
  - **Tranquilidad** — oculta mejor en el escondite (Nivel 2+).
  - **Resistencia** — aguanta más la manivela (Nivel 1).
  - **Correr más** — velocidad de movimiento (Nivel 2+).
  - **Engaño** — desvia la atención del guardia/personas (Nivel 3).
- Items típicos de tienda: gorras, mochilas, fundas de móvil, colores de interfaz,
  tonos de llamada, habilidades pasivas, mascota decorada, accesorios.

---

## 13. Mecánicas principales

### Movimiento, ruido y disfraces

- **Sigilo vs. velocidad:** caminar o agachado minimiza ruido; correr genera ondas sonoras y alerta a enemigos cercanos.
- **Plataformas:** altura, obstáculos y saltos para evadir láseres u ganar ventaja.
- **Disfraz (Hitman):** bata de profesor o uniforme de conserje permite pasar frente a un enemigo **una sola vez**.
- **Manivela del sueño (Nivel 1):** círculo en el móvil; mantén click para recargar; si se acaba → duermes → fallas. Pantalla oscurece progresivamente en los bordes.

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
  temblor o brillo en la pantalla del móvil — **NO debe ser algo
  visible o agresivo** porque la idea es que tenga **dificultad**.
- Es **solo una pista** para evitar ser atrapado, no una señal segura.

### Stun + Incapacitador

- **Incapacitador:** consumible que incapacita al guardia por 5-10 s — permite escapar
  más fácilmente.

### Skill check circular (Nivel 3) — DBD-style

- **Circular skill check** para activar las computadoras: una barra circular que se
  llena mientras se activa la computadora. Al completarse → computadora lista → **1/7**.
- Cuando se completen las **7 computadoras** → la **puerta principal se abre** → escape.
- Estructura similar al sistema de generadores de Dead by Daylight, pero con
  **computadoras** en la institución.

### Mini-rondas (Nivel 3)

- Al ser atrapado en Nivel 3, el jugador va a un **mini-ronda** en puntos del mapa
  (cualquier piso) — recibiendo la atención de cualquier guardia.
- Los **compañeros pueden rescatar** al jugador.
- **3ª captura → derrota definitiva** — el jugador queda como espectador.

### Redención — guardias (Nivel 3)

- **Si perdiste en Nivel 2** (3ª captura) → te da la opción de **aplicar para ser guardia**
  en Nivel 3 ("¿Aplicar para ser guardia?").
- Si eres aceptado → **serás guardia** (tu plaza: **capturar a los jugadores**).
- **Si al final ganan los guardias** → el que era guardia o los que eran guardias
  **ganarán dinero por su pago al ser guardias** y por cumplir esa labor.
- El pago como guardia es **menor** que ganar como estudiante — es la **manera de
  redención** para los que pierden en el segundo nivel.

---

## 14. El sistema del celular (apps + IA)

> Nombres de aplicaciones ficticias propias para evitar conflictos de marca.

- **Internet es implícito:** no es necesario un indicador — estar conectado es automático.
- **IA = Claude** — las apps usan Claude. La **mascota** (item de tienda) es default Claude — otras opciones: perro, gato, etc.
- **Apps del móvil:**
  - **Claude** (asistente de IA) — resolver preguntas en el examen; consumir batería.
  - **EVA** (solo Nivel 1) — presentar tu idea. Nivel 2/3: *"Ya es demasiado tarde para el ingreso de alumnos"*.
  - **Nope** — app de pago (parodia de Yape/Plín). Depósito final TRABAJO + envío a compañeros.
  - **Mensajería privada (1 a 1):** sin chat grupal.
  - **Sonido vs. vibración:** sonido = notificaciones emergentes; vibración = ocultas.
  - **Stickers con audio:** un sticker de alto volumen delata el escondite.
  - **Mensajes trampa con contexto:** notificaciones falsas verosímiles.
  - **Señuelo físico:** dejar el móvil en el escenario y pedir a un compañero que lo llame.
- **Batería:** linterna, IA y envío de mensajes consumen batería; los cables cargadores recargan.
- **Identificación visual:** cada teléfono se distingue por un **color de pantalla/interfaz único por slot** (naranja/rosa/azul/verde/morado de Guillermo). El **color del mensaje** coincide con el **color del remitente**.
- **Light cue:** pequeño temblor o brillo en la pantalla — **muy ligero**, solo pista.
- **Batería vacía → no recibes pago** (regla crítica).

---

## 15. Misiones y items

### 15.1 Misiones Among Us (tipo sec. oculta)

- Revelar exámenes ocultos.
- Encontrar un objeto en un salón.
- Evitar un NPC sin ser visto.
- Completar antes de que la manivela se apague.

### 15.2 Misiones económicas del SAE (Primer piso)

- **Obtener:** en el SAE (planta 1) — la lista de misiones está en la
  primera habitación del primer piso.
- **Completar:** durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- **Ejemplos:**
  - **Recolección de monedas** — recolectar $25 de monedas en salones (pisos 2+).
  - **Compra en expendedora** — comprar un consumible con monedas.
  - **Dinero total** — llegar a $150 en el total de dinero.
  - **Escapar sin ser detectado** — terminar sin ser marcado.
- Cada misión completada **paga un bono** (dinero/monedas adicionales).

### 15.3 Items

- **Monedas** — encontradas en salones (pisos 2+); usadas en máquinas expendedoras.
- **Consumibles** (aparición en pisos + venta en máquinas): correr más rápido,
  IA sin WiFi por un tiempo, incapacitador, linterna.
- **Accesorios** para decorar la mascota.
- **App de pago = Nope** — envío de monedas a compañeros (multiplayer).

---

## 16. Inspiraciones

- **Among Us** — lobby, misiones, roles secretos, modo solo con NPCs.
- **FNAF / FNAF 2** — vista primera persona, vignette, manivela del sueño (círculo que se recarga con click), supervivencia.
- **Dead by Daylight** — tensión, sigilo, persecución.
- **Puppetmaster / manivela** — la mecánica de la manivela del sueño.
- **Hitman** — disfraz, sigilo, evitar ser descubierto.
- **Terror escolar** — presión por aprobar, exámenes.

---

## 17. Herramientas gratuitas (por nivel)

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

## 18. Estado actual del MVP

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

## 19. Scrum y hoja de ruta

**Sprint = 1 semana.** Planning (lunes) → Daily (15–20 min) → Review + Retro (viernes).
**Done** = funciona en Godot, se ve en pantalla y no rompió nada.

| Sprint   | Objetivo                                                            | Entregable           |
| -------- | ------------------------------------------------------------------- | -------------------- |
| **1**    | Base + MVP corriente — ya hechos                                    | Ambos proyectos en Godot 4.8 |
| **2**    | Nivel 1 FNAF (móvil + manivela)                                     | Prototipo FNAF       |
| **3**    | 2 exámenes (obligatorio + bonus) + Guillermo                        | Prototipo exámenes   |
| **4**    | Vista cenital tras el examen + salón básico                          | MVP v0.2             |
| **5**    | Multijugador Host/Cliente (`ENetMultiplayerPeer`)                   | MVP v0.3             |
| **6**    | Monedas + máquinas expendedoras + SAE                               | MVP v0.4             |
| **7**    | Tienda + app de pago Nope                                            | MVP v0.5             |
| **8**    | Pulido, balance, sonidos, locura                                    | MVP v1.0             |
| **9**    | **Nivel 2 — cambio de nota en computadora**                          | MVP v1.1             |
| **10**   | **Nivel 3 — skill check → 7 computadoras + escape**                 | MVP v1.2             |

### Hoja de ruta

1. **Fase 1 — Nivel 1 (FNAF + 2 exámenes + Guillermo):** menú/lobby → examen FNAF → vista cenital → edificio.
2. **Fase 2 — Sistemas centrales:** multiplayer, móvil/batería, monedas + máquinas expendedoras, SAE, Nope, lobby.
3. **Fase 3 — Contenido y pulido:** Nivel 2 (cambio de nota), Nivel 3 (skill check → 7 computadoras + escape), tienda, espectador, balanceo.

---

## 20. Valores por defecto (configurables)

### Nivel 1

| Parámetro                          | Valor por defecto |
| ---------------------------------- | ----------------- |
| Tiempo de exploración pre-examen   | 30 s              |
| Penalización por llegar tarde      | -10% por 5 s (máx -50%) |
| Tiempo por examen                  | 3 min             |
| Preguntas por examen               | 10                |
| Tokens de IA (Claude)              | 4 (máx 8 con consumible) |
| Batería por pregunta de IA         | 2%                |
| Consumibles máx. por partida       | 2                 |
| Máx. jugadores                    | 4                 |
| Dinero inicial                    | 100               |
| Ganancia por ronda                | +50               |

### Nivel 2 — Infiltración

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Monedas por partida             | 2-3               |
| Valor por moneda                | 6$-25$ (aleatorio)|
| Stun / usos por partida         | 2-3               |
| Misiones del SAE                | 3-4               |
| Tiempo patrulla (guardia)       | medio (random)    |

### Nivel 3 — Administración + escape

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Monedas por partida             | 2-3               |
| Valor por moneda                | 6$-25$ (aleatorio)|
| Stun / usos por partida         | 2-3               |
| Misiones del SAE (pendientes)   | 1-3               |
