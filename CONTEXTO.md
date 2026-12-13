# CONTEXTO — Briefing completo del proyecto (para la IA y el equipo)

> **Cómo usarlo:** copia este bloque y pásalo a la IA (o a cualquier compañero
> del equipo) para darle el "ancho y alto" del proyecto **antes** de empezar.
> Todo lo que sigue es lo que el proyecto es hoy — ideas, diseño, estado,
> convenciones y roles.

---

## 1. Qué es

**El Sustitutorio** — un juego de terror escolar 2D (sigilo + supervivencia +
terror escolar) en la institución **IDT** (_Institución de Desarrollo y
Tecnología_ — nombre ficticio).

- **Platino:** PC (Win/Mac/Linux)
- **Motor:** Godot 4.8 (2D, GL Compatibility)
- **Jugadores:** solo (1 jugador + NPCs) · multiplayer (hasta 4 jugadores)
- **Tono:** escolar, silencioso, tenso — examen, plagio, celular/IA
- **Plataforma de ideas/tableros:** `NOTOCAR/` (tablero web de ideas, separado)

---

## 2. Visión general

| Aspecto    | Detalle                                                                                                       |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| Nombre     | IDT / El Sustitutorio                                                                                         |
| Género     | Terror escolar 2D + sigilo + supervivencia                                                                    |
| Vista      | Nivel 1 en **primera persona FNAF** → **vista cenital** (Among Us) → vista **lateral** en ciertas situaciones |
| Jugadores  | Solo (1 + NPCs) · Multiplayer hasta 4                                                                         |
| Plataforma | PC (Win/Mac/Linux)                                                                                            |
| Stack      | Godot 4.8 · Git/GitHub · Krita/GIMP · Audacity · itch.io                                                      |

**Stack tecnológico (100% gratuito):**

- **Motor:** Godot Engine 4.8 (2D, licencia MIT).
- **Multijugador:** `ENetMultiplayerPeer` / Host-Cliente directo (sin servidores dedicados) — Sprint 5+.
- **Arte:** Krita / GIMP / LibreSprite / Inkscape.
- **Audio:** Audacity + bancos con licencia libre.
- **Distribución / pruebas:** itch.io (gratuito).

---

## 3. Flujo de la partida

1. **Menú** (Among Us style) — elegir **solo** o **multiplayer**.
2. **Lobby** — esperar a los compañeros (hasta 4 jugadores).
3. **Nivel 1 — Examen en primera persona (FNAF):** se ve **el móvil** como vista.
   Mecánica de la **manivela del sueño**: si no le das a la pantalla, se oscurece
   de arriba a abajo como los ojos cerrándose; si se apaga totalmente → **fallas**.
4. **Al salir del examen → vista cenital** (Among Us) — exploración del edificio.
5. **El próximo examen** vuelve en primera persona; luego vuelve a cenital.
6. **Bajar la escalera** — la vista se adapta a la nueva situación.

---

## 4. Nivel 1 — diseño detallado (primera persona FNAF)

### Fase A — Examen en primera persona (FNAF)

- **Vista primera persona tipo FNAF** en el examen.
- En vez de ver cámaras, se ve **el móvil**: la pantalla del móvil es la vista. Es lo que te deja ver (y es lo que te delata).
- **Mecánica de la manivela del sueño** (tipo "puppet crank"): el sueño que te da el examen.
  - Si no le das a la pantalla / la manivela no avanza, la **pantalla se oscurece de arriba a abajo**, como los ojos cerrándose.
  - Si se apaga totalmente → te quedas dormido y **fallas**.
- **2 exámenes:** 1 **obligatorio** + 1 **bonus extra**. El bonus paga la bonificación final.
- **NPC Guillermo** justo detrás del jugador (en el examen): dice **frases graciosas** y a veces **gira la respuesta de la pregunta en la que estás** como ayuda.

### Fase B — Vista cenital (Among Us)

- Al salir del examen, la vista cambia a **cenital** (top-down) tipo Among Us.
- El **próximo examen también en primera persona**; luego se vuelve a cenital.
- Al **bajar la escalera**, la vista se adapta a la nueva situación.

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

## 6. Exámenes

- **2 exámenes por partida:** 1 **obligatorio** + 1 **bonus extra**.
- El **bonus** da la **bonificación final** (más dinero).
- Cada examen ocurre en **primera persona** (FNAF).

---

## 7. Economía

- **Al inicio:** un monto alto de dinero para empezar la partida.
- **Por ronda/mano:** +50 de dinero.
- **Si al final no tienes dinero**, la deuda se muestra **en rojo**.
- **Monedas** colocadas por ahí (encuentro por partida — salones, SAE, pasillos).
  - Las monedas se usan en **máquinas expendedoras** → consumibles.
  - Opción (multiplayer): las monedas se envían a una **app de pago tipo "Ape"** (Yape/Plin) y se pueden **dar a compañeros**.
