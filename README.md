<p align="center">
  <img src="ideas/image-1.png" alt="Portada del proyecto IDAT" width="280">
</p>

<h1 align="center">IDT — "El Sustitutorio"</h1>

<p align="center">
  <b>Un juego de terror escolar 2D, ambientado en la institución IDT:</b><br>
  exámenes, plagio, profesores que patrullan y la tentación de usar el celular<br>
  (y la IA) para aprobar. Hecho con <b>Godot</b>.
</p>

> Nombre: **IDT** (*Institución de Desarrollo y Tecnología*) — nombre ficticio.

---

## Qué es este proyecto

**El Sustitutorio** es un juego 2D de terror escolar + sigilo + supervivencia
en la institución IDT. Los jugadores deben:

1. **Aprobar el examen** dentro del aula, evitando cámaras y la mirada del profesor.
2. **Cambiar la nota** en la computadora de sistemas de noche (infiltración).
3. **Escapar** del edificio antes del cierre de emergencia — estilo DBD — activando 7 computadoras con skill check circular.

El tono es de terror escolar: la presión por aprobar, el plagio, el fraude con
el celular/IA, las delaciones entre compañeros y las persecuciones finales.

---

## Visión general

| Aspecto | Detalle |
|---------|---------|
| Nombre | IDT / El Sustitutorio |
| Género | Terror escolar 2D + sigilo cooperativo + traiciones |
| Fase 1 | Examen FNAF 2 (manivela del sueño) |
| Fase 2 | Infiltración nocturna — cambio de nota en computadora |
| Fase 3 | Escape final estilo DBD — 7 computadoras + skill check circular |
| Vista | Nivel 1: **cenital exterior** → **primera persona FNAF** (examen) → **cenital Among Us** · Nivel 2/3: **cenital** |
| Jugadores | Solo (1 + NPCs) · Multijugador (máx. 4) |
| Plataforma | PC (Win/Mac/Linux) · Motor Godot 4.8 (2D) |
| Estilo | Synthwave / pixel-art — referencia CANVA.md |

---

## Cómo se ve la partida (flujo)

1. **Menú** (Among Us) — solo o multiplayer.
2. **Lobby** — esperar los compañeros (máx. 4).
3. **Fase 1 — Nivel 1 (Examen FNAF):** exterior cenital → salón random → examen obligatorio + bonus → pago Nope → decisión.
4. **Decisión:** aprobar limpio → quedarse a ayudar (bono extra) o salir. Si te quedas y te atrapan → 0 + castigation.
5. **Fase 2 — Nivel 2 (Infiltración nocturna):** cambiar la nota en computadora; 3ª captura → pierdes → opción "aplicar para ser guardia".
6. **Fase 3 — Nivel 3 (Escape final estilo DBD):** tocar un láser → cierre de emergencia → 7 computadoras con skill check circular → puerta principal se abre → escape.
7. **Desaprobar, atrapado o dormido → espectador** (ver la vista de los demás).

---

## FASE 1 — Nivel 1 (El examen)

### Manivela del sueño (SOLO NIVEL 1)

- **Estilo FNAF 2:** círculo en el móvil — **mantén click para recargarlo**.
- Si el círculo se acaba → **te duermes** → fallas.
- La pantalla **se oscurece progresivamente en los bordes** (vignette) — cada vez
  que el círculo baja, los bordes se vuelven más oscuros poco a poco.
- En Nivel 2/3 NO aplica.

### El examen

- 2 exámenes: 1 **obligatorio** + 1 **bonus** (bonus paga la bonificación final).
- **10 preguntas · 3 minutos · 4 tokens de IA (Claude)** (+2 con consumible Claude, máx 6).
- **Nota mínima para aprobar: 13/20** (65%). Con menos → desapruebas → espectador o Nivel 2.
- **Problemas muy difíciles tipo admisión** — forzar el riesgo de copiar.
- **Si resuelves 2 muy rápido → el profesor vigila tu fila desde el borde de la pantalla** (aumenta la presión).
- **NPC Guillermo** justo detrás del jugador — frases graciosas + a veces te gira la respuesta.

### EVA (solo Nivel 1)

- **EVA** — app del móvil donde presentas tu idea.
- Nivel 2/3 — si presentas tu idea, la app responde: *"Ya es demasiado tarde para el ingreso de alumnos"*.

### Escenario exterior

- Todos aparecen **fuera del instituto** en **vista cenital**.
- **~30 segundos** de exploración para buscar consumibles secretos (poco — casi nada).
- **Penalización por llegar tarde:** -10% por cada 5 s de retraso, tope -50%.

---

## Decisión tras el examen

- **Si apruebas limpio** (nota ≥ 13/20 en el examen obligatorio):
  - **Salir seguro** (pasar a espectar).
  - **Quedarse a ayudar** al grupo — escapar con el grupo te da **bono extra** (+80).
