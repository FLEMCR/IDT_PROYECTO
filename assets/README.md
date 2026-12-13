# Assets — El Sustitutorio

Pixel-art arcade synthwave, estilo Among Us / Inmortal Trust — Guillermo = style reference.
Director de arte: es un juego de 4 jugadores donde el profesor es una IA; los jugadores usan
assets pixel-art 16-bit con contraste de neons sobre fondos oscuros.

**Total: 111 PNGs** —
- ✅ characters (24) — 3 skins + 3 outfit variants + roster + mascotas (perro/gato) + la-chica (x2)
- ✅ characters walk sheets (16) — 4-frame horizontal strips para animar en Godot (+ 1 bob sheet para el ghost)
- ✅ items (42) — 19 base + 18 clothing/accesorios + 5 furniture/EVA + 3 mapas adicionales
- ✅ maps (+sala-examen-noche) — exterior-cenital + exterior-tarde (dusk, Nivel 1) · edificio-noche (Nivel 2/3) · sala-examen · sala-computadora · sala-sistemas · puerta-principal · edificio-cenital · sala-sae (planta 1, misiones SAE)
- ✅ hud (13) — barra-tension · bateria · reloj · progreso-plagio · sospecha · alerta · monedas · tokens + celular-{orange,pink,blue,green,purple}
- ✅ screens (4) — menu · lobby (interior de tienda) · tienda (REGEN — 9 items + 4 side tabs) · espectador (ghost follower)

---

## Characters — sprites (single standing pose, 3/4 top-down)

| Archivo | Personaje | Detalles |
|---------|-----------|----------|
| `player-default.png` | Player (default) | Camisa blanca, pantalón drill oscuro, zapatillas blancas |
| `player-skin-light.png` | Player (skin light) | Skin clara, pelo rubio despeinado |
| `player-skin-dark.png` | Player (skin dark) | Piel marrón oscura, cabello negro corto |
| `player-gorra.png` | Player (gorra) | Player + gorra |
| `player-mochila.png` | Player (mochila) | Player + mochila |
| `player-funda.png` | Player (funda) | Player + funda de móvil gradient (pink→blue→green) |
| `makyo.png` | Makyo (slot 2 🩷) | Polo negro, pantalón holgado negro, sneaks blancos; skin crema, piel limpia |
| `xiomara.png` | Xiomara (slot 3 🟦) | Polo azul navy, jeans light-denim con rodilleras, sneaks blancos; piel blanca/fair, cabello casi negro wavy |
| `erick.png` | Erick (slot 4 🟩) | Chaqueta de cuero negro, polo blanco, pantalón drill oscuro; skin marrón media, cabello corto |
| `guillermo.png` | Guillermo (slot 5 🟪 NPC) | Polo flannel marrón-anaranjado, pantalones marrón, botas marrón; skin blanca, cola fina rojiza |
| `la-chica.png` | La chica (NPC) | Rubia, dress rojo fitted + collar white, stockings negras, zapatos tacón negros, clutch negro; skin white/fair |
| `la-chica-stunned.png` | La chica (stun) | Reutiliza la chica + beam de linterna de arriba + dizzy spiral — estado stun (DBD) |
| `teacher-1.png` | Teacher 1 (elegante) | Traje gris oscuro, camisa blanca, corbata roja, anteojos, carnet; elegante |
| `teacher-2.png` | Teacher 2 (joven) | Camisa khaki, jeans navy, anteojos simples, expression amable |
| `guard.png` | Guard (edificio) | Uniform navy + chaleco hi-vis amarillo, pantalones cargo, botas negras, gorra navy, porra |
| `mascota-claude.png` | Claude (ghost default) | Fantasma pequeño amarillo con glow y ojos negros |
| `mascota-perro.png` | Mascota perro | Perro marrón con chest patch crema, collar azul, cola alzada |
| `mascota-gato.png` | Mascota gato | Gato negro con big eyes orange, big ears, cola larga |

## Characters — walk sheets (4-frame horizontal strips, 3/4 top-down)

| Archivo | Personaje | Frames |
|---------|-----------|--------|
| `player-walk.png` | Player default | 4 walking frames |
| `player-skin-light-walk.png` | Player (skin light) | 4 walking frames |
| `player-skin-dark-walk.png` | Player (skin dark) | 4 walking frames |
| `makyo-walk.png` | Makyo | 4 walking frames |
| `xiomara-walk.png` | Xiomara | 4 walking frames |
| `erick-walk.png` | Erick | 4 walking frames |
| `guillermo-walk.png` | Guillermo | 4 walking frames |
| `teacher-1-walk.png` | Teacher 1 | 4 walking frames |
| `teacher-2-walk.png` | Teacher 2 | 4 walking frames |
| `guard-walk.png` | Guard | 4 walking frames |
| `la-chica-walk.png` | La chica | 4 walking frames |
| `mascota-perro-walk.png` | Mascota perro | 4 walking frames |
| `mascota-gato-walk.png` | Mascota gato | 4 walking frames |
| `player-gorra-walk.png` | Player (gorra) | 4 walking frames |
| `player-mochila-walk.png` | Player (mochila) | 4 walking frames |
| `player-funda-walk.png` | Player (funda de móvil) | 4 walking frames |
| `mascota-claude-bob.png` | Mascota Claude (ghost) | 3-frame bob strip — floating high/mid/low |

