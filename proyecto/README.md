# proyecto - Aprender Godot (base minima)

Base muy sencilla para entender cómo funciona Godot antes de hacer el juego
grande del instituto IDAT.

Incluye:

- Un rectángulo de **color** (fondo).
- Un **círculo** (el personaje) que se mueve con `W A S D` o con las **flechas**.

## Cómo abrir y jugar

1. Descargá **Godot 4.8** desde https://godotengine.org/download (archivos .exe/.app/.x86_64).
   (La base está escrita para Godot 4.8: `config_version=5` y `config/features=("4.8")`.
   Con una versión anterior, el editor puede avisar que el proyecto se guardó con una versión más nueva.)
2. Abrí Godot - desde la pantalla de inicio - en **Import**.
3. Elegí la carpeta **`proyecto`** (o el archivo `project.godot` que contiene esta base).
4. Das **Import & Edit**.
5. Con la escena `main.tscn` abierta, presioná **F5** para jugar.

## Controles

| Tecla | Acción |
|-------|--------|
| `W` o flecha arriba | Mover arriba |
| `A` o flecha izquierda | Mover a la izquierda |
| `S` o flecha abajo | Mover abajo |
| `D` o flecha derecha | Mover a la derecha |

## Cómo se mueve el personaje

- `main.tscn` define la escena: fondo (`ColorRect`) + personaje (`Circle2D`).
- `main.gd` lee las teclas con `Input.is_key_pressed(KEY_W)` y MUEVE el
  círculo sumando a su posición (y normalizando para la diagonal).

## Siguiente paso

Cuando esta base te sirva, mirá `tests/proyecto_prueba_G` (el MVP para el
proyecto del instituto): ahí ya ves jugador/enemigo/meta y escenas con
`CharacterBody2D`.
