# Assets — El Sustitutorio

Todos los assets del juego (Nivel 1 + shared), un folder por tipo, kebab-case en vez
del lenguaje hablado. Diseño pixel-art oscuro + neon magenta, estilo synthwave
(referencias: `ideas/image-1.png`, `ideas/image-2.png`).

**Incluye:** characters (jugadores + NPCs), items, maps (exterior + salones), HUD icons,
screens (menu / lobby / tienda).

**EXCLUYE (Nivel 2/3):** mapeo completo de edificio, barra de skill check, la sala de
sistemas, 7 computadoras, la puerta principal, puerta-altar... No los usamos en Nivel 1.

---

## Characters (estilo cenital 3/4 — personajes fuera del aula)

| Archivo | Personaje | Detalles de diseño |
|---------|-----------|---------------------|
| `player-default.png` | Player (default) | Causa blanca, pantalón drill oscuro, zapatillas blancas; skin media tono marrón |
| `player-skin-light.png` | Player (light) | Misma ropa, skin clara |
| `player-skin-dark.png` | Player (dark) | Misma ropa, piel marrón oscura |
| `makyo.png` | Makyo (slot 2 🩷) | Polo negro manga corta, pantalón holgado negro, cabello normal; piel con un par de granos |
| `xiomara.png` | Xiomara (slot 3 🟦) | Polo azul manga larga, cabello largo con pestañas, maquillaje, pantalón jeans estilado |
| `erick.png` | Erick (slot 4 🟩) | Chaqueta negra, polo blanco, pantalón drill oscuro; cabello corto, piel marrón |
| `guillermo.png` | Guillermo (slot 5 🟪 — NPC) | Blanco, cabello medio-largo con una cola fina (más largo que corto pero no super largo), marrón anaranjado rojizo; ropa de cuadraditos marrón-amarillento (estilo leñador) |
| `teacher-1.png` | Profesor (curso 1) | Elegante, traje gris, corbata, anteojos, carnet en el pecho |
| `teacher-2.png` | Profesor (curso 2) | Joven, chaqueta oscura/khaki, cara expresión amable, carnet en el pecho |
| `guard.png` | Guardia | Hombre negro alto, algo gordo, chaleco amarillo fosforescente, gorrita, carnet en el pecho |
| `mascota-claude.png` | Mascota (default = Claude 🟨) | Fantasma pequeño amarillo con glow |

> Los jugadores pueden cambiar su **skin** y su **ropa** en el lobby (comprable en tienda).

## Items (referencia: ideas/image-2.png)

| Archivo | Item |
|---------|------|
| `celular.png` | Celular (pantalla de IA / EVA / Nope) |
| `carnet.png` | Carnet / ID con photo en el pecho |
| `plagio.png` | Plagio — papel con letras borrosas |
| `examen.png` | Examen — papel con "EXAMEN" y nota en rojo |
| `lapicero.png` | Lapicero azul |
| `borrador.png` | Borrador / corrector |
| `bebida-energetica.png` | Bebida energética (placeholder en la mesa) |
| `monedas.png` | Monedas (apiladas) |
| `consumible-claude.png` | Consumible Claude — cápsulas IA (+2 tokens) |
| `consumible-correr.png` | Consumible correr más — bota energik |

## Maps (cenital top-down)

| Archivo | Vista | Layout |
|---------|-------|--------|
| `exterior-cenital.png` | Cenital — exterior del instituto | Césped, camino a la puerta principal, escuela, árboles, guardpost |
| `sala-examen.png` | Cenital — sala de examen | 30 estudiantes + profesor en el frente (mesas 3-por-fila en el lado del profesor), mesa del profesor con computadora, espaciado para moverse/escapar |
| `sala-computadora.png` | Cenital — sala de cómputo | Mismo layout + laptop en cada mesa |

## HUD (iconos pixel-art)

| Archivo | Función |
|---------|---------|
| `barra-tension.png` | Barra de tensión / estrés |
| `progreso-plagio.png` | Progreso de plagio |
| `sospecha.png` | Ojo / indicador de sospecha |
| `alerta.png` | Alerta / disparo (alarma) |
| `bateria.png` | Batería del celular |
| `reloj.png` | Reloj del instituto |
| `monedas.png` | Conteo de monedas |
| `tokens.png` | Tokens de IA |

## Screens (menu / lobby / tienda)

| Archivo | Pantalla |
|---------|---------|
| `menu.png` | Menú principal (Among Us-style) |
| `lobby.png` | Lobby multiplayer (Esperar / invitar) |
| `tienda.png` | Tienda (dinero → gorras, fundas, tonos, skins) |

## Estado (actual)

- ✅ characters (12) — player-default + skin-light/dark · makyo · xiomara · erick · guillermo · teacher-1 · teacher-2 · guard · mascota-claude · la-chica
- ✅ items (14) — celular · carnet · plagio · examen · lapicero · borrador · bebida-energetica · monedas · consumible-claude · consumible-correr · gorra · mochila · funda-movil · tono-llamada
- ✅ maps (3) — exterior-cenital · sala-examen (30 estudiantes) · sala-computadora (30 estudiantes + laptop)
- ✅ hud (12/13) — barra-tension · bateria · reloj · progreso-plagio · sospecha · alerta · monedas · tokens · celular-orange · celular-pink · celular-blue · celular-green
- ✅ screens (3) — menu · lobby · tienda
- ✅ hud (13) — celular-purple (Guillermo NPC) · celular-orange (Player 1) · pink (Makyo) · blue (Xiomara) · green (Erick)
- ✅ mascotas (3) — Claude default (amarillo) · perro · gato
- ✅ Nivel 2/3 — sala-sistemas (7/7 skill check amber arc + server racks) · edificio-cenital (3 classrooms A/B/C + reception + bathrooms + computer lab + escalera + reception) · puerta-principal (cyan EXIT door) · camara · laser
- ✅ outfit variants — player-gorra · player-mochila · player-funda (con funda de móvil)
- ✅ items adicionales — linterna (N2/3) · escalera (cambio de piso — N2/3) · no-trampa (ticket de castigo)

- ✅ characters (11) — player-default + skin-light/dark · makyo · xiomara · erick · guillermo · teacher-1 · teacher-2 · guard · mascota-claude
- ✅ items (10) — celular · carnet · plagio · examen · lapicero · borrador · bebida-energetica · monedas · consumible-claude · consumible-correr
- ⚠️ maps (3) — exterior-cenital ✅ · sala-examen ⚠️ (36 seats, spec = 30) · sala-computadora ⚠️ (idem)
- ✅ hud (3) — barra-tension · bateria · reloj
- ❌ hud (5 restan) — progreso-plagio · sospecha · alerta · monedas · tokens
- ❌ screens (3) — menu · lobby · tienda

## Cuidado

- **No** mezclar asset de Nivel 2/3 (skill check, la única puerta, 7 computadoras,
  sala de sistemas) — son assets N2/3, los dejamos aparte.
- Las cadenas de frames "corriendo/alerta" (FNAF, guardias en persecución) se
  añadirán como reemplaza (versioned filenames, p.ej. `teacher-1-alarma.png`)
  cuando el equipo lo quiera.