> Mascota Claude (ghost) — sheet de bob (3 frames) en vez de caminar; se mueve con float/bob en Godot (FNAF-style ghost).

## Items (19)

| Archivo | Item |
|---------|------|
| `celular.png` | Celular |
| `carnet.png` | Carnet/ID |
| `plagio.png` | Plagio |
| `examen.png` | Examen |
| `lapicero.png` | Lapicero |
| `borrador.png` | Borrador |
| `bebida-energetica.png` | Bebida energética |
| `monedas.png` | Monedas apiladas |
| `consumible-claude.png` | Consumible Claude (+2 tokens) |
| `consumible-correr.png` | Consumible correr |
| `gorra.png` | Gorra |
| `mochila.png` | Mochila |
| `funda-movil.png` | Funda de móvil |
| `tono-llamada.png` | Tono de llamada |
| `camara.png` | Cámara (drone en Nivel 2/3) |
| `laser.png` | Láser (DBD stun — N2) |
| `linterna.png` | Linterna (DBD stun — N2) |
| `escalera.png` | Escalera (cambio de piso — N2/3) |
| `no-trampa.png` | Ticket "NO TRAMPA" + fingerprint (sala de castigo) |

## Maps (cenital)

| Archivo | Layout |
|---------|--------|
| `exterior-cenital.png` | Cenital exterior — Césped, camino, escuela, árboles, guardpost |
| `sala-examen.png` | 30 estudiantes + profesor + mesa con computadora |
| `sala-computadora.png` | Mismo layout + laptop en cada mesa |
| `sala-sistemas.png` | 2 server racks por lado, 7/7 skill check (amber arc + cursor), 2 side monitors, EXIT bottom-center |
| `puerta-principal.png` | Cyan EXIT door, metal panels, status lights, magenta EXIT sign, bollards |
| `edificio-cenital.png` | 2 plantas — 3 classrooms A/B/C + reception + bathrooms + computer lab + escalera + exterior stairs |

## HUD (13 icons)

8 utilidad: barra-tension · bateria · reloj · progreso-plagio · sospecha (amber eye) · alerta (red beacon) · monedas · tokens (magenta glow)
+ 5 celulares colore, mapping por player:
- celular-orange (Player 1) · celular-pink (Makyo) · celular-blue (Xiomara) · celular-green (Erick) · celular-purple (Guillermo NPC)

## Screens

- `menu.png` — Menú principal (EL SUSTITUTORIO synthwave + IDT silhouette + 3 arcade buttons)
- `lobby.png` — Lobby multiplayer (ESPERANDO JUGADORES + 4 slots + NPC Guillermo)
- `tienda.png` — Tienda (TIENDA + $100 balance + 6 item cards + COMPRAR)

---

## Notas de uso

- **Alpha transparency** — sprite/HUD PNGs tienen fondo transparente (keyizado por flood-fill from border, threshold 28).
- Las **walk sheets** son 4-frame horizontal strips, en row (no panel borders). Para grid de 4 en Godot:
  `SpriteSheet` node con `texture` = sheet, `hframes = 4`, animation `walk` (4 frames, loop, ~0.18 s/frame).
- Las **mapas** y **screens** NO tienen alpha — son full-screen PNGs 1408×768.
- La chica-stunned sigue con fondo blanco (beam de linterna se pierde con keying).

## Cuidado

- **No** mezclar assets N2/3 (sala-sistemas, puerta-principal, edificio) con N1 finos.
- Juegos de persecución/alarma (FNAF-style) — se añadirían como versioned filenames
  (p.ej. `teacher-1-alarma.png`) cuando el equipo lo pida.

## Ropa / accesorios (ropa — 18 icons)

- polos: polo-rojo · polo-blanco · polo-navy
- camisas: camisa-blanca · camisa-cuadros
- casacas: casaca-cuero · casaca-hoodie
- pantalones: pantalones-drill · pantalones-jeans · pantalones-cargo
- sweater: sweater-knit
- sombrero: sombrero (fedora brown)
- zapatos: zapatos-formales · zapatillas-blancas · zapatillas-rojas · botas-negras
- accesorios: cinta (belt) · corbata
- furniture: mesa-escritorio · planta-maceta · casillero · computadora
- EVA: eva-icon.png (white geometric EVA on electric-purple tile)
