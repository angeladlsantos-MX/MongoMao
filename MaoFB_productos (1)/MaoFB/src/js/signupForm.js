// signupForm.js
// Registro con correo y contraseña.
import { auth, createUserWithEmailAndPassword } from './firebase.js';
import { showMessage, closeModal, errorMessage } from './ui.js';

const signupForm = document.querySelector('#signup-form');

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = signupForm['signup-email'].value.trim();
    const password = signupForm['signup-password'].value;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log('Usuario registrado:', userCredential.user.email);

        closeModal('#signup-modal');
        signupForm.reset();
        showMessage(`Bienvenido ${userCredential.user.email}`);
    } catch (error) {
        console.error(error);
        showMessage(errorMessage(error), 'error');
    }
});
