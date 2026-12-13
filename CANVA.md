# CANVA — El Sustitutorio (slide deck de organización)

> Documento organizativo pensado para **poner en slides** uno a uno.
> Cada slide tiene: título, contenido exacto, visual recomendado y notas.
> Úsalo como guía visual para presentarlo en el fan o en la planning.

---

## Slide 1 — Portada

**Título:** IDT — "El Sustitutorio"
**Subtítulo:** Un juego de terror escolar 2D
**Visual:** portado de `ideas/image-1.png` + tagline
**Notas:** el nombre IDT = Institución de Desarrollo y Tecnología (ficticio).

---

## Slide 2 — Qué es y qué queremos lograr

| Qué | Qué |
|-----|-----|
| **Concepto** | Terror escolar: exámenes, sigilo, celular/IA |
| **Nivel 1** | Primera persona FNAF → cenital Among Us |
| **Hito 1** | Prototipo FNAF + 2 exámenes + Guillermo |
| **Hito 2** | Monedas, app de pago, tienda, lobby |

**Visual:** diagrama de flujo (Slide 3)

---

## Slide 3 — Flujo de la partida (diagrama)

```
   [Menú]
      |
      v
  [¿Solo / Multiplayer?]
      |
   +---+---+
   |       |
  [Solo]  [Lobby + 4-6 jugadores]
   |       |
   +---+---+
      |
      v
   [NIVEL 1 — FNAF]
    Móvil como vista
    Manivela del sueño
    Guillermo behind you
      |
      v
   [Examen obligatorio]  ---> éxito --->  [Vista cenital / Among Us]
      |
   [Fallo: apagado total]
      |
      v
   [Fallaste — dormir / quitar el MVP]
```

---

## Slide 4 — Nivel 1: detalle

**Fase A (primera persona FNAF):**
- Móvil como vista (en vez de cámaras)
- Manivela del sueño: pantalla se oscurece de arriba a abajo → si se apaga TOTALMENTE → falla
- NPC Guillermo (frases graciosas + da la respuesta a veces)

**Fase B (vista cenital Among Us):**
- Al salir del examen → cenital
- Próximo examen → primera persona otra vez
- Al bajar la escalera → la vista se adapta

---

## Slide 5 — El edificio (13 pisos)

```
   PISO 11  [  ]   9 salones + 1 admin
   PISO 10  [  ]
   PISO  9  [  ]
   ...
   PISO  1  [ SAE ] [preg] [desc]
   -----
   PARKING 2  [  ]
   PARKING 1  [  ]
```

- **2 pisos de estacionamiento** + **11 hacia arriba** (13 totales)
- **Planta 1:** área SAE (misiones) + habitación de preguntas + área con mesas para descansar (sin salones)
- **Salón de administración:** con cámaras, etc.
- **9 salones** distribuidos en los pisos para buscar monedas

---

## Slide 6 — Exámenes

| | Examen 1 (Obligatorio) | Examen 2 (Bonus) |
|--|----------------------|-------------------|
| Vista | Primera persona (FNAF) | Primera persona (FNAF) |
| Mando | Manivela del sueño + móvil | Manivela del sueño + móvil |
| Bonus | No | Sí — más dinero al final |
| NPC | Guillermo (frases graciosas) | Guillermo (frases graciosas) |

**Nota:** son los **2 exámenes** de la partida. El bonus = bonificación final.

---

## Slide 7 — Modo solo: NPC roster

| NPC | Personalidad |
|-----|--------------|
| **Guillermo** (siempre) | En el examen — frases graciosas + ayuda |
| **Makyo** | Se nota que no sabe |
| **Xiomara** | Alterada / agitada |
| **Erick** | Durmiendo |

> **En Nivel 1 no importa la IA** de estos NPCs ni sus notas — solo le importa la nota del jugador.

---

## Slide 8 — Economía

| Fuente | Cómo |
|--------|------|
| Dinero inicial | Al inicio de la partida (un monto alto) |
| +50 por ronda | Cada ronda exitosa da +50 |
| Deuda en rojo | Si al final no tienes dinero — la deuda se muestra en rojo |
| Monedas | Encontradas por la partida (salones, SAE, etc.) |
| +Bonus final | Sacar el Examen 2 (bonus) da la bonificación final |

---

## Slide 9 — Monedas → Máquinas → App de pago

