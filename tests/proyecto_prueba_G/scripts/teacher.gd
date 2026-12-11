extends CharacterBody2D
# =========================================================================
# "El profesor": patrulla entre varios puntos. Si te alcanza, game.gd
# decide que te descubrieron. Es el enemigo que "pasa revisando".
# =========================================================================

@export var speed := 110.0

# Puntos por donde camina el profesor (coordenadas del mundo).
# Están en la zona derecha, lejos del muro central.
var patrol_points := [
	Vector2(750, 120),
	Vector2(750, 440),
	Vector2(880, 440),
	Vector2(880, 120),
]
var current := 0

func _physics_process(_delta: float) -> void:
	if patrol_points.is_empty():
		return

	var target := patrol_points[current]
	var to_target := target - global_position

	# Llegó al punto -> pasa al siguiente (en círculo)
	if to_target.length() < 6.0:
		current = (current + 1) % patrol_points.size()
		target = patrol_points[current]
		to_target = target - global_position

	velocity = to_target.normalized() * speed
	move_and_slide()
