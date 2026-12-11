extends Node2D
# =========================================================================
# "Director" de la escena: conecta jugador, profesor y meta, y avisa
# cuándo te descubren o cuándo llegas al examen.
# =========================================================================

@onready var player  := $Player
@onready var teacher := $Teacher
@onready var goal    := $Goal
@onready var hud     := $CanvasLayer/HUD

var caught := false
var won := false

func _ready() -> void:
	hud.text = (
		"Mueve con WASD / Flechas.\n" +
		"Llega al examen VERDE sin que el profesor ROJO te toque.\n" +
		"Mantén ESPACIO para 'usar el celular' (vas más lento y te descubren antes).\n" +
		"R = reiniciar."
	)

func _process(_delta: float) -> void:
	# Reiniciar en cualquier momento
	if Input.is_key_pressed(KEY_R):
		get_tree().reload_current_scene()
		return

	if won or caught:
		return

	# ¿Te descubrió el profesor? Si usas el celular, te "ve" de lejos.
	var detect_radius := 50.0
	if player.using_phone:
		detect_radius = 150.0

	if player.global_position.distance_to(teacher.global_position) < detect_radius:
		caught = true
		hud.text = "¡TE DESCUBRIERON! El profesor te atrapó.\nPresiona R para reiniciar."

	# ¿Llegaste al examen?
	elif player.global_position.distance_to(goal.global_position) < 32.0:
		won = true
		hud.text = "¡Llegaste al examen! (MVP superado)\nPresiona R para reiniciar."
