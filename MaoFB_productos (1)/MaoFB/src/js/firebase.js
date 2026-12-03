// firebase.js
// Configuración e inicialización de Firebase (un solo lugar para todo el proyecto)
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCeaMpInoolw0Es94DgG_ABcwai6rcOQGA",
    authDomain: "maofb-8801d.firebaseapp.com",
    projectId: "maofb-8801d",
    storageBucket: "maofb-8801d.firebasestorage.app",
    messagingSenderId: "582932360333",
    appId: "1:582932360333:web:6b38de665e77a98d7b46c4"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Cloud Firestore (base de datos de documentos). Se usa para productos e imágenes.
export const db = getFirestore(app);

// Todos los módulos importan las funciones de auth desde aquí,
// así la URL/versión del SDK solo se cambia en un lugar.
export * from "https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js";

// Lo mismo para Firestore: solo exportamos lo que usa el proyecto.
export {
    collection, doc, addDoc, setDoc, getDoc, getDocs, updateDoc, deleteDoc,
    query, where, orderBy, writeBatch, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";
