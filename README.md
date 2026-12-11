<p align="center">
  <img src="ideas/image-1.png" alt="Portada del proyecto IDAT" width="280">
</p>

<h1 align="center">IDT_PROYECTO - Juego de terror escolar "IDAT"</h1>

<p align="center">
  <b>Un juego 2D de terror/sigilo sobre el instituto IDAT:</b>
  examenes, plagio, profesores que patrullan y la tentacion de usar el celular
  (y la IA) para aprobar. Hecho con <b>Godot</b> (2D).
</p>

---

## ¿Qué es este proyecto?

Un companero propuso un juego basado en nuestro instituto **IDAT**, con una
vibra de terror "real" relacionada con las clases y los examenes: la presion por
aprobar, el plagio, los profesores vigilando, las camaras y la idea de que,
si te descubren mirando el movil para pedir ayuda a la IA, te pillan.

La inspiracion visual/mecanica es parecida a ***Baldi's Basics***: un entorno
de escuela, persecucion y formas creativas de que "te descubran".

---

## Decisiones tecnicas (importantes)

| Decision | Eleccion | Por que? |
|----------|----------|-----------|
| Dimension | **2D** | El 3D es mucho mas dificil y lento de hacer para un grupo principiante. El 2D nos permite avanzar rapido y enfocarnos en la jugabilidad. |
| Motor | **Godot** (4.2, GDScript) | Gratis, open-source, un solo archivo, ideal para aprender. Mejor que Roblox (limitado a su plataforma) y mas practico que armar un `.exe` desde cero. |
| Formato | Juego de escritorio (`.exe`/app) | Godot exporta facil a Windows/Linux/Mac. Mas adelante se puede pensar en otras plataformas. |

> **Por que NO Roblox ni un `.exe` hecho a mano?** Roblox te encierra en su
> ecosistema y su propio lenguaje; un `.exe` desde cero (C++/Python) es demasiado
> para empezar. Godot nos da un motor real, gratis y exportable, sin complicarnos.

---

## Concepto e historia (idea del grupo)

El juego se divide en niveles, siguiendo esta historia propuesta:

1. **Nivel 1 - El plagio:** el jugador intenta aprobar haciendo plagio / copiando.
   Es la introduccion y ensena las mecanicas de sigilo.
2. **Nivel 2 - Entregar el examen al 6to piso (turno noche):** tras el primer
   reto, el jugador debe llevar su examen al 6to piso en el turno de noche.
3. **Los ascensores se malograron:** solo quedan las **escaleras de emergencia**.
   Ahi arranca de verdad el nivel 2: recorrido por las escaleras.
4. **El recorrido con pesadillas:** el trayecto esta lleno de pesadillas,
   profesores fantasma, camaras y sustos.

### Mecanicas clave (estilo *Baldi*)
- Te mueves por pasillos/aulas intentando no ser visto.
- **El profesor patrulla** y te descubre si te acercas demasiado.
- **Camaras de seguridad** que suman "sospecha" si te ven.
- **El celular / la IA:** puedes "usar el movil" para buscar o pedir ayuda a
  la IA, pero vas mas lento y te descubren **mas facil**. Es la tension central.
- Llevar el examen a la meta sin ser atrapado.

---

## Estructura del repositorio

```
IDT_PROYECTO/
├── README.md                  # Este archivo (guia general)
├── ideas/                      # Imagenes del proyecto (portada y conceptos)
│   ├── image-1.png             # Portada (se usa en este README)
│   ├── image-2.png
│   ├── image-4.png
│   └── image-5.png
├── NOTOCAR/                   # Tablero web de notas/ideas (HTML + Firebase)
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── README.md              # Como usar y conectar Firebase
└── tests/
    └── proyecto_prueba_G/     # MVP de prueba en Godot (para aprender)
        ├── project.godot
        ├── icon.svg
        ├── scenes/main.tscn
        ├── scripts/{game,player,teacher}.gd
        └── README.md          # Como instalar Godot y jugar el MVP
```

---

## Como empezar (para nuevos en esto)

No hace falta saber programar para arrancar: seguí estos pasos.

### 1) Probar el MVP de Godot (lo primero)
Anda a [`tests/proyecto_prueba_G/README.md`](tests/proyecto_prueba_G/README.md).
Ahi esta paso a paso: descargar Godot 4.2, importar la carpeta y jugar con
`F5`. Es un mini-juego para entender **escenas, nodos y GDScript** antes del
juego grande.

> En el MVP ya hay: jugador que se mueve, un profesor que patrulla, muros,
> una meta y la mecanica de "usar el celular" (mas lento + te descubren de lejos).

### 2) Organizar ideas en NOTOCAR
Anda a [`NOTOCAR/README.md`](NOTOCAR/README.md). Es un tablero tipo "lienzo
infinito" donde pegamos notas con ideas, las movemos, hacemos zoom y las
editamos. Se guarda en la nube con **Firebase** para que cualquiera del grupo
colabore. Ya esta conectado al proyecto Firebase "ideas-idt-proyecto".

---

## NOTOCAR y Firebase (resumen)

`NOTOCAR` usa **Firebase Cloud Firestore** para que las notas se guarden en la
nube y se vean en tiempo real entre todos. Ya tiene la configuracion del
proyecto `ideas-idt-proyecto` en `NOTOCAR/app.js`.

**Reglas de seguridad (Cloud Firestore) - copiar y pegar en Firestore -> Rules:**

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      allow read, write: if true;
    }
  }
}
```

> Estas reglas son **publicas** (cualquiera puede leer/escribir en la coleccion
> `notes`). Estan bien para un MVP de ideas del grupo, pero **no pongas datos
> personales**. Si queremos algo mas seguro despues, podemos pedir reglas con
> contrasena compartida o login.

**Pasos para dejarlo andando en la nube:**
1. En https://console.firebase.google.com, abri el proyecto `ideas-idt-proyecto`.
2. Activar **Cloud Firestore** (no Realtime Database) y pegar las reglas de arriba.
3. Subir la carpeta `NOTOCAR` a **Netlify** -> nos da un link que pondremos en la
   descripcion de este repo de GitHub.

---

## Siguientes pasos (roadmap)

- [ ] Ampliar el MVP a los **niveles** reales (plagio -> 6to piso -> escaleras -> pesadillas).
- [ ] Agregar `Camera2D` que siga al jugador para pisos grandes.
- [ ] Sprites/arte (reemplazar los cuadrados de color).
- [ ] Sistema de **camaras de seguridad** y barra de "sospecha".
- [ ] Pantalla de inicio, menu y sonido/ambiente de terror.
- [ ] Exportar el `.exe`/.app final desde Godot.

---

## Creditos y notas

- Idea y concepto: grupo de companeros del instituto **IDAT**.
- Motor: **Godot 4.2** (2D).
- Tablero de ideas: **NOTOCAR** (HTML + Firebase).
- Este repositorio es el punto de partida y esta pensado para ir creciendo poco a poco.

> Proyecto en desarrollo. Si sos nuevo, empeza por el MVP de Godot y por
> NOTOCAR para organizar las ideas en equipo.
