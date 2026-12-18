# CONTEXTO — Briefing del proyecto (para la IA y el equipo)

> **Cómo usarlo:** copiá este documento y pasáselo a la IA (o a cualquier
> compañero) **antes** de empezar. Es el documento maestro: lo que está aquí es
> lo **vigente**.
>
> **Actualizado: 18/12/2026** con la historia acordada en la reunión del grupo.
> La versión anterior (infiltración para cambiar la nota, escape estilo DBD con
> 7 computadoras, multijugador de 4, etc.) **ya no es la vigente**. No se borró:
> está guardada en [`ideas/anterior/CONTEXTO-anterior.md`](ideas/anterior/CONTEXTO-anterior.md)
> por si se quiere rescatar alguna idea.

---

## 1. Qué es

**El Sustitutorio** — juego 2D de terror escolar (sigilo + supervivencia) en la
institución **IDT** (_Institución de Desarrollo y Tecnología_, nombre ficticio).

- **Plataforma:** PC (Windows/Mac/Linux)
- **Motor:** Godot **4.8 stable** (versión "Standard", no .NET), 2D
- **Estilo visual:** pixel art, estética synthwave (rosa/morado, ver el Canva)
- **Protagonista:** **Makyo** (el personaje que controla el jugador)
- **Tono:** escolar, silencioso y tenso; el examen, el plagio, el celular/IA y
  las pesadillas de la noche.

---

## 2. La historia completa

1. **Nivel 1 — El examen (sustitutorio).** Makyo está dando su examen. El
   profesor está al frente vigilándolo. Tiene que plagiar con el celular sin que
   lo descubran y sin quedarse dormido.
2. **Transición — cinemática.** Makyo se levanta y la vista cambia a **desde
   arriba (estilo Pokémon)**. Camina hacia la salida. Antes de salir, el profesor
   le dice que tiene que **dejar su examen en el 4.º piso**. Están en el
   **piso 10**.
3. **Nivel 2 — Las escaleras.** Los ascensores no sirven: Makyo baja por las
   **escaleras de emergencia del piso 10 al 4** y en el trayecto lo **persiguen
   pesadillas**. Termina cuando entrega el examen.
4. **Exploración libre por los salones.** Después de entregar el examen, Makyo
   puede recorrer los salones (vista desde arriba) y **recoger ítems**:
   bolígrafos, papeles y objetos importantes. Aquí también se encuentra y habla
   con sus compañeros (ver § 5).
5. **Nivel 3 — Atrapado de noche.** Por entregar tarde y quedarse vagando, cuando
   quiere salir **la puerta está cerrada: son las 12 de la noche**. Los
   profesores se fueron y lo dejaron solo. Tiene que **sobrevivir toda la noche**
   contra las **pesadillas** y un **enemigo tipo espectro**. **Claude** (la
   mascota/acompañante) lo guía.

---

## 3. Vistas (cámara) por parte del juego

| Parte | Vista | Cámara |
|---|---|---|
| Nivel 1: examen | **Desde atrás del jugador**: se ve a Makyo de espaldas, su examen, y al profesor al frente | Fija |
| Nivel 1: usar el celular | **Primera persona**, la pantalla del celular (estilo FNAF) | Fija |
| Transición: caminar a la salida | **Desde arriba** (estilo Pokémon) | Sigue al jugador |
| Nivel 2: escaleras | **Lateral (de costado) y alejada**: se ve toda la escalera en zigzag y a Makyo bajando | Fija |
| Exploración de salones | **Desde arriba**: se ve cómo entra a los salones | Sigue al jugador |
| Nivel 3: la noche | **Desde arriba** | Sigue al jugador |
| Nivel 3: esconderse / consultar a Claude | **Cambio repentino de vista**: se ve a Makyo y a **Claude en grande**, como una cinemática **interactiva** donde Claude lo guía | Fija |

---

## 4. Niveles en detalle

### 4.1 Nivel 1 — El examen

- **Manivela del sueño (estilo FNAF 2), solo en el Nivel 1:** hay un círculo en
  la parte del celular; **manteniendo el clic se recarga**. Si no se recarga, la
  pantalla **se oscurece de arriba hacia abajo / desde los bordes** y se apaga:
  **te dormiste y pierdes**.
