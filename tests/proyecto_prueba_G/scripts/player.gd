extends CharacterBody2D
# =========================================================================
# Jugador (estilo "Baldi"/sigilo): se mueve con WASD o flechas.
# Si mantiene ESPACIO está "usando el celular": va más lento y lo
# descubren más fácil (lo lee game.gd a través de `using_phone`).
# =========================================================================

@export var speed := 220.0
var using_phone := false

func _physics_process(_delta: float) -> void:
	# ¿Está usando el celular? (mecánica de "pedir ayuda a la IA")
	using_phone = Input.is_key_pressed(KEY_SPACE)

	var speed_now := speed
	if using_phone:
		speed_now *= 0.4   # más lento mientras mira el móvil

	# Dirección a partir de las teclas
	var direction := Vector2.ZERO
	if Input.is_key_pressed(KEY_W) or Input.is_key_pressed(KEY_UP):
		direction.y -= 1
	if Input.is_key_pressed(KEY_S) or Input.is_key_pressed(KEY_DOWN):
		direction.y += 1
	if Input.is_key_pressed(KEY_A) or Input.is_key_pressed(KEY_LEFT):
		direction.x -= 1
	if Input.is_key_pressed(KEY_D) or Input.is_key_pressed(KEY_RIGHT):
		direction.x += 1

	if direction != Vector2.ZERO:
		direction = direction.normalized()

	velocity = direction * speed_now
	move_and_slide()
