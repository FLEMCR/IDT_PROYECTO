# El Sustitutorio — Plan del proyecto

> Documento de **concepto, organización y herramientas** para desarrollar
> **El Sustitutorio**.
> Lee también el [`README.md`](README.md) (visión general, fases, Scrum).
> El avance concreto por sprints vive en el README; este documento es la
> "visión de conjunto".

---

## 1. Ficha rápida

| Campo | Detalle |
|---|---|
| Nombre | **El Sustitutorio** (IDT — Institución de Desarrollo y Tecnología) |
| Género | Sigilo + supervivencia + terror escolar 2D |
| Motor | Godot 4.8 (2D, GL Compatibility) |
| Plataforma | PC (Win/Mac/Linux) |
| Jugadores | solo (1 + NPCs) y multiplayer hasta 4 |

---

## 2. Concepto (qué es)

Un juego de terror escolar 2D inspirado en *Dead by Daylight*, *Among Us* y
*Hitman*. Los jugadores son **alumnos de la institución IDAT** que deben
aprobar, infiltrarse y escapar evitando guardias, profesores, cámaras y
láseres. El celular y la IA son la tentación final (y la causa de la mayoría
de los problemas).

**Tono:** escolar, silencioso, tenso — el miedo de un examen de admisión más
la trampa de usar el móvil.

## 3. Qué se quiere lograr

- **FASE 1 — Nivel 1 (El examen — FNAF 2):** examen obligatorio + bonus (10 preguntas
  c/ú, hard admission-style, 4 tokens Claude, +2 con consumible = máx 6) — manivela
  del sueño (círculo click-to-recharge) — EVA (solo Nivel 1). Nota mínima para aprobar:
  **13/20**. 2 respuestas muy rápidas → el profesor vigila tu fila desde el borde
  de la pantalla.
- **Decisión tras el examen:** apruebas limpio → quedarte a ayudar (bono +80) o salir
  seguro. Quedarte + atrapado → 0 pts + sala de castigo.
- **FASE 2 — Nivel 2 (Infiltración nocturna):** volver al instituto tras mala nota para
  cambiar la nota. Cada jugador tiene una computadora (random); acceder con minijuegos.
  Cámaras, láseres y rondas — esconderse. 1ª/2ª captura = confinado, 3ª = pierdes →
  opción "aplicar para ser guardia" en Nivel 3.
- **FASE 3 — Nivel 3 (Escape final — estilo DBD):** al salir de sistemas tocar un láser →
  cierre de emergencia → 7 computadoras con skill check circular → puerta principal se
  abre → escapar. Guardia de la puerta + seguridad patrullan. 1ª/2ª captura = mini-ronda
  en puntos del mapa (compañeros pueden rescatar); 3ª = derrota definitiva → espectador.
- **Demo completo** al final de los sprints 3-4: entrada al instituto, guardia, escape y
  reglas de dinero funcionando; sprints 9-10: Nivel 2 / Nivel 3.
- Un juego rejugable por turnos/rondas con arte y sonidos.

## 5. Cómo se organiza el proyecto

```
IDT_PROYECTO/
├── README.md               # Visión, fases y Scrum (actualizado)
├── JUEGO_PLAN.md           # Este documento
├── .gitignore              # Ignora .godot/ (cache de Godot)
├── proyecto/               # Base de aprendizaje (lo usa el equipo)
├── tests/proyecto_prueba_G/  # MVP
│   ├── scenes/
│   │   ├── main.tscn       # ⚠️ stub roto
│   │   └── mvp.tscn        # Escena real con sprites
│   ├── scripts/game.gd / player.gd / teacher.gd
│   ├── sprites/ (background, goal, player, teacher + README)
│   ├── mvp-concept.png
│   └── project.godot
├── ideas/                  # arte de inspiración
└── NOTOCAR/                 # tablero web de ideas (separado del juego)
```

**Convención de trabajo**

- Branch por feature (`feature/nivel-1`, `feature/menu`, ...), PR contra `main`.
- Un sprint = 1 semana (planning lunes, daily 15-20 min, review + retro viernes).
- PR review por pares — nada se mergea sin 1 persona mirándote.
- Los assets pesados no entran al repositorio antes de optimizarse (`.gitignore`
  cubre `.godot/` — el cache de Godot no debe subirse).

## 6. Ideas — lo que se quiere lograr