- **Celular = plagio:** usar el celular para pedirle respuestas a la IA ayuda,
  pero si el profesor te ve, te descubren.
- **El profesor vigila:** si resolvés preguntas demasiado rápido, sospecha y
  vigila tu fila.
- **2 exámenes:** 1 obligatorio + 1 bonus (el bonus da una bonificación).
- **Valores de referencia (configurables):** 10 preguntas por examen ·
  3 minutos · 4 usos de IA · nota mínima 13/20.
- **Guillermo** se sienta cerca (detrás) y suelta chistes raros; a veces ayuda.

### 4.2 Nivel 2 — Las escaleras (piso 10 → piso 4)

- Vista lateral fija con la escalera en zigzag completa en pantalla.
- Las **pesadillas** persiguen a Makyo mientras baja.
- **Mecánica principal: por definir** (ver § 7).
- Termina al **entregar el examen en el 4.º piso**.

### 4.3 Exploración de salones

- Vista desde arriba, recorrer salones y pasillos.
- **Recoger ítems** (bolígrafo, papeles, objetos importantes) que sirven después.
- Hablar con los compañeros; **uno te puede acompañar**.

### 4.4 Nivel 3 — Sobrevivir la noche

- La salida está cerrada (12:00 a. m.). Objetivo: **sobrevivir hasta el final de
  la noche**.
- **Enemigos:** las pesadillas + un **espectro**.
- **Esconderse** de las pesadillas activa el cambio de vista con Claude (§ 3).
- **Claude guía** al jugador (pistas, a dónde ir, cuándo salir del escondite).

---

## 5. Personajes

| Personaje | Rol en la historia | Personalidad |
|---|---|---|
| **Makyo** | **Protagonista** (el que controla el jugador) | — |
| **Guillermo** | Compañero; aparece en el examen (Nivel 1) | Hace **chistes medio raros**, pero **a veces te ayuda** |
| **Xiomara** | Compañera | Chica de **modas** e **influencer** |
| **Selene** | Compañera | **Seria**, un poco **científica** |
| **Erick** | Compañero que te puede ayudar | **Va a tener un papel muy importante** en la historia (por definir) |
| **Claude** | Mascota / **acompañante** que te sigue en todas las misiones y te guía | — |
| **El profesor** | Vigila el examen y te manda al 4.º piso | — |
| **Pesadillas** y **espectro** | Enemigos de los niveles 2 y 3 | — |

- En el **Nivel 1** aparece al menos uno de los compañeros (Guillermo).
- Desde el **Nivel 2 / exploración** aparecen todos por los salones y pasillos;
  se puede **hablar con ellos** y **uno puede acompañarte**.
- Sprites listos en `proyecto/assets/characters/` (falta el de **Selene**).

---

## 6. Inspiraciones

- **FNAF:** manivela del sueño, celular en primera persona, cámara fija.
- **Pokémon:** vista desde arriba para caminar y explorar.
- **Dead by Daylight / Among Us / Monochrome:** referencias de ambiente y
  persecución (del Canva).

---

## 7. Pendiente de decidir (el grupo)

- [ ] **Mecánica principal del Nivel 2** (escaleras con pesadillas).
- [ ] **Papel exacto de Erick** en la historia.
- [ ] **Nombre del juego:** El Sustitutorio / Sustiroom / Vigilia.
- [ ] **Sprite de Selene** (todavía no existe).
- [ ] **Economía y tienda:** en Discord se dijo que la prioridad era "el primer
      nivel y el sistema de economía con la tienda". ¿Sigue en la historia?
- [ ] **Multijugador:** la versión anterior lo tenía (hasta 4). ¿Se deja para
      después o se descarta?
- [ ] **Ítems de la exploración** y para qué sirve cada uno.
- [ ] **Nombre y diseño de la mascota:** "Claude" y su diseño se basan en la
      mascota oficial de Claude Code (Anthropic). Para clase no hay problema; si
      se publica en itch.io, conviene cambiarlo.

---

## 8. Prioridad actual

Según lo acordado: **primero el Nivel 1** (examen, celular, manivela, profesor
vigilando). Cada uno trabaja en **su propia rama** de GitHub y se une a `main`
cuando el grupo lo aprueba.