- **Si te quedas y te atrapan → te ponen 0 y vas a castigo** (escritos "no trampa" 100 veces).
- Si **desapruebas** (nota < 13/20) → espectador. Única vía de recuperar nota: **Nivel 2** → cambio de calificación.

---

## FASE 2 — Nivel 2 (Infiltración nocturna)

**Contexto:** volviste al instituto de noche tras sacar la **mala nota**. Debes
**cambiar la nota** en una computadora.

- **Cada jugador tiene una computadora** (ubicación aleatoria). La ubicación es
  conocida por el jugador y visible como mapa.
- **Acceso con minijuegos.**
- **Entradas creativas** (el edificio está cerrado — saltar muro, ventana rota/techo,
  puerta rota/ventilación, artefacto de auto-salto) — consumibles + capacidades de tienda.
- **Cámaras, láseres y rondas** de profesores/guardias — esconderse.
- **Catch mechanics (estilo DBD):** 1ª captura → confinado; 2ª → confinado;
  **3ª captura → pierdes** → opción **"aplicar para ser guardia"** en el siguiente nivel.
- **EVA expirado** — misma frase.
- **Monedas** — salones aleatorios en piso 2+, valor 6$-25$, 2-3 por partida.

---

## FASE 3 — Nivel 3 (Escape final — estilo DBD)

**Objetivo:** completar **7 computadoras** — cuando se completen las 7, la **puerta principal se abre**.

- **Al salir de sistemas, tocar un láser → se activa el cierre de emergencia.**
- **Skill check circular estilo Dead by Daylight** — barra circular que se llena
  mientras activas la computadora. Al llenarse → computadora lista → 1/7.
- **Láseres activos, enemigos patrullando las salidas** — persecución final.
- **Guardia de la puerta + otros guardias de seguridad** (patrullen, persiguen, buscan).
- **Mano de redención** — si perdiste en Nivel 2, estás a opción de aplicar para
  ser **guardia** en este nivel (plaza: capturar a los jugadores).
- **Catch mechanics + mini-rondas:** 1ª/2ª captura → mini-ronda en ciertos puntos del mapa
  (cualquier piso) — compañeros pueden rescatar. **3ª captura → derrota definitiva → espectador.**
- **Skin del guardia:** skin diferente (player-controlled) + personalizable con cosmetics de tienda.
  Estudiantes pueden saber quién es el guardia.
- **Los guardias no pueden ver a los espectadores fantasmas.**
- **Manivela del sueño NO aplica.**

---

## Reloj del instituto

- **Contador visible** en una esquina de la pantalla.
- **Timbre cada hora** — disimular ruido.
- **Rondas nocturnas** de limpieza/sistemas.
- **Hora límite de la noche** — salidas principales se cierran.
- **Nivel 3:** el cierre de emergencia activa los láseres y cierra las salidas principales.

---

## Esccondites y agitación

- **Visión reducida:** al ocultarse en casilleros/muebles, la pantalla se oscurece dejando
  un **círculo difuminado**.
- **Minijuego de respiración/equilibrio** cuando un enemigo pasa cerca.
- **Agitación:** si llegaste corriendo, entras agitado → cuesta más mantener la calma.

---

## IA inteligente de enemigos

- **Falsa distracción** — simulan pasar de largo y regresan rápido a abrir el escondite.
- **Respuesta a falsas alarmas (láser)** — activar un láser a propósito → revisan los escondites.
- **Oído resonante** — escuchan ruidos de celulares y puertas; cuanta más fuerte sea el sonido, más rápido llegan.

---

## Mecánica del soplón

- Al ser atrapado, **probabilidad** de que te ofrezcan delatar a un compañero.
- **Eliges a quién vender** — el enemigo te suelta y va a cazarlo.
- *"No esperaba que fueras tan soplón"* — estilo Among Us.
- **Si tu amigo cambia de escondite** — el enemigo patrulla muy de cerca esa zona.

---

## IA del instituto — tokens, no conectividad

- **El problema con la IA son los tokens** — recibirás **4 tokens** (más **2** con el consumible Claude, máx 6).
- **Estar conectado a internet NO es un problema** — sin depender de la red se llega tarde de todos modos.
- **Pedir respuestas 1 a 1 a un compañero por chat privado** — alternativa sigilosa a los tokens de IA.
- **Si ya gastaste tus tokens** — el examen sigue siendo difícil; no hay atajo.

---

## Sonido vs. vibración y troleos

- **Modo sonido:** mensajes emergentes abajo a la derecha + sonido cuando recibes.
- **Modo vibración:** sin ventanas emergentes (toca abrir el móvil manual), pero no hace ruido.
- **Stickers con audio** — manda a un amigo stickers que suena su móvil y lo atrapen.

---

## Alertas trampa y distracciones

- **Mensajes falsos con contexto** — "Puertas del estacionamiento abiertas por revisión".
- **Señuelo físico** — dejar el móvil en un escondite y pedir a un compañero que lo llame.
- **Objetos tirables** (borradores) o **agua derramada** — hacer resbalar a enemigos.
- **Eventos aleatorios:** apagones, objetos tirables, líquidos para resbalar, reubicación.

