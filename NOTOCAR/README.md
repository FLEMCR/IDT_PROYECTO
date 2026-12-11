# IDEAS IDT · Tablero de notas

Lienzo infinito de notas para reunir ideas y conectarlas visualmente. Funciona con raton y con tactil, y guarda las notas en Cloud Firestore para que todo el grupo colabore en la nube.

## Funciones

- Arrastrar el fondo para moverse por el lienzo (un dedo en movil).
- Rueda o pellizco (dos dedos) para hacer zoom al lienzo.
- Doble clic o doble toque para crear una nota en ese punto.
- Botón Nueva: crea una nota en el centro de la pantalla.
- Centrar: regresa el lienzo al origen (0,0) centrado en la pantalla.
- Boton Zoom + / Zoom - para acercar o alejar.
- Arrastrar la barra superior de la nota para moverla.
- Tocar el texto de la nota para editarla.
- Circulo de conexion (esquina superior izquierda de la nota): arrancar la conexion arrastrando desde el circulo, resaltar la nota destino y soltar para crear la linea entre ambas notas.
- Reacciones a favor / en contra en la parte inferior de cada nota. Un voto por navegador, con conteo en tiempo real (toggle: votar de nuevo quita el voto).
- Doble clic en una linea de conexion para borrarla.

## Estructura de datos (Firestore)

Coleccion `notes`, documento por nota:

```json
{
  "x": 120,
  "y": 80,
  "text": "Texto de la nota",
  "color": "#ffe27a",
  "votes": { "u_abc123": "favor" }
}
```

Coleccion `conexiones`, documento por conexion:

```json
{
  "de": "n_...",
  "para": "n_..."
}
```

## Reglas de Firestore (Publicar)

En la consola de Firebase, abre el proyecto `ideas-idt-proyecto`, entra a Firestore Database y pega estas reglas:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /notes/{noteId} {
      allow read, write: if true;
    }
    match /conexiones/{conexionId} {
      allow read, write: if true;
    }
  }
}
```

Las reglas son publicas (cualquiera puede leer y escribir), adecuadas para colaborar ideas en un grupo, pero no para datos personales.

## Probar localmente

Desde esta carpeta:

```bash
python3 -m http.server 8080
```

y abre `http://localhost:8080` en el navegador. Funciona al instante; si Firebase esta activo, las notas se sincronizan en tiempo real entre todas las pestañas y dispositivos.

## Desplegar en Netlify

Arrastra la carpeta `NOTOCAR` a Netlify ("Drag and drop your folder") y listo.

## Archivos

- `index.html` · estructura
- `styles.css` · estilos
- `app.js` · toda la logica (arrow functions, nombres en español)
