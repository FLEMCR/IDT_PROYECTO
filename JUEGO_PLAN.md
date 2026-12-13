# El Sustitutorio — Plan del proyecto

> Documento de **concepto, organización y herramientas** para desarrollar
> **El Sustitutorio**.
> Lee también el [`README.md`](README.md) (visión general, fases, Scrum).
> El avance concreto por sprints vive en el README; este documento es la
> "visión de conjunto".

---

## 1. Ficha rápida

| Campo | Detalle |
|---|---|
| Nombre | **El Sustitutorio** (IDT — Institución de Desarrollo y Tecnología) |
| Género | Sigilo + supervivencia + terror escolar 2D |
| Motor | Godot 4.8 (2D, GL Compatibility) |
| Plataforma | PC (Win/Mac/Linux) |
| Jugadores | 1-6 (solo / cooperativo) |
| Estado (2026-12) | MVP sin correr vía `main_scene` (ver [`#4 Estado actual`](#4-estado-actual-mvp)) |

---

## 2. Concepto (qué es)

Un juego de terror escolar 2D inspirado en *Dead by Daylight*, *Among Us* y
*Hitman*. Los jugadores son **alumnos de la institución IDAT** que deben
aprobar, infiltrarse y escapar evitando guardias, profesores, cámaras y
láseres. El celular y la IA son la tentación final (y la causa de la mayoría
de los problemas).

**Tono:** escolar, silencioso, tenso — el miedo de un examen de admisión más
la trampa de usar el móvil.

## 3. Qué se quiere lograr

- **Nivel 1 (jugable):** un examen en **primera persona tipo FNAF** (móvil
  como vista de cámaras, mecánica de manivela del sueño, 2 exámenes: uno
  obligatorio y uno bonus) seguido de **vista cenital tipo Among Us** al
  salir del examen. Luego: misiones secundarias, lobby, tienda y roles.
- **Demo completo** al final de los sprints 3-4: entrada al instituto, guardia,
  escape y reglas de dinero funcionando.
- Un juego rejugable por turnos/rondas con arte y sonidos.

## 4. Estado actual (MVP)

> **Importante:** el MVP **no corre** tal como está — ver abajo.

| Archivo | Estado |
|---|---|
| `tests/proyecto_prueba_G/scenes/main.tscn` | **Deshabilitado** (stub de 3 líneas — sin nodos). `project.godot` apunta `run/main_scene` a su uid. |
| `tests/proyecto_prueba_G/scenes/mvp.tscn` | **Escena real con sprites** (Background/Player/Teacher/Goal/CanvasLayer + scripts). **Sin rastrear en git** (untracked). |
| `tests/proyecto_prueba_G/scripts/*.gd` | Funcional (game/player/teacher) pero **sin economía ni nombre** (eso queda pendiente). |
| `tests/proyecto_prueba_G/sprites/` | 4 assets pixel-art + README. **Sin rastrear en git**. |
| `tests/proyecto_prueba_G/mvp-concept.png` | Concept visual. **Sin rastrear en git**. |
| `tests/proyecto_prueba_G/project.godot` | Config 4.8 + GL Compatibility, 960x540, `run/main_scene` apunta al stub. |

**Por decirlo limpio:** la escena de juego (`mvp.tscn`) está lista; la
configuración de arranque (`main_scene` → `main.tscn`) apunta a un stub vacío.
Arreglarlo = decidir si `main_scene` apunta a `mvp.tscn` o si `main.tscn` se
reconstruye con los sprites. Es **decisión del equipo**, no algo que se pueda
"arreglar" sin moverse de los archivos del usuario.

## 5. Cómo se organiza el proyecto

```
IDT_PROYECTO/
├── README.md               # Visión, fases y Scrum (actualizado)
├── JUEGO_PLAN.md           # Este documento
├── .gitignore              # Ignora .godot/ (cache de Godot)
├── proyecto/               # Base de aprendizaje (lo usa el equipo)
├── tests/proyecto_prueba_G/  # MVP — ver sección 4
│   ├── scenes/
│   │   ├── main.tscn       # ⚠️ stub roto
│   │   └── mvp.tscn        # Escena real con sprites
│   ├── scripts/game.gd / player.gd / teacher.gd
│   ├── sprites/ (background, goal, player, teacher + README)
│   ├── mvp-concept.png
│   └── project.godot
├── proyecto2/              # (futuro) Nivel 1
├── ideas/                  # arte de inspiración
└── NOTOCAR/                 # tablero web de ideas (separado del juego)
```

**Convención de trabajo**

- Branch por feature (`feature/nivel-1`, `feature/menu`, ...), PR contra `main`.
- Un sprint = 1 semana (planning lunes, daily 15-20 min, review + retro viernes).
- PR review por pares — nada se mergea sin 1 persona mirándote.
- Los assets pesados no entran al repositorio antes de optimizarse (`.gitignore`
  cubre `.godot/` — el cache de Godot no debe subirse).

## 6. Ideas — lo que se quiere lograr

Ver el resumen completo en [README.md § Ideas y decisiones](README.md#ideas-y-decisiones-juego).
Punto clave: **el juego arranca en el menú y opcionalmente entra al lobby**.

- **Vista:** **cenital** (top-down) principal; **primera persona FNAF** en
  el examen (móvil en vez de cámaras, manivela del sueño); vista **lateral** en
  ciertas situaciones.
- **Personaje:** alumno (prototipo: Nico) con nombre configurable.
- **Economía:** iniciar con un monto alto, +50 por ronda, deuda en rojo.
- **Exámenes:** máximo 2 para sacar otro curso → bonus al final.
- **Guardia al entrar:** pide ID por móvil; si no presentas y corres adentro,
  el guardia te sigue y te intenta sacar.
- **Salón / balcón:** salvación.
- **Misiones secundarias** Among Us con recompensas de dinero.
- **Lobby** estilo Among Us: decides solo vs invitar gente (máx. 6 jugadores).
- **Tienda + habilidades pasivas:** accesorios, ropa (descuidada por defecto),
  habilidades pasivas — todo comprable.
- **Espectador** con mascota visible que indica quién te mira.
- **Consumibles pocos y ocultos** (correr más, IA sin WiFi por un tiempo).
- **Modo solo:** Guillermo (siempre) + Makyo + Xiomara + Erick.
  En Nivel 1 no importa la IA de estos NPCs — solo la nota del jugador.
- **Monedas** en los pisos → máquinas expendedoras → consumibles.
- **App de pago tipo "Ape"** para dar monedas a compañeros (multiplayer).
- **9 salones + 1 salón de administración** (con cámaras).
- **Planta 1:** área SAE (misiones) + habitacion de preguntas + área de
  descanso (mesas).

---

## 7. Referencias
- [README principal](README.md) — visión, fases y Scrum.
- [`tests/proyecto_prueba_G/README.md`](tests/proyecto_prueba_G/README.md) — detalle MVP.
- [`tests/proyecto_prueba_G/sprites/README.md`](tests/proyecto_prueba_G/sprites/README.md) — sprites.
- Arte de inspiración: `ideas/` (referencias, no canonizadas).
- **Nota honesta:** los archivos del MVP están en estado "read-only" para este
  proyecto. Arreglar `main.tscn` / `.godot` / commit de sprites es decisión del
  equipo.

## 8. Nivel 1 — apartado final

Propuesta (2026-12): el primer nivel de **El Sustitutorio** es la primera fase
de juego jugable — la que sin dinero, con las mecánicas base del concepto.

### Fase A — Examen en primera persona (FNAF)

- **Vista primera persona tipo FNAF** en el examen.
- En vez de cámaras, se ve **el móvil**: la pantalla del móvil como vista —
  es lo que te deja ver (y lo que te delata).
- **Mecánica de la manivela del sueño** (tipo "puppet crank"): el sueño que te
  da el examen. Si no le das a la pantalla / no crank la manivela, la pantalla
  **se oscurece de arriba a abajo, como los ojos cerrándose**. Si se apaga
  totalmente → te quedas dormido y **fallaste**.
- **2 exámenes:** 1 **obligatorio** + 1 **bonus extra** (el de bonus paga la
  bonificación final).
- **NPC Guillermo** justo detrás del jugador (en el examen): dice **frases
  graciosas** y a veces **te da la respuesta de la pregunta en la que estás**
  como ayuda.

### Fase B — Vista cenital (Among Us)

- Al salir del examen, la vista cambia a **cenital** (top-down) tipo Among Us:
  la imagen principal del juego.
- El **próximo examen también en primera persona**; luego se vuelve a cenital.
- Al **bajar la escalera** (cambio de piso) la vista se adapta a la nueva situación.

### Edificio (mapas / pisos)

- **2 pisos de estacionamiento + 11 hacia arriba** (13 pisos totales). No todos
  se usan — son como un pasillo para correr por ahí.
- Cada piso tiene **pasillos, acceso a baños y posibles apariciones de
  consumibles**.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
- **Planta 1 (primer piso):** sin salones. Contiene:
  - Área donde se encuentran **misiones** — se llama **SAE**.
  - Otro habitación para **preguntas**.
  - Área con **mesas para descansar** (y relajarse).
- Los **eventos** ocurren en diversos pisos; se puede acceder a los salones
  para buscar monedas.
- Posible aparición de **consumibles** por ahí.

### Economía de monedas

- Se colocan **monedas** por ahí (encuentro por partida).
- Las monedas se usan en **máquinas expendedoras** para conseguir consumibles.
- Podría implementarse que las monedas se vayan a una **app de pago tipo
  "Ape"** (Yape/Plin) y poder **darlas a compañeros**.
- **Desde 4 jugadores** (multiplayer); modo solo = 1 jugador + NPCs.

### Modo solo: NPC roster

Al jugar solo, aparecen:
- **Guillermo** (siempre)
- **Makyo** (se nota que no sabe)
- **Xiomara** (alterada)
- **Erick** (durmiendo)

> **En el Nivel 1 no importa la IA de estos NPCs** — el primer nivel no le
> imprime importancia a sus notas (ni a nadie más); solo le importa la **nota
> del jugador**.

### Qué NO va en Nivel 1 (diferido)

- Multijugador/lobby (tras las mecánicas del examen — Sprint 5-6)
- Tienda, accesorios, ropa y habilidades pasivas
- Roles secretos
- Mascota/espectador
- IA profunda de los NPCs (solo necesitan el roster estático)
- Consumibles escondidos en los pisos (serán apariciones, no mecánica)

### Checklist Nivel 1

- [ ] Escena `nivel_1.tscn` — vista primera persona FNAF + móvil
- [ ] Mecánica de manivela del sueño (darle a la manivela / la pantalla).
  Pantalla oscurece de arriba hacia abajo → se apaga totalmente → falla
- [ ] Examen 1 obligatorio + Examen 2 bonus (bonus paga la bonificación final)
- [ ] NPC Guillermo en el examen (frases graciosas + a veces la respuesta)
- [ ] Vista cenital tras salir del examen (Among Us style)
- [ ] Cambio a primera persona para el próximo examen
- [ ] Vista lateral en ciertas situaciones (aspiracional)
- [ ] Edificio de niveles: 2 parking + 11 hacia arriba, muchos sin usar
- [ ] Planta 1: área SAE (misiones) + habitación de preguntas + área de descanso
- [ ] 9 salones + 1 salón de administración (con cámaras)
- [ ] Monedas por partida + máquinas expendedoras
- [ ] App de pago tipo "Ape" (dar monedas a compañeros)
- [ ] Roster de solo: Guillermo + Makyo + Xiomara + Erick
- [ ] Nivel 1 sin IA de NPCs — solo la nota del jugador
- [ ] README de Nivel 1 + screenshot / concept de nivel 1

### Pendiente / por definir

- ¿Qué es exactamente la **mecánica de la manivela**? (¿es darle a una
  manivela física, o un tick de energía de la pantalla, o algo más?)
- ¿Los 2 pisos de estacionamiento + 11 hacia arriba = 13 pisos totales?
  ¿cuántos pisos se usan para jugar?
- ¿El "desde 4 jugadores" baja el máximo de jugadores (6 → 4) o solo marca
  la versión inicial del multiplayer?
- ¿La **app de pago tipo "Ape"** es un nombre de marca o solo flavor? (Yape /
  Plin? ¿Global/local?)
- ¿Las **monedas** aparecen solo en salones o en pisos generales?
- ¿El **guardia + ID** del primer nivel anterior sobrevive a este rediseño,
  o queda cerrado?
