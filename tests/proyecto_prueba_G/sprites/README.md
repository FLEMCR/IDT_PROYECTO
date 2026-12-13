# Sprites — MVP "El Sustitutorio"

Assets generated for the MVP (pixel art, 16-bit dark-horror style).
Generated with AI image generation; background stays opaque, the three
sprite sheets have transparency (magenta key, background removed).

| File | Role | Size | Notes |
|---|---|---|---|
| `background.png` | Hallway backdrop | 1408×768 | Dark school corridor: lockers left, exam door right, glowing lamp center, surveillance cameras. Frames the whole world. |
| `player.png` | Alumno (student) | 282×682 | Hoodie, nervous, holding a glowing phone. Faces right. |
| `teacher.png` | Profesor (teacher) | 206×707 | Tall, gray suit, glasses, clipboard. |
| `goal.png` | Examen (exam room door) | 379×619 | Green door with wood trim, glowing cyan outline. |

Expected scale inside Godot (960×540 viewport):

- Background: uniform ~0.70 (≈ 990×540, slight overflow OK).
- Player: ~0.16 (≈ 110px tall), feet at origin.
- Teacher: ~0.16 (≈ 115px tall).
- Goal: ~0.12 (≈ 74px tall).

Wiring lives in `scenes/mvp.tscn` (new scene, separate from the user's
current `scenes/main.tscn`). The sprites auto-import on first editor
open — Godot will generate the `.import` / `.ctex` files itself.
