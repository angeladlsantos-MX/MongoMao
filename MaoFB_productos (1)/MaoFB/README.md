# FireApp – Gestor de productos con Firebase

Auth (correo, Google, GitHub, Facebook) + Firestore + Hosting.

## Estructura
```
src/                       <- carpeta pública de Hosting
  index.html, styles.css
  js/
    firebase.js            config + exports de Auth y Firestore
    main.js                único punto de entrada
    (auth) authState, signinForm, signupForm, socialLogin, providers, logout, ui
    imageProcessor.js      valida, redimensiona (canvas) y comprime a Base64
    imagePicker.js         selector + vista previa + límite 1–5
    productsService.js     CRUD en Firestore (users/{uid}/products/...)
    productForm.js         modal crear/editar
    productList.js         dibuja la lista con imágenes
    productsController.js  sesión -> muestra/limpia el módulo
```

## Datos en Firestore
```
users/{uid}/products/{productId}            nombre, descripcion, precio, categoria, existencias, fechaCreacion
users/{uid}/products/{productId}/images/{imageId}   data (Base64), nombreArchivo, orden
```

## Antes de probar
1. Firebase Console > Build > **Firestore Database** > Crear base de datos > **modo de prueba**.
2. Authentication > Settings > **Authorized domains**: agrega `maofb-8801d.web.app` (y `.firebaseapp.com`, ya viene).
3. Local: sirve `src/` con un servidor (los módulos ES no funcionan con `file://`), p. ej. `npx serve src`.

## Publicar
```
npm install -g firebase-tools
firebase login
firebase deploy --only hosting      # firebase.json ya apunta a src/
```
URL: https://maofb-8801d.web.app