```
[Monedas por la partida]
      |
      v
[Máquinas expendedoras]
      |
      v
[Consumibles: correr + IA sin WiFi]
      |
      v
[App de pago tipo "Ape"] ---> [Compañeros (multiplayer)]
```

---

## Slide 10 — Menú y lobby

- Estilo **Among Us**: esperas a los compañeros antes de empezar
- **Solo** (1 + NPCs) vs **Multiplayer** (desde 4 jugadores, máx 6)
- El menú arranca el Nivel 1 por defecto

---

## Slide 11 — Tienda y NPC roster

| Ítem | Cómo |
|------|------|
| Accesorios (ropa/casquetas) | Comprar con dinero |
| Ropa descuidada por defecto | Look "normal" forzado |
| Habilidades pasivas | Comprar con dinero |
| Mascota/fantasma con decoración | Visible, se sabe cuándo te miran |

---

## Slide 12 — Misiones (por partida)

| # | Misión | Forma |
|---|--------|-------|
| 1 | Revelar 2 exámenes | En el edificio |
| 2 | Encontrar un objeto en un salón | En los salones |
| 3 | Evitar un NPC sin ser visto | Pasillos / SAE |
| 4 | Completar antes de que la manivela se apague | FNAF |

---

## Slide 13 — Inspiraciones (otras ideas)

- **Among Us** — lobby, misiones, roles secretos, NPCs solo
- **FNAF** — vista primera persona, pantalla, supervivencia
- **Dead by Daylight** — tensión, sigilo, persecución
- **Puppetmaster / manivela** — mecanismo de la manivela del sueño
- **Hitman** — disfraz, sigilo, evitar ser descubierto
- **Dead Space / supervivencia escolar** — presión por aprobar

---

## Slide 14 — Estructura de carpetas

```
IDT_PROYECTO/
├── README.md           # visión y flujo completo
├── JUEGO_PLAN.md       # Plan de concepto y organización (Nivel 1)
├── CONTEXTO.md         # Briefing para la IA + equipo
├── CANVA.md            # Este deck
├── proyecto/           # Base de aprendizaje Godot 4.8
├── tests/proyecto_prueba_G/  # MVP (main.tscn stub — mvp.tscn real)
├── ideas/              # arte de inspiración
└── NOTOCAR/            # tablero web (separado)
```

---

## Slide 15 — Scrum por sprints (1 semana)

| Sprint | Objetivo |
|--------|----------|
| 1 | Base + MVP corriente — ya hechos |
| 2 | Nivel 1 FNAF (móvil + manivela) |
| 3 | Exámenes (obligatorio + bonus) + Guillermo |
| 4 | Vista cenital + salón básico |
| 5 | Multijugador (Host/Cliente) |
| 6 | Monedas + expendedoras + SAE |
| 7 | Tienda + app de pago "Ape" |
| 8 | Pulido, balance, sonidos |

---

## Slide 16 — Quién hace qué (roles)

| Rol | Nombre | Qué |
|-----|--------|-----|
| Diseño / Narrativa | ___ | Historia, niveles, roles, personajes |
| Código / Godot | ___ | Escenas, scripts, economy, menú |
| Arte | ___ | Sprites, UI, icons |
| Audio | ___ | Sonido, ambiente, música |
| UI / Menú | ___ | Among Us menu, lobby, HUD |
| Docs / Marketing | ___ | README, CANVA, itch.io |

---

## Slide 17 — Pendiente / por definir

- Mecánica exacta de la manivela
- Si guardia + ID sigue en Nivel 1
- Monedas: en salones o en pisos generales
- App "Ape": Yape/Plin o solo flavor
- Nombres de los roles del equipo (Slide 16)
- Máximo de jugadores (foco: desde 4)
- Estado del MVP (main.tscn stub — mvp.tscn lista)

---

## Slide 18 — Próximos pasos

1. **Fase 1 (Nivel 1)** — FNAF + manivela + 2 exámenes + Guillermo
2. **Fase 2** — Vista cenital + salón + monedas + máquinas expendedoras
3. **Fase 3** — Menú Among Us + lobby + multiplayer (4-6 jugadores)
4. **Fase 4** — Tienda + app de pago + pulido

---

> **Nota:** este deck es una base — los slides se juntan (uno por slide, en
> PowerPoint/Google Slides). Ajustar textos y orden con el equipo.
