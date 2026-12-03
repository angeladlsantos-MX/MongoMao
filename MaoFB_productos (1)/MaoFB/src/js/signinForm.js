// signinForm.js
// Inicio de sesión con correo y contraseña.
import { auth, signInWithEmailAndPassword } from './firebase.js';
import { showMessage, closeModal, errorMessage } from './ui.js';

const signinForm = document.querySelector('#signin-form');

signinForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = signinForm['signin-email'].value.trim();
    const password = signinForm['signin-password'].value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        console.log('Login con email exitoso:', userCredential.user.email);

        closeModal('#signin-modal');
        signinForm.reset();
        showMessage(`Hola de nuevo ${userCredential.user.email}`);
    } catch (error) {
        console.error(error);
        showMessage(errorMessage(error), 'error');
    }
});
