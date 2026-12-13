<p align="center">
  <img src="ideas/image-1.png" alt="Portada del proyecto IDT" width="280">
</p>

<h1 align="center">IDT — "El Sustitutorio"</h1>

<p align="center">
  <b>Un juego de terror escolar 2D, ambientado en la institución IDT:</b><br>
  examenes, plagio, profesores que patrullan y la tentacion de usar el celular<br>
  (y la IA) para aprobar. Hecho con <b>Godot</b>.
</p>

> Nombre: **IDT** (*Institución de Desarrollo y Tecnología*) — nombre ficticio.

---

## Índice

- [Qué es este proyecto](#qué-es-este-proyecto)
- [Visión general](#visión-general)
- [Cómo se ve la partida (flujo)](#cómo-se-ve-la-partida-flujo)
- [Nivel 1 — diseño detallado](#nivel-1--diseño-detallado)
- [El edificio y sus pisos](#el-edificio-y-sus-pisos)
- [Exámenes](#exámenes)
- [Economía](#economía)
- [Modo solo — NPCs](#modo-solo--npcs)
- [Menú y lobby](#menú-y-lobby)
- [Tienda y personalización](#tienda-y-personalización)
- [Misiones e items](#misiones-e-items)
- [Inspiraciones](#inspiraciones)
- [Estado actual — MVP](#estado-actual--mvp)
- [Cómo empezar](#cómo-empezar)
- [Plan de trabajo — Scrum](#plan-de-trabajo--scrum)
- [Hoja de ruta](#hoja-de-ruta)
- [Carpetas del repositorio](#carpetas-del-repositorio)

---

## Qué es este proyecto

**El Sustitutorio** es un juego 2D de terror escolar + sigilo + supervivencia en
la institución IDT. Los alumnos quieren aprobar sus exámenes y escapar del instituto
intentando no ser atrapados.

- **Aprobar el examen** evitando profesores, cámaras y la mirada del profesor.
- **Infiltrarse** por el edificio entre pisos, evitando guardias y cámaras.
- **Escapar** antes de que el cierre de emergencia de la institución los atraque.
- **Usar el celular** para plagiar con la IA — pero vas más lento y te descubren
  antes. Es la tensión central del juego.

El tono es de terror escolar: la presión por aprobar, el plagio, el fraude con el
celular/IA, la delación entre compañeros y las persecuciones finales.

---

## Visión general

| Aspecto | Detalle |
|---------|---------|
| Nombre | IDT / El Sustitutorio |
| Género | Terror escolar 2D + sigilo + supervivencia |
| Vista | Nivel 1 en **primera persona FNAF** → **vista cenital** (Among Us) → **vista lateral** en ciertas situaciones |
| Jugadores | Solo (1 + NPCs) · Multiplayer (desde 4 jugadores, máximo 6) |
| Plataforma | PC (Win/Mac/Linux) |
| Motor | Godot 4.8 (2D, GL Compatibility) |
| Estado | MVP sin arrancar vía `main_scene` (ver [Estado actual](#estado-actual--mvp)) |

**Stack tecnológico (100% gratuito):**

- **Motor:** Godot Engine 4.8 (2D, licencia MIT).
- **Multijugador:** `ENetMultiplayerPeer` (Host/Cliente) — planificado para Sprint 5+.
- **Arte:** Krita / GIMP / LibreSprite / Inkscape.
- **Audio:** Audacity + bancos con licencia libre.
- **Distribución / pruebas:** itch.io (gratuito).
- **Control de versiones:** Git + GitHub.

---

## Cómo se ve la partida (flujo)

1. **Menú** (estilo Among Us) — elegir **solo** o **multiplayer** (invitar gente).
2. **Lobby** — esperar a los compañeros (solo). Máximo 6 jugadores.
3. **Nivel 1 — Examen en primera persona (FNAF)** — se ve **el móvil** en lugar de las cámaras. Mecánica de la **manivela del sueño**: si no le das a la pantalla, se oscurece de arriba a abajo como los ojos cerrándose; si se apaga totalmente, **fallas**.
4. **Al salir del examen → vista cenital** (Among Us) — exploración del edificio.
5. **El próximo examen** vuelva en primera persona; luego vuelve a cenital.
6. **Bajar la escalera** — la vista se adapta a la nueva situación (lateral u otra).

---

## Nivel 1 — diseño detallado

### Fase A — Examen en primera persona (FNAF)

- **Vista primera persona tipo FNAF** en el examen.
- En vez de ver cámaras, se ve **el móvil**: la pantalla del móvil es la vista. Es lo que te deja ver (y es lo que te delata).
- **Mecánica de la manivela del sueño** (tipo "puppet crank"): el sueño que te da el examen.
  - Si no le das a la pantalla / la manivela no avanza, la **pantalla se oscurece de arriba a abajo**, como los ojos cerrándose.
  - Si se apaga totalmente → te quedas dormido y **fallas**.
- **2 exámenes:** 1 **obligatorio** + 1 **bonus extra**. El bonus paga la bonificación final.
- **NPC Guillermo** justo detrás del jugador (en el examen): dice **frases graciosas** y a veces **gira la respuesta de la pregunta en la que estás** como ayuda.

### Fase B — Vista cenital (Among Us)

- Al salir del examen, la vista cambia a **cenital** (top-down) tipo Among Us: la imagen principal del juego.
- El **próximo examen también en primera persona**; luego se vuelve a cenital.
- Al **bajar la escalera** (cambio de piso), la vista se adapta a la nueva situación.

### Qué NO va en Nivel 1 (diferido)

- Multijugador/lobby (Sprint 5-6)
- Tienda, accesorios, ropa y habilidades pasivas
- Roles secretos
- Mascota/espectador
- IA profunda de NPCs (solo el roster estático)
- Consumibles escondidos (apariciones en los pisos)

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
- El **bonus** da la **bonificación final** (dinero extra).
- Cada examen ocurre en **primera persona** (FNAF) — el próximo examen vuelve a la lógica de la primera persona.
- El examen **obligatorio** habla con el alumno por contacto — es lo que "te pasa" en primera persona.

---

## Economía

- **Al inicio:** un monto alto de dinero para empezar la partida.
- **Por ronda/mano:** +50 de dinero.
- **Si al final no tienes dinero**, la deuda se muestra **en rojo**.
- **Monedas** colocadas por ahí (por partida).
  - Con las monedas compras en **máquinas expendedoras** → consumibles.
  - Opción (multiplayer): las monedas se envían a una **app de pago tipo "Ape"** (Yape/Plin) y se pueden **dar a compañeros**.
- **Exámenes:** máximo 2 — 1 obligatorio + 1 bonus extra. El bonus da la bonificación final (más dinero).
- **Roles secretos** por partida (p. ej., El Becado, El Hacktivista, y un rol que "observa" a quién está mirando).

---

## Modo solo — NPCs

Al jugar **solo** (1 jugador + NPCs), aparecen:

| NPC | Descripción |
|-----|-------------|
| **Guillermo** (siempre) | En el examen dice frases graciosas y a veces te gira la respuesta. |
| **Makyo** | Se nota que no sabe. |
| **Xiomara** | Alterada / agitada. |
| **Erick** | Durmiendo. |

> **En Nivel 1 no importa la IA de estos NPCs ni sus notas** — solo le importa
> la nota del jugador.

---

## Menú y lobby

Estilo **Among Us**:
- Esperar a los compañeros antes de empezar.
- Escolher **solo** (1 jugador + NPCs) o **multiplayer** (invitar gente).
- Máximo 6 jugadores (diseño por definir; el multiplayer arranca desde 4 jugadores).
- El menú arranca el Nivel 1 por defecto.

---

## Tienda y personalización

- **Tienda** (comprar con dinero): accesorios, ropa, **habilidades pasivas**.
- **Ropa por defecto = descuidada:** el look "normal" es descuidado; vas obligado a usarla aunque no quieras ir así.
- **Espectador con mascota/fantasma:** al lado, visible; te indica cuándo alguien te está mirando. Decorable con accesorios en tienda.

---

## Misiones e items

**Misiones secundarias** (tipo Among Us, por partida):

- Revelar exámenes ocultos.
- Encontrar un objeto en un salón.
- Evitar un NPC sin ser visto.
- Completar antes de que la manivela se apague.

**Items**:
- **Monedas** — encontrar por la partida, luego comprar en máquinas expendedoras.
- **Consumibles** (aparición en los pisos + venta en máquinas): correr más rápido, IA del móvil sin WiFi por un tiempo, etc.
- **Accesorios** para decorar la mascota.

---

## Inspiraciones

- **Among Us** — lobby, misiones, roles secretos, modo solo con NPCs.
- **FNAF** (Five Nights at Freddy's) — vista primera persona, pantallas, mecánica de supervivencia.
- **Dead by Daylight** — tensión, sigilo, persecución.
- **Puppetmaster / manivela** — el mecanismo de la manivela del sueño.
- **Hitman** — el sigilo, el disfraz, evitar ser visto.
- **Espiritua / supervivencia escolar** — terror escolar, examenes.

---

## Estado actual — MVP

> ⚠️ **El MVP no corre todavía.** El `run/main_scene` en
> `tests/proyecto_prueba_G/project.godot` apunta a `scenes/main.tscn` — que es
> **un stub vacío** de 3 líneas.
>
> La **escena real con sprites** está en `scenes/mvp.tscn` (untracked), que
> usa los sprites en `tests/proyecto_prueba_G/sprites/` (background, player,
> teacher, goal + README). `tests/proyecto_prueba_G/scripts/` funciona
> (game/player/teacher) pero **sin economía ni nombre** — eso queda pendiente.
>
> Arreglar el arranque es decisión del equipo. Pendiente: apuntar
> `main_scene` a `mvp.tscn` o reconstruir `main.tscn` con los sprites.

**Controles del MVP (MVP scene):** `WASD`/flechas · `ESPACIO` (mantener) = usar el celular · `R` = reiniciar. Meta: llegar al cuadrado **verde** sin que el profesor **rojo** te toque.

---

## Cómo empezar

### 1) Probar la base de aprendizaje (`proyecto/`)

Para entender los conceptos básicos de Godot. La base **está anclada a Godot 4.8**:

1. Descargá **Godot 4.8** desde https://godotengine.org/download
2. Abrí Godot → pantalla de inicio → **Import** → elegí `proyecto/`
3. Pressioná **F5** o el botón ▶

### 2) Probar el MVP (`tests/proyecto_prueba_G/`)

> Ver [Estado actual — MVP](#estado-actual--mvp). Funciona con Godot 4.8.

**Nota:** todo lo que esté en rojo (stub `main.tscn`) se arregla al decidir qué
main_scene usar.

---

## Plan de trabajo — Scrum

- **Sprint = 1 semana** (Lunes → Viernes).
- **Planning (lunes):** priorizar qué entra en el sprint.
- **Daily (15–20 min, diario):** qué hice ayer / qué haré hoy / qué me bloquea.
- **Review (viernes):** qué se completó (build/GIF/video).
- **Retro (viernes):** 3 cosas que salieron bien, 3 que mejorar.
- **Done:** la feature funciona en Godot, se ve en la pantalla y no rompió nada.

### Sprints por fases

| Sprint | Objetivo | Entregable |
| ------ | -------- | ---------- |
| **1** | Base de aprendizaje (`proyecto/`) + MVP corriente (`tests/proyecto_prueba_G/`) — ya hechos | Ambos proyectos en Godot 4.8 |
| **2** | Base del Nivel 1: vista FNAF + móvil + manivela del sueño | Prototipo FNAF |
| **3** | Exámenes (obligatorio + bonus) + Guillermo en el examen | Prototipo exámenes |
| **4** | Vista cenital tras el examen (Among Us style) + salón básico | MVP v0.2 |
| **5** | Multijugador Host/Cliente (`ENetMultiplayerPeer`) | MVP v0.3 |
| **6** | Monedas + máquinas expendedoras + SAE (misiones) | MVP v0.4 |
| **7** | Tienda/personalización + app de pago tipo "Ape" | MVP v0.5 |
| **8** | Pulido, balance, sonidos, locura | MVP v1.0 |

---

## Hoja de ruta

1. **Fase 1 — Nivel 1 (FNAF + 2 exámenes obligatorio/bonus):**
   - Menú/Lobby → examen FNAF → vista cenital tras el examen → buildings.
2. **Fase 2 — Sistemas centrales:** reloj, móvil/batería, interfaz, app de
   pago tipo "Ape", monedas + expendedoras.
3. **Fase 3 — Contenido y pulido:** salón de administración, misiones Among Us,
   tienda, espectador, balanceo general.

---

## Carpetas del repositorio

```
IDT_PROYECTO/
├── README.md                # Este documento
├── JUEGO_PLAN.md            # Plan de concepto y organización (Nivel 1)
├── CONTEXTO.md              # Briefing técnico para el equipo + la IA
├── CANVA.md                 # Slide deck — organización y roadmap
├── .gitignore               # Ignora .godot/ (cache de Godot)
├── proyecto/                # Base de aprendizaje (Godot 4.8)
├── tests/proyecto_prueba_G/ # MVP — ver Estado actual
├── ideas/                   # arte de inspiración
└── NOTOCAR/                 # tablero web de ideas (separada del juego)
```

---

## Creditos y notas

- Idea y concepto: grupo de compañeros de la institución IDT.
- Motor: **Godot 4.8**.
- **No** tocar el tablero web (`NOTOCAR/`) ni las decisiones de diseño del juego sin consultar al equipo.
