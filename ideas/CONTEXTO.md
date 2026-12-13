# CONTEXTO — Briefing para la IA (y el equipo)

> **Cómo usarlo:** copia este bloque y pásalo a la IA (o a cualquier compañero
> del equipo) para darle el "ancho y alto" del proyecto **antes** de empezar.
> "Lo que haremos cada uno" queda abajo en la sección de roles — **rellénala
> con los nombres de cada uno** antes de que empiece la primera sprint.

---

## 1. Qué es

**El Sustitutorio** — un juego de terror escolar 2D (sigilo + supervivencia +
terror escolar) en la institución **IDT** (*Institución de Desarrollo y
Tecnología*, nombre ficticio).
- **Plataforma:** PC (Win/Mac/Linux)
- **Motor:** **Godot 4.8** (2D, GL Compatibility)
- **Jugadores:** solo (1 + NPCs) · multiplayer desde 4, máximo 6
- **Tono:** escolar, silencioso, tenso — examen, plagio, celular/IA

## 2. Qué se quiere lograr

| Hito | Estado |
|------|--------|
| Menú + lobby (Among Us) | Pendiente de implementar |
| **Nivel 1** — primera persona FNAF (móvil como vista + manivela del sueño) → cenital Among Us | Prototipo (ver § 4) |
| 2 exámenes (1 obligatorio + 1 bonus) + Guillermo | Prototipo MVP |
| Monedas por partida + máquinas expendedoras | Idea |
| App de pago tipo "Ape" (dar monedas a compañeros) | Idea |
| Tienda (ropa descuidada por defecto + habilidades pasivas) | Idea |
| Rejugable: eventos en diversos pisos, 9 salones + 1 admin | Idea |
| Lobby/multiplayer (Sprint 5-6) | Pendiente |

## 3. Estructura del repo

```
IDT_PROYECTO/
├── README.md                # Visión completa (lectura principal)
├── JUEGO_PLAN.md            # Concept y organización — Nivel 1 detallado
├── CONTEXTO.md              # Este briefing (para la IA + el equipo)
├── CANVA.md                 # Slide deck (synthwave/pixel-art) — 11 diapositivas
├── proyecto/                # Base de aprendizaje Godot 4.8 (lo usa el equipo)
├── tests/proyecto_prueba_G/ # MVP — main.tscn roto en stub, mvp.tscn lista (untracked)
├── ideas/                   # Arte de inspiración
└── NOTOCAR/                 # Tablero web de ideas (separado del juego)
```

## 4. Estado actual del MVP

- `tests/proyecto_prueba_G/scenes/main.tscn` → **stub vacío** (0 nodos).
  `project.godot` apunta `run/main_scene` a su uid → **el juego no arranca**.
- La **escena real con sprites** está en `scenes/mvp.tscn` (tracked en git).
- `tests/proyecto_prueba_G/sprites/` → 4 assets pixel-art (background,
  player, teacher, goal) — tracked en git.
- `scripts/game.gd`, `player.gd`, `teacher.gd` funcionan pero **sin economía ni
  nombre** — todo pendiente.
- **Arreglarlo = decisión del equipo** (o que `main_scene` apunte a `mvp.tscn`).

## 5. Quiénes somos / qué parte haremos cada uno

> ⚠️ **Pendiente:** rellenar los nombres de cada compañero antes de empezar.

| Rol | Quién (nombre) | Responsabilidad clave |
|-----|----------------|----------------------|
| Diseño / Narrativa | ____ | Historia, estructura de niveles, diálogos, personajes (Guillermo, Makyo, Xiomara, Erick) |
| Código / Godot | ____ | Nivel 1 (FNAF + manivela), vista cenital, escenas, economía, monedas |
| Arte | ____ | Sprites pixel-art (background, player, teacher, goal), UI/menu, iconos |
| Audio | ____ | Sonido del examen, ambiente, música, recordatorio de celular |
| Diseño UI / Menú | ____ | Menú Among Us, lobby, tienda, HUD (dinero + deuda) |
| Docs / Marketing | ____ | README, CONTEXTO, CANVA, redes, screenshots, itch.io |

## 6. Convenciones de trabajo

- **Branch principal:** `main` (protegida — cambios solo por PR).
- **Branches de feature** por sprint/tarea: `feature/nivel-1`, `feature/menu`, ...
- **Sprints semanales** — planning lunes, daily 15-20 min, review + retro viernes.
- **PR review por pares** — nada se mergea sin 1 persona mirándote.
- **MVP = read-only** hasta que el equipo decida cambiarlo (no tocar `tests/proyecto_prueba_G/` sin OK).
- **Nada de assets pesados** sin antes optimizarlos (`.gitignore` cubre `.godot/`).
- **No se toca el tablero web** (`NOTOCAR/`) ni las decisiones de diseño sin preguntar al equipo.

## 7. Lo que falta por decidir / confirmar

- Mecánica exacta de la **manivela del sueño** (cuánto dura, cómo se da).
- Si el **guardia + ID** del primer diseño sigue en el Nivel 1.
- Si las **monedas** aparecen en todos los pisos o solo en salones/SAE.
- **App de pago tipo "Ape"** — Yape/Plin o solo flavor.
- Nombre y rol de cada compañero (§ 5).

---

## ¿Cómo usarlo con la IA?

1. Copia este bloque (o todo este documento) y pégalo antes de empezar el sprint.
2. La IA ya entiende el proyecto, el estado roto y los roles → ayuda a avanzar
   código, escenas, arte, documentos y misiones.
3. Si te preguntan "¿cómo va el proyecto?", la respuesta corta es este bloque.
