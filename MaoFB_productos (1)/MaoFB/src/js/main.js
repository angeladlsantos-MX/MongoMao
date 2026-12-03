// main.js
// ÚNICO punto de entrada. Cada módulo se importa UNA sola vez aquí.
// (Si un archivo se carga dos veces, sus listeners se duplican y aparece
//  el error auth/cancelled-popup-request.)
import './firebase.js';
import './authState.js';
import './signupForm.js';
import './signinForm.js';
import './providers.js';
import './logout.js';
import './productsController.js'; // módulo de productos (CRUD + imágenes en Firestore)
