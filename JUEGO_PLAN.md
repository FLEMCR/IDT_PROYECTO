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
| Jugadores | solo (1 + NPCs) y multiplayer hasta 4 |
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
| `tests/proyecto_prueba_G/scenes/mvp.tscn` | **Escena real con sprites** (Background/Player/Teacher/Goal/CanvasLayer + scripts). Tracked en git. |
| `tests/proyecto_prueba_G/scripts/*.gd` | Funcional (game/player/teacher) pero **sin economía ni nombre** (eso queda pendiente). |
| `tests/proyecto_prueba_G/sprites/` | 4 assets pixel-art + README. Tracked en git. |
| `tests/proyecto_prueba_G/mvp-concept.png` | Concept visual. Tracked en git. |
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
- **Lobby** estilo Among Us: decides solo vs invitar gente (máx. 4 jugadores).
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
de juego — menú → lobby → exploración → examen → pago → lobby.

### Fase A — Escenario exterior (cenital)

- Todos aparecen **fuera del instituto**, en **vista cenital**.
- Hay que caminar hasta el **salón de examen** (random, misma para todos).
- Exploración de monedas/consumibles secretos — **~30 segundos** antes del examen.
- Si llegas tarde → se reducen los puntos (**-10% por 5 s tarde, máx -50%**).

### Fase B — Examen (primera persona)

- **2 exámenes:** 1 obligatorio + 1 bonus (el bonus paga la bonificación final).
- **10 preguntas** · **4 tokens de IA** (Claude) por defecto.
- **Vista primera persona** cuando estás **sentado** en el aula.
- En vez de cámaras, se ve **el móvil** — la pantalla del móvil es la vista.
- **Manivela del sueño:** sin darle a la pantalla, se oscurece de arriba a abajo
  → se apaga totalmente → fallas.
- **NPC Guillermo** justo detrás: frases graciosas y a veces gira la respuesta.
- Si tardía: -10% por 5 s tarde.
- Mascota = **Claude** — durante el examen la mascot del móvil aparece en pantalla.

### Fase C — Después del examen

- Explorar un poco + salir. Pocos items en esta fase (casi nada).
- Si **desapruebas** o te atrapan haciendo trampa → desapareces como **espectador** de los demás.

### Fase D — Pago final y retorno al lobby

- **Phone screen** con "TRABAJO" — motivo (aprobado/aprobado bonus/etc.).
- Tras aceptar → **todos vuelven al lobby**. Para irse — todos deben estar fuera y en el lobby.
- En el lobby se puede comprar en la tienda.

### Edificio

- 2 pisos de estacionamiento + 11 hacia arriba (13). No todos los pisos se usan.
- Cada piso: pasillos, acceso a baños, posibles apariciones de consumibles.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
- **Planta 1:** sin salones — área SAE (misiones) + habitación para preguntas + área con mesas.
- **Eventos** ocurren en diversos pisos; se puede acceder a salones para buscar monedas.

### Economía

- Dinero inicial: **100** (configurable) · +50 por ronda.
- Deuda en rojo (si lo no alcanza).
- Monedas: **2/partida** (5-25 por moneda, aleatorio) — máquinas expendedoras → consumibles.
- Opción: apps de pago tipo "Ape" (Yape/Plin) para enviar monedas a compañeros.

### Valores por defecto del Nivel 1

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Tiempo de exploración           | 30 s              |
| Penalización por llegar tarde   | -10% por 5 s (máx -50%) |
| Tiempo por examen               | 3 minutos         |
| Preguntas por examen            | 10                |
| Tokens de IA                    | 4 (máx. 8 con Claude consumible) |
| Batería por pregunta            | 2%                |
| Monedas por partida             | 2 (5-25 cada una) |
| Consumibles máx. por partida    | 2                 |
| Máx. jugadores                  | 4                 |
| Dinero inicial                  | 100               |

### Qué NO va en Nivel 1 (diferido)

- Multijugador/lobby (Sprint 5-6)
- Tienda, accesorios, ropa y habilidades pasivas
- Roles secretos, mascota Claude en la tienda
- Consumibles escondidos en todos los pisos (solo 2 máx. por partida)
- IA profunda de NPCs (solo roster estático)

### Pendiente / por definir

- Mecánica exacta de la manivela (¿por tick o continuous?).
- Guardia + ID del primer diseño — pendiente de confirmar.
- En qué pisos aparecen las monedas (default: salón aleatorio + pasillos).
- App "Ape" — Yape/Plin o solo flavor.

### Checklist Nivel 1

- [ ] Escenario exterior (cenital, fuera del instituto)
- [ ] Salón de examen random pero idéntico para todos
- [ ] Exploración pre-examen (~30 s) — monedas + consumibles
- [ ] Penalización por llegar tarde (-10% / 5 s, máx -50%)
- [ ] Primera persona al sentarse (móvil como vista)
- [ ] Manivela del sueño (pantalla se oscurece → falla)
- [ ] Examen obligatorio + bonus (10 preguntas + 4 tokens de IA/Claude)
- [ ] Guillermo — frases graciosas + respuesta a veces
- [ ] Penalización de examen por retraso
- [ ] Phone screen "TRABAJO" + motivo
- [ ] Volver al lobby — todos fuera y en el lobby para salir
- [ ] Espectador si desapruebas / atrapan
- [ ] 4 NPCs: Guillermo / Makyo / Xiomara / Erick (Claude = mascot)
- [ ] Max 4 jugadores
- [ ] README de Nivel 1 + concept
