extends Node2D

# =========================================================================
# main.gd - El "cerebro" del tablero
# -------------------------------------------------------------------------
# Este script arranca en la escena main.tscn. Su trabajo es muy simple:
#   1. Leer las teclas (WASD o flechas).
#   2. Escribir la velocidad sobre el "Personaje".
#   3. Limitar el personaje a los bordes de la ventana (no se sale).
# =========================================================================

@export var velocidad: float = 260.0

func _process(delta: float) -> void:
	# Dirección a partir de las teclas (WASD o flechas)
	var direccion := Vector2.ZERO
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		direccion.x -= 1.0
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		direccion.x += 1.0
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		direccion.y -= 1.0
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		direccion.y += 1.0

	# Si se presiona una tecla, normalizamos la diagonal
	if direccion != Vector2.ZERO:
		direccion = direccion.normalized()

	# Mover el personaje
	var personaje = $Personaje
	personaje.position += direccion * velocidad * delta

	# Limitar dentro de la ventana (con su radio para no verse cortado)
	var tam = get_viewport().get_visible_rect().size
	var r: float = personaje.radius
	personaje.position.x = clamp(personaje.position.x, r, tam.x - r)
	personaje.position.y = clamp(personaje.position.y, r, tam.y - r)
