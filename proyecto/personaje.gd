extends Node2D

@export var color = Color.PURPLE
@export var radio: float = 30.0
# aquí al igual que en python si quieres puedes establecer que es de valor flotante o si no que automaticamente detecte eso.

func _draw():
	# en funciones se puede usar -> void entre los 2 puntos y los parentesis para declarar que esta funcion no devolveránada o -> int para decir que devolvera un entero y así con los demás.

	#Ademas, si tú creas func dibujar():, el motor no sabe que debe llamarla por sí sola: tendrías que llamarla tú manualmente. Si quieres que se pinte cuando Godot dibuja el nodo, tiene que llamarse _draw().

	draw_circle(Vector2(0,0), radio, color)
	draw_line(Vector2.ZERO, Vector2(60, 0), Color.YELLOW, 3.0)
	draw_rect(Rect2(Vector2(-25, -15), Vector2(50, 30)), Color.BLUE)
	draw_colored_polygon(PackedVector2Array([Vector2(0, -25), Vector2(-20, 20), Vector2(20, 20)]), Color.RED)
