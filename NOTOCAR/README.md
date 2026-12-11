# IDEAS IDT - Tablero de ideas del proyecto IDAT

Un "lienzo infinito" donde pegamos notas con nuestras ideas para el juego.
Podés **moverte** por el tablero, **hacer zoom** (acercar/alejar), **añadir notas**,
**arrastrarlas**, **editar su texto** y **borrarlas**. Todo se guarda en la nube
con **Firebase Cloud Firestore** para que cualquiera del grupo pueda colaborar
al mismo tiempo. Disenado para usarse tambien desde el celular.

> Si Firebase no está disponible, la app funciona igual usando
> `localStorage` de tu navegador (solo en tu computadora). Perfecto para probar.

---

## Como usarlo (modo local, sin configurar nada)

1. Abrí la carpeta `ideas_idt`.
2. Con algún servidor local (para que cargue bien el JS), desde la terminal:
   ```bash
   # Opcion A: Python (ya viene en casi todos lados)
   python3 -m http.server 8080
   # Opcion B: Node
   npx serve .
   ```
3. Entrá a `http://localhost:8080` en tu navegador.
4. ¡Listo! Doble clic (o doble toque en el celular) crea una nota; arrastrá el
   fondo para moverte; rueda del ratón o pellizco para zoom.

> Por qué un servidor y no abrir el archivo directo: el navegador bloquea
> módulos (`type="module"`) si abrís con `file://`. Por eso usamos `http.server`.

---

## Conectado a Firebase (proyecto ideas-idt-proyecto)

La configuración ya está en `app.js` (proyecto `ideas-idt-proyecto`) y usa
**Cloud Firestore** (no Realtime Database). Para que funcione en la nube solo
falta habilitar la base de datos y pegar las reglas:

1. En https://console.firebase.google.com, abrí el proyecto `ideas-idt-proyecto`.
2. En el menú lateral, entrá a **"Firestore Database" -> "Crear base de datos"**
   (elegí la región más cercana, por ejemplo `us-central1` o `southamerica-east1`).
   No hace falta `databaseURL`; Firestore usa el `projectId` de la configuración.
3. En **Firestore Database -> Rules**, borrá lo que hay, pegá las reglas de abajo
   y le das **"Publish"**.

### Reglas de seguridad (Cloud Firestore) - copiar y pegar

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

> **Advertencia:** estas reglas permiten que cualquiera en internet lea/escriba
> en la colección `notes`. Está bien para un MVP de ideas del grupo, pero **no
> pongas ahí datos personales** (contraseñas, nombres reales, etc.). Para un paso
> siguiente más seguro podés pedir reglas con una **contraseña compartida** o con
> **login de Google**.

Si al subirlo da error de base de datos, revisá que hayas creado la
**Cloud Firestore** (no Realtime Database) y que el `projectId` en `app.js` sea
exactamente `ideas-idt-proyecto`.

---

## Estructura de los datos

Cada nota se guarda como un documento dentro de la colección `notes`:

```
notes / n_1700000000000_123
    x: 320
    y: 180
    text: "Nivel 1: el plagio"
    color: "#ffe27a"
```

---

## Subirlo a Netlify (para que cualquiera lo use online)

1. Subí esta carpeta `ideas_idt` a un repo de GitHub (o usá "Drag & drop" en Netlify).
2. En https://app.netlify.com -> **"Add new site" -> "Deploy manually"** y soltás
   la carpeta `ideas_idt`.
3. Netlify te da un link `https://xxxx.netlify.app`. Ese link lo pondremos en la
   descripción del repositorio principal.

---

## Controles

| Acción | Como |
|--------|------|
| Moverse por el tablero | Arrastrar el fondo (un dedo en movil) |
| Zoom | Rueda del ratón o pellizco con dos dedos |
| Nueva nota | Doble clic / doble toque, o botón **Nueva** (centro de pantalla) |
| Mover una nota | Arrastrar su barra superior |
| Editar texto | Tocar/hacer clic en el texto y escribir |
| Borrar nota | Botón **X** de la nota |
| Centrar | Botón **Centrar** (lleva al centro del lienzo) |
