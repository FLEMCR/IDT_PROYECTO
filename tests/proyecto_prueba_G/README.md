<p align="center">
  <img src="mvp-concept.png" alt="Concepto del MVP - El Sustitutorio" width="560">
</p>

# El Sustitutorio — MVP de prueba (Godot 4.8)

Este es el **MVP** del juego **El Sustitutorio** (el proyecto **IDT** del instituto
IDAT): un mini juego de sigilo 2D que sirve para que el grupo aprenda Godot
antes de construir el juego grande.

> Objetivo de esta carpeta: entender **escenas, nodos, GDScript, física e
> input**. No es el juego final, es el "hola mundo" del grupo.

---

## Qué es el MVP (y qué no)

Es un mini juego para probar una mecánica del diseño (Fase 1): **llegar al
examen sin que el profesor te descubra**. Lo que hace hoy:

- Jugador que se mueve con `WASD`/flechas.
- Profesor que patrulla entre puntos.
- Zona de meta (el examen) en verde.
- **"Usar el celular"** con `ESPACIO`: vas más lento y el profesor te "ve" de lejos.

Lo que NO tiene todavía (los próximos sprints):

- Máscara de visión oscura + escondites con agitación.
- Cámara `Camera2D` y niveles más grandes.
- Arte (sprites) y sonidos.
- Multijugador Host/Cliente.

Más contexto de fase y mecánicas en el [README principal](../../README.md).

---

## Qué hay adentro

```
proyecto_prueba_G/
├── project.godot        # config del proyecto (nombre, Godot 4.8, renderer GL Compatibility)
├── icon.svg             # ícono del proyecto
├── mvp-concept.png      # concepto visual del MVP
├── scenes/
│   └── main.tscn        # la escena principal (el "nivel")
└── scripts/
    ├── game.gd          # el "director": detecta si te pillan o ganas
    ├── player.gd        # el jugador: se mueve con WASD/flechas
    └── teacher.gd       # el profesor: patrulla entre puntos
```

---

## Cómo instalar Godot

1. Descargá **Godot 4.8** (versión estándar, no la "C#") desde https://godotengine.org/download
2. Es un solo archivo `.exe`/`.app`, no necesitás instalarlo ni registrarte.
3. No necesitás nada más (ni Python, ni Android SDK) para este MVP.

---

## Cómo abrir y jugar

1. En Godot, en la pantalla de inicio, hacé clic en **"Import"**.
2. Buscá esta carpeta `proyecto_prueba_G` y elegí el archivo `project.godot`.
3. Das **"Import & Edit"**.
4. Con la escena `main.tscn` abierta, presioná **F5** (o el botón "Run") para jugar.

### Controles

| Tecla | Acción |
|-------|--------|
| `W A S D` / Flechas | Moverte |
| `ESPACIO` (mantener) | "Usar el celular" (más lento, te descubren de lejos) |
| `R` | Reiniciar |

**Meta:** llegá al cuadrado **verde** sin que el profesor **rojo** te toque.

---

## Qué enseña cada script

- **`player.gd`** — `CharacterBody2D` + `move_and_slide()`. Lee las teclas con
  `Input.is_key_pressed(KEY_W)` y mueve el cuerpo. Si mantenés `ESPACIO`,
  `using_phone` se pone en `true` y vas más lento.
- **`teacher.gd`** — también `CharacterBody2D`, pero en vez de leer teclas
  camina solo entre los puntos de `patrol_points` (un array de `Vector2`).
- **`game.gd`** — un `Node2D` "director". Usa `@onready` para agarrar
  referencias a los otros nodos y en `_process` comprueba distancias: si estás
  muy cerca del profesor -> "te descubrieron"; si llegás a la meta -> "ganaste".

> `CharacterBody2D` es el nodo para personajes que chocan con paredes.
> `StaticBody2D` son las paredes (muros). `Area2D` es la zona de "meta".
> `CanvasLayer` + `Label` es el texto (HUD) que siempre queda encima.

---

## Estado actual

- Conectado a la base de aprendizaje de `proyecto/` (Godot 4.8).
- Pendiente: sprint 2 — máscara de visión, escondite con agitación, más
  enemigos y arte. Véase el plan de trabajo por sprints en el README principal.
