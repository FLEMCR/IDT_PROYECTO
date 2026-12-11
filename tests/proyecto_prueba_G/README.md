# proyecto_prueba_G - MVP de prueba en Godot (2D)

Este es un proyecto **super básico** para aprender cómo funciona Godot antes de
hacer el juego grande del instituto IDAT. Es un mini "sigilo" estilo
*Baldi*: te mueves, un profesor patrulla, y tenés que llegar al examen sin que
te descubran.

> Objetivo de esta carpeta: entender **escenas, nodos, GDScript, física e
> input**. No es el juego final, es el "hola mundo" del grupo.

---

## Qué hay adentro

```
proyecto_prueba_G/
├── project.godot        # config del proyecto (nombre, tamaño de ventana)
├── icon.svg             # ícono (para que no salga warning)
├── scenes/
│   └── main.tscn        # la escena principal (el "nivel")
└── scripts/
    ├── game.gd          # el "director": detecta si te pillan o ganas
    ├── player.gd        # el jugador: se mueve con WASD/flechas
    └── teacher.gd       # el profesor: patrulla entre puntos
```

---

## Cómo instalar Godot (principiantes)

1. Descargá **Godot 4.2** (versión estándar, no la "C#") desde
   https://godotengine.org/download - es un solo archivo `.exe`/`.app`, no
   necesitás instalarlo ni registrarte.
2. Descomprimilo y abrilo (no hace falta "instalar").
3. No necesitás nada más (ni Python, ni Android SDK) para este MVP.

---

## Cómo abrir y jugar

1. En Godot, en la pantalla de inicio, hacé clic en **"Import"**.
2. Buscá esta carpeta `proyecto_prueba_G` y elegí el archivo `project.godot`.
3. Das **"Import & Edit"**.
4. Con la escena `main.tscn` abierta, presioná **F5** (o el botón "Run") para
   jugar. La primera vez te pregunta la escena principal: elegí `main.tscn`.

### Controles

| Tecla | Acción |
|-------|--------|
| `W A S D` / Flechas | Moverte |
| `ESPACIO` (mantener) | "Usar el celular" (más lento, te descubren de lejos) |
| `R` | Reiniciar |

**Meta:** llegá al cuadrado **verde** sin que el profesor **rojo** te toque.

---

## Qué enseña cada script

- **`player.gd`** - `CharacterBody2D` + `move_and_slide()`. Lee las teclas con
  `Input.is_key_pressed(KEY_W)` y mueve el cuerpo. Si mantenés `ESPACIO`,
  `using_phone` se pone en `true` y vas más lento.
- **`teacher.gd`** - también `CharacterBody2D`, pero en vez de leer teclas camina
  solo entre los puntos de `patrol_points` (un array de `Vector2`).
- **`game.gd`** - un `Node2D` "director". Usa `@onready` para agarrar referencias
  a los otros nodos y en `_process` comprueba distancias: si estás muy cerca del
  profesor -> "te descubrieron"; si llegás a la meta -> "ganaste".

> `CharacterBody2D` es el nodo para personajes que chocan con paredes.
> `StaticBody2D` son las paredes (muros). `Area2D` es la zona de "meta".
> `CanvasLayer` + `Label` es el texto (HUD) que siempre queda encima.

---

## Siguiente paso (para el juego real)

Cuando esto les quede claro, del juego grande pueden ir agregando:
- `Camera2D` que siga al jugador (para pisos más grandes que la pantalla).
- Más niveles (carpetas `res://levels/...`) siguiendo la idea de los pisos.
- Sprites/imágenes en vez de cuadrados de color.
- "Cámaras" de seguridad y una barra de "sospecha" cuando usás el celular.