Ver el resumen completo en [README.md § Qué es este proyecto](README.md#qué-es-este-proyecto) y [CONTEXTO.md](CONTEXTO.md).
Punto clave: **el juego arranca en el menú y opcionalmente entra al lobby**.

- **Vista:** **cenital** (top-down) principal; **primera persona FNAF** en
  el examen (móvil en vez de cámaras, manivela del sueño); vista **lateral** en
  ciertas situaciones.
- **Personaje:** alumno (prototipo: Nico) con nombre configurable.
- **Economía:** iniciar con un monto alto, +50 por ronda, deuda en rojo.
- **Exámenes:** máximo 2 para sacar otro curso → bonus al final.
- **Guardia al entrar:** pide ID por móvil; si no presentas y corres adentro,
  el guardia te sigue y te intenta sacar. Si se mantiene en Nivel 1, también actúa en Nivel 2.
- **Salón / balcón:** salvación.
- **Misiones secundarias** Among Us con recompensas de dinero.
- **Lobby** estilo Among Us: decides solo vs invitar gente (máx. 4 jugadores).
- **Tienda + habilidades pasivas:** accesorios, ropa (descuidada por defecto),
  habilidades pasivas — todo comprable.
- **Espectador** con mascota visible que indica quién te mira.
- **Consumibles pocos y ocultos** (correr más, Claude +2 tokens).
- **Modo solo:** Guillermo (siempre — obligatorio) + Makyo + Xiomara + Erick.
  En Nivel 1 no importa la IA de estos NPCs — solo la nota del jugador.
- **5 personajes = 4 jugadores (slots 1-4) + 1 NPC Guillermo (slot 5, obligatorio)** —
  cada slot tiene un color único: slot 1 🟠 naranja, slot 2 🩷 rosa, slot 3 🟦 azul,
  slot 4 🟩 verde, slot 5 (Guillermo) 🟪 morado. Los colores ayudan con la mecánica: saber quién es el móvil, el mensaje, el avatar.
- **Monedas** en salones aleatorios (piso 2+, valor aleatorio 6$-25$) → máquinas expendedoras → consumibles.
- **App de pago = Nope** (parodia de Yape/Plín) para dar monedas a compañeros (multiplayer) y depósito final TRABAJO.
- **9 salones + 1 salón de administración** (con cámaras).
- **Planta 1:** área SAE (misiones — económicas) + habitación de preguntas + área de
  descanso (mesas).
- **Misiones económicas del SAE:** se obtienen en primer piso (planta 1) y se completan
  durante el trayecto del Nivel 2 o del Nivel 3 (si es posible).
- **EVA** (solo Nivel 1): app del móvil donde presentas tu idea — en Nivel 2/3 la app
  responde *"Ya es demasiado tarde para el ingreso de alumnos"*.
- **Nivel 2 + stun:** consumible incapacitador para incapacitar al guardia por 5-10 s.
- **Manivela del sueño — SOLO NIVEL 1:** círculo en el móvil — mantén click para recargarlo;
  si se acaba → te duermes → fallas. Pantalla oscurece progresivamente en los bordes.
- **Skill check circular (Nivel 3):** barra circular estilo DBD (generador) que se
  llena mientras se activa la computadora → computadora lista = 1/7.
- **Reloj del instituto:** contador visible en esquina; timbre cada hora; rondas de
  limpieza/sistemas nocturnas; cierre de las salidas a la hora límite de la noche.
- **Mecánica del soplón:** posibilidad de ser ofrecido para delatar a un compañero al
  ser atrapado; elegir a quién vender ("No esperaba que fueras tan soplón"); tu amigo
  cambia de escondite → el enemigo patrulla cerca.
- **IA y chat privado:** Claude — solo dispones de tokens (4, +2 con consumible = máx 6);
  sin conexión Wi-Fi no es un problema. Alternativa: pedir respuestas 1 a 1 por chat privado.
- **Sonido vs. vibración y troleos:** modo sonido = notificaciones abajo-derecha + sonido;
  modo vibración = sin ventana + sin sonido; stickers con audio para atrapar a un amigo.
- **Alertas trampa y distracciones:** mensajes falsos con contexto ("Puertas del
  estacionamiento abiertas por revisión"); dejar el móvil en un escondite y pedir a un
  compañero que lo llame; objetos tirables (borradores) o agua derramada.
- **Gestión de móviles:** IA/linterna/chat consumen batería; cables cargadores en puntos;
  recoger móviles de compañeros; alternar con botón o soltar; cada móvil identifica
  por color de pantalla + cosmetics del dueño.
- **Modo espectador "Booo":** ver sin filtro oscuro; sonido "Booo" para avisar;
  ghost follower — fantasmas siguen al espectador (guardias no los ven).
- **Sala de castigo (detención):** ventanas emergentes "No haré trampa" — escribir "no
  trampa" 100 veces para salir; un compañero puede rescatarte.
- **La chica (NPC ambiental):** si te encuentras, te mantiene cautivado con preguntas;
  no puedes moverte hasta que la conversación termina; linterna (estilo DBD, 2-3 usos)
  apuntada a la chica la deja aturdida — también stunuea a guardias si apuntas a ellos.
- **Skin del guardia (player-controlled):** skin diferente + personalizable con cosmetics
  de tienda para diferenciarlo de los estudiantes.
- **DECISIÓN TRAS EL EXAMEN:** aprobar limpio → salir seguro (spectator) o quedarse a
  ayudar — quedarse + escapar con el grupo = bono extra (+80); quedarse + atrapado → 0 + castigation.

---

## 7. Referencias
- [README principal](README.md) — visión, fases y Scrum.
- [`tests/proyecto_prueba_G/README.md`](tests/proyecto_prueba_G/README.md) — detalle MVP.
- [`tests/proyecto_prueba_G/sprites/README.md`](tests/proyecto_prueba_G/sprites/README.md) — sprites.
- Arte de inspiración: `ideas/` (referencias, no canonizadas).

## 8. Nivel 1 — apartado final

Propuesta (2026-12): el primer nivel de **El Sustitutorio** es la primera fase
de juego — menú → lobby → exploración → examen → pago → lobby.

### Fase A — Escenario exterior (cenital)

- Todos aparecen **fuera del instituto**, en **vista cenital**.
- Hay que caminar hasta el **salón de examen** (aleatorio, misma para todos).
- Exploración de consumibles secretos — **~30 segundos** antes del examen
  (poco — casi nada; lo más común es el consumible Claude +2 tokens IA).
- Si llegas tarde → se reducen los puntos (**-10% por 5 s tarde, máx -50%**).

### Fase B — Examen en primera persona (FNAF 2)

- **2 exámenes:** 1 obligatorio + 1 bonus (el bonus paga la bonificación final).
- **10 preguntas** · **3 minutos** · **4 tokens de IA** (Claude) por defecto (+2 con consumible = máx 6).
- **Nota mínima para aprobar: 13/20** (65%). Con menos → desapruebas.
- **Problemas muy difíciles tipo admisión** — forzar el riesgo de copiar.
- Si resolvés 2 preguntas muy rápido → **el profesor vigila tu fila desde el borde de la pantalla**.
- **Vista primera persona** cuando estás **sentado** en el aula.
- En vez de cámaras, se ve **el móvil** — la pantalla del móvil es la vista.
- **Manivela del sueño (estilo FNAF 2):**
  - Hay un **círculo en la parte del móvil** — manteniendo el click se recarga.
  - Si el círculo se acaba → **te duermes** → fallas.
  - La pantalla **se oscurece progresivamente en los bordes** (vignette): cada
    vez que el círculo baja, los bordes se vuelven más oscuros poco a poco.
- **NPC Guillermo** justo detrás: frases graciosas y a veces gira la respuesta.
- Si tarde: -10% por 5 s tarde.
- Mascota (item de tienda — default Claude) — aparece en pantalla durante el examen.
- **EVA (solo Nivel 1):** app del móvil donde presentas tu idea — en Nivel 2/3 la
  app responde *"Ya es demasiado tarde para el ingreso de alumnos"*.
- **Decision tras el examen:** aprobar limpio → salir seguro (spectator) O quedarse a ayudar
  — quedarse + escapar con el grupo = bono extra (+80); quedarse + atrapado → 0 pts + sala de castigo.

### Fase C — Después del examen

- Explorar un poco + salir. Pocos items en esta fase (casi nada).
- Si **desapruebas** o te atrapan haciendo trampa → desapareces como **espectador** de los demás.
- **Decisión (solo si aprobaste limpio):** quedarse a ayudar (bono +80 al escapar con el grupo)
  o salir seguro como espectador. Quedarte + ser atrapado → 0 + `sala de castigo`.

### Fase D — Pago final y retorno al lobby

- **Phone screen** en la app **Nope** (parodia de Yape/Plín) con "TRABAJO" — motivo
  (aprobado/aprobado bonus/etc.).
- Tras aceptar → **todos vuelven al lobby**. Para irse — todos deben estar fuera y en el lobby.
- En el lobby se puede comprar en la tienda.

### Edificio

- 2 pisos de estacionamiento + 11 hacia arriba (13). No todos los pisos se usan.
- Cada piso: pasillos, acceso a baños, posibles apariciones de consumibles.
- **9 salones + 1 salón de administración** (con cámaras, etc.).
- **Planta 1:** sin salones — área SAE (misiones económicas) + habitación para preguntas + área con mesas.
- **Salones en pisos 2+** (no en piso 1). Las **máquinas expendedoras** viven en salones/pasillos (pisos 2+).

### Economía

- Dinero inicial: **100** (configurable) · +50 por ronda.
- Deuda en rojo (si lo no alcanza).
- Monedas: aparecen en **salones aleatorios** (pisos 2+, nunca en piso 1) —
  cantidad **2-3** por partida (valor aleatorio: 6$, 13$, 25$, etc.) — máquinas
  expendedoras → consumibles.
- **App de pago = Nope** (parodia de Yape/Plín) — depósito final TRABAJO +
  envío de monedas a compañeros (multiplayer).

### Valores por defecto del Nivel 1

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Tiempo de exploración           | 30 s              |
| Penalización por llegar tarde   | -10% por 5 s (máx -50%) |
| Tiempo por examen               | 3 minutos         |
| Preguntas por examen            | 10                |
| Tokens de IA                    | 4 (máx. 6 con Claude consumible) |
| Nota mínima para aprobar          | 13/20                  |
| Batería por pregunta            | 2%                |
| Consumibles máx. por partida    | 2                 |
| Máx. jugadores                  | 4                 |
| Dinero inicial                  | 100               |
| Monedas por partida             | 2-3 (6$-25$)      |
| Batería del móvil al inicio     | 100%              |
| Latencia mínima entre consultas | configurable      |

### Qué NO va en Nivel 1 (diferido)

- Multijugador/lobby (Sprint 5-6)
- Tienda, accesorios, ropa y habilidades pasivas (las tienda y habilidades pasivas
  corresponden a Nivel 2+)
- Roles secretos (misiones Among Us) — mapa completo de roles posterior
- IA profunda de NPCs (solo roster estático)
- EVA expirado (vuelve en Nivel 1 únicamente)
- Sala de castigo / castigation (solo Nivel 3)
- Nivel 3 sala de castigo (solo Nivel 1 y 3)
- Ghost follower / Booo / soplón (Nivel 2+)

### Checklist Nivel 1

- [ ] Escenario exterior (cenital, fuera del instituto)
- [ ] Salón de examen random pero idéntico para todos
- [ ] Exploración pre-examen (~30 s) — consumibles
- [ ] Penalización por llegar tarde (-10% / 5 s, máx -50%)
- [ ] Primera persona al sentarse (móvil como vista)
- [ ] Manivela del sueño (círculo que se recarga con click; vignette)
- [ ] Examen obligatorio + bonus (10 preguntas + 4 tokens de IA/Claude, máx 6; nota mín 13/20)
- [ ] Guillermo — frases graciosas + respuesta a veces
- [ ] Penalización de examen por retraso
- [ ] EVA — solo Nivel 1 (app de idea; expira en Nivel 2/3)
- [ ] Phone screen "TRABAJO" + motivo (app Nope)
- [ ] Volver al lobby — todos fuera y en el lobby para salir
- [ ] Espectador si desapruebas / atrapan
- [ ] 4 NPCs: Guillermo / Makyo / Xiomara / Erick · slots 1-5 con colores únicos · mascot (item de tienda, default Claude)
- [ ] Max 4 jugadores
- [ ] README de Nivel 1 + concept

---

## 9. Nivel 2 — cambio de nota en computadora

**Objetivo:** cambiar la **nota del examen** en una computadora. Cada jugador tiene
una **computadora** en una ubicación **aleatoria** (la ubicación es conocida por el
jugador). Debe **acceder con minijuegos** y cambiar la nota.

### Fase A — Entrada (creativas)

- **Saltar un muro** — habilidad **"Salto de muro"** (tienda) + consumible (cuerda).
- **Ventana rota / techo** — habilidad **"Escalada"** (tienda) o consumible (escalera).
- **Puerta rota / ventilación** — habilidad **"Acceso forzoso"** o consumible **"Clavado"** + linterna.
- **Artefacto/robot de auto-salto** — consumible **"Pico de techo"** (lanzador/visera).

### Fase B — Infiltración

- **Guardia patrulla** (si se mantiene en Nivel 1, también actúa aquí) — sigilo.
- **Stun del guardia:** consumible **"Incapacitador"** (flash/flecha) — incapacita
  al guardia por **5-10 s** → escapar más fácilmente.
- **Habitantes del edificio** (profesores/conserjes por la noche) patrullan con
  **rutas aleatorias** — evitarlos.
- **Visión reducida:** al ocultarse, pantalla oscurece dejando círculo central difuminado.
- **Cable de carga:** cables en puntos del mapa recargan el móvil (batería-linterna).
- **EVA expirado** — si presentas tu idea: *"Ya es demasiado tarde para el ingreso de alumnos"*.

### Fase B2 — Catch mechanics (estilo DBD)

- **1ª captura → confinado** (encerrado / mini-ronda — compañeros pueden rescatar).
- **2ª captura → confinado.**
- **3ª captura → pierdes** → **opción "aplicar para ser guardia"** en Nivel 3
  (contexto: como no aprobaste, decides aplicar — si te aceptan, te conviertes en guardia).

### Fase C — Misiones económicas del SAE

- **Obtener** en SAE (planta 1 — primera habitación).
- **Completar** durante el trayecto del Nivel 2 (o Nivel 3 si es posible).
- Ejemplos: recolectar $25 en monedas (salones aleatorios), comprar un consumible en
  la expendedora, llegar a $150 de dinero, escapar sin ser detectado.
- Cada misión completada **paga un bono** (dinero/monedas adicionales).

### Valores por defecto del Nivel 2

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Monedas por partida             | 2-3 (6$-25$)       |
| Salones aleatorios              | Pisos 2+ (nunca piso 1) |
| Stun / usos por partida          | 2-3               |
| Misiones económicas del SAE     | 3-4               |
| Tiempo patrulla (guardia)       | medio (random)    |

---

## 10. Nivel 3 — skill check circular → escape

### Objetivo y mecánica

- **Objetivo:** completar **7 computadoras** en el mapa — cuando se completen las 7,
  **la puerta principal se abre** y se puede **escapar** del edificio.
- **Skill check circular tipo Dead by Daylight** — cada computadora requiere activarlo
  con skill check circular: una barra se llena mientras se activa la computadora.
  Al completarse → computadora lista → **1/7**.
- **Manivela del sueño NO aplica** (solo Nivel 1).
- **EVA expirado** — mismo mensaje que Nivel 2.

### Fase A — Enemigos

- **Guardia de la puerta** — patrullando, persiguiendo, buscando.
- **Otros guardias de seguridad** — rutas aleatorias.
- **Guardia de redención** — si fuiste capturado y aceptaste para ser guardia en Nivel 2,
  eres guardia (plaza: capturar a los jugadores).
- **Cámaras** — visibles como mapa; habilidad **"Desactivar"** (tienda) para anular una.

### Fase B — Catch mechanics + mini-rondas

- **1ª captura → mini-ronda** en ciertos puntos del mapa (cualquier piso) — recibiendo la
  atención de cualquier guardia del mapa. Los compañeros pueden rescatar.
- **2ª captura → mini-ronda.**
- **3ª captura → pierdes definitivamente** — espectador para el final.

### Fase C — Redención — guardias (post-Nivel 2)

- **Si perdiste en Nivel 2** (3ª captura) → opción **"aplicar para ser guardia?"** (el
  contexto: como no aprobaste, decides aplicar).
- Si eres aceptado → **serás guardia en Nivel 3** (plaza: capturar a los jugadores).
- **Si al final ganan los guardias** → los guardianes ganan dinero por su pago, por
  cumplir esa labor — **menor que ganar como estudiante** — es la redención para los
  que pierden en el segundo nivel.

### Fase D — Escape

- El nivel termina al completar las 7 computadoras → puerta principal se abre → escapar.
- Misiones del SAE pendientes se completan aquí.
- Bonus de dinero por las misiones del SAE completadas.

### Valores por defecto del Nivel 3

| Parámetro                       | Valor por defecto |
| ------------------------------- | ----------------- |
| Computadoras a completar        | 7                 |
| Monedas por partida             | 2-3 (6$-25$)       |
| Stun / usos por partida         | 2-3               |
| Misiones del SAE pendientes     | 1-3               |
| 3ª captura                      | derrota definitiva → espectador |

### Checklist Nivel 3

- [ ] 7 computadoras completadas (skill check circular)
- [ ] Puerta principal abierta
- [ ] Escape exitoso del edificio
- [ ] Guardia de la puerta + seguridad patrullando
- [ ] Mini-ronda en puntos del mapa (1ª/2ª captura)
- [ ] Redención — guardias (si perdido en Nivel 2)
- [ ] Bonus de dinero por misiones SAE