- **Exámenes:** máximo 2 — 1 obligatorio + 1 bonus extra. El bonus da la bonificación final.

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
- Máximo **4 jugadores** — el multiplayer arranca con 4.

---

## 10. Tienda y personalización

- **Tienda** (comprar con dinero): accesorios, ropa, **habilidades pasivas**.
- **Ropa por defecto = descuidada:** el look "normal" es descuidado; vas obligado a usarla.
- **Mascota/fantasma de espectador:** al lado, visible; te indica cuándo alguien te está mirando. Decorable con accesorios en tienda.

Items típicos de tienda: gorras, mochilas, fundas de móvil, colores de interfaz, tonos de llamada, habilidades pasivas, mascota decorada, accesorios.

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

---

## 12. El sistema del celular

> Nombres de aplicaciones ficticias propios ("Instachat", "EstudIA") para evitar conflictos de marca.

- **Asistente de IA:** resolver preguntas difíciles durante el examen, pero al usar la red alerta al personal de sistemas.
- **Mensajería privada (1 a 1):** sin chat grupal; todo contacto usuario a usuario.
- **Sonido vs. vibración:** modo sonido = notificaciones emergentes; modo vibración = ocultas (obliga a abrir el teléfono).
- **Stickers con audio:** un sticker de alto volumen delata el escondite.
- **Mensajes trampa con contexto:** notificaciones falsas verosímiles.
- **Señuelo físico:** dejar el móvil en el escenario y pedir a un compañero que lo llame.
- **Batería:** linterna, IA y envío de mensajes consumen batería; los cables cargadores en puntos del mapa recargan.
- **Recolección y intercambio:** alternar móviles con **botón rápido** y soltarlos en el escenario.
- **Identificación visual:** cada teléfono se distingue por un **color de pantalla/interfaz único** por jugador.

---

## 13. Roles, castigo y espectador

- **Roles secretos por partida** (misiones secundarias ocultas):
  - _El Becado:_ aprobar el examen **sin utilizar la IA** una sola vez.
  - _El Hacktivista:_ robar un pendrive de la sala de sistemas.
  - _(Abierto a expansión de roles)._
- **Sala de castigo:** al ser atrapado, ventanas emergentes aleatorias con _"No haré trampa"_. Si llenan la pantalla, debe escribir _"no trampa"_ 100 veces para salir, a menos que un compañero lo rescate.
- **Modo espectador ("Booo"):** ver sin el filtro oscuro de los escondites; emiten un sonido _"Booo"_ para advertir.
- **Economía, regla de cobro y cosméticos:**
  - Al superar la partida se recibe el pago del trabajo de medio tiempo.
  - **Regla crítica del celular:** para recibir el pago, el jugador debe **tener su propio móvil consigo y con batería >0%**.
  - **Rescate cooperativo:** si uno escapa llevando el móvil de un compañero atrapado, el dueño original recibe su pago y quien rescató obtiene un bono extra.
  - **Tienda de cosméticos:** gorras, mochilas, fundas, colores de interfaz, tonos de llamada.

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

## 18. Roles del equipo — quién hace qué

> ⚠️ **Pendiente:** rellenar los nombres de cada compañero antes de empezar.

| Rol                | Quién (nombre) | Responsabilidad                                                                          |
| ------------------ | -------------- | ---------------------------------------------------------------------------------------- |
| Diseño / Narrativa | \_\_\_\_       | Historia, estructura de niveles, diálogos, personajes (Guillermo, Makyo, Xiomara, Erick) |
| Código / Godot     | \_\_\_\_       | Nivel 1 (FNAF + manivela), vista cenital, escenas, economía, monedas                     |
| Arte               | \_\_\_\_       | Sprites pixel-art (background, player, teacher, goal), UI/menu, icons                    |
| Audio              | \_\_\_\_       | Sonido del examen, ambiente, música, recordatorio de celular                             |
| Diseño UI / Menú   | \_\_\_\_       | Menú Among Us, lobby, tienda, HUD (dinero + deuda)                                       |
| Docs / Marketing   | \_\_\_\_       | README, CONTEXTO, CANVA, redes, screenshots, itch.io                                     |

---

## 20. Pendiente / por definir

- Mecánica exacta de la **manivela del sueño** (cuánto dura, cómo se da).
- Si el **guardia + ID** del primer diseño sigue en el Nivel 1.
- Si las **monedas** aparecen en todos los pisos o solo en salones/SAE.
- **App de pago tipo "Ape"** — Yape/Plin o solo flavor.
- Nombre y rol de cada compañero (§ 18).
- Máximo de jugadores = **4** (confirmado 2026-12).

---