---

## Gestión de móviles y batería

- **Usar IA, linterna o chats** consume batería; **cables cargadores** en puntos del mapa recargan.
- **Recoger móviles de compañeros** — activarlos/apagarlos con botón o soltarlos (otro jugador puede tomar).
- **Cada móvil se identifica** por el **color de pantalla** del dueño + **cosmetics** de su dueño.
- Sin batería → no recibes pago.

---

## Sala de castigo (detención)

- Ventanas emergentes aleatorias *"No haré trampa"*.
- Si llenan la pantalla, debes escribir *"no trampa"* **100 veces** para salir, a menos que un compañero lo rescate.

---

## Modo espectador "Booo" + ghost follower

- **Modo espectador ("Booo"):** ver sin el filtro oscuro de escondites.
- **Sonido "Booo":** emitir para avisar a un amigo cuándo es seguro salir.
- **Si un enemigo está cerca** — el "Booo" lo hace investigar esa zona.
- **Ghost follower:** los fantasmas/mitas de los espectadores **siguen al espectador** — la mascot (fantasma) sigue al jugador que está spectating. Los guardias **no ven** a los fantasmas — sino sería injusto.

---

## Roles secretos por partida

- **El Becado** — aprobar el examen sin utilizar la IA una sola vez.
- **El Hacktivista** — robar un pendrive de la sala de sistemas.
- **(Abierto a expansión de roles)**
- Cumplir tu rol secreto otorga bonificaciones extra al final.

---

## Economía, pago y cosméticos

- **Al escapar:** pago de medio tiempo para comprar **gorras, fundas, tonos, skins**.
- **Regla crítica:** recibir pago requiere **tener tu móvil consigo y con batería >0%**.
- **Rescate cooperativo:** si uno escapa llevando el móvil de un compañero atrapado, el dueño original recibe el pago y quien rescató obtiene un **bono extra**.
- **App Nope** (parodia de Yape/Plín) — depósito TRABAJO con motivo + envío de monedas a compañeros.
- **Monedas moderadas** (2-3/partida, valor 6$-25$, salones aleatorios piso 2+) — compras en expendedoras **y en tienda**. Precios moderados → rejugabilidad.

---

## Roster — 5 personajes + colores + La chica

**4 jugadores (slots 1-4) + 1 NPC Guillermo obligatorio (slot 5) = 5 personajes.**

| Slot | Color | Personaje (solo = bot) | Función |
|------|-------|------------------------|---------|
| **1** | 🟠 naranja | Player 1 (humano en solo) | Slot 1 |
| **2** | 🩷 rosa | Makyo (bot) | Slot 2 |
| **3** | 🟦 azul | Xiomara (bot) | Slot 3 |
| **4** | 🟩 verde | Erick (bot) | Slot 4 |
| **5** | 🟪 morado | **Guillermo** (obligatorio NPC) | Slot 5 |

Cada personaje tiene un **color individual** — identificación por teléfono/mensaje/avatar/HUD.

### La chica (NPC ambiental)

- NPC que aparece por el edificio. Si te encuentras, **te mantiene cautivado con sus preguntas**
  — hasta que termines de conversar con ella no puedes moverte.
- **Si un compañero con **linterna** (estilo Dead by Daylight) le apunta** → ella se queda
  aturdida por la luz.
- **La linterna también puede apuntar directamente a enemigos (guardias)** — ayuda a stunearlos.
- **La linterna tiene solo un par de usos** (2-3 usos, configurable).

---

## Tienda y personalización

- **Tienda** comprada con dinero/monedas: gorras, mochilas, fundas, colores de interfaz,
  tonos de llamada, **habilidades pasivas** y **mascota**.
- **Mascota:** default **Claude** (🟨 amarillo); otras opciones — perro, gato, etc.
- **Ropa por defecto = descuidada** — vas obligado a usarla.
- **Habilidades pasivas:** Salto de muro, Escalada, Acceso forzoso, Tranquilidad,
  Resistencia, Correr más, Engaño, Desactivar.

---

## Cómo empezar

### 1) Probar la base de aprendizaje (`proyecto/`)

1. Descargá **Godot 4.8** desde https://godotengine.org/download
2. Abrí Godot → Import → elegí `proyecto/`
3. Pressioná **F5** o el botón ▶

### 2) Probar el MVP (`tests/proyecto_prueba_G/`)

> Funciona con Godot 4.8.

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
| **9** | **Nivel 2 — cambio de nota** | MVP v1.1 |
| **10** | **Nivel 3 — skill check → 7 computadoras + escape** | MVP v1.2 |

---

## Creditos y notas

- Idea y concepto: grupo de compañeros de la institución IDT.
- Motor: **Godot 4.8**.
- Este repositorio es el punto de partida y está pensado para ir creciendo poco a poco.
- **No** tocar el tablero web (`NOTOCAR/`) ni las decisiones de diseño del juego sin consultar al equipo.
