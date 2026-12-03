// logout.js
import { auth, signOut } from './firebase.js';
import { showMessage } from './ui.js';

document.querySelector('#logout').addEventListener('click', async (e) => {
    e.preventDefault();
    try {
        await signOut(auth);
        showMessage('Sesión cerrada', 'info');
    } catch (error) {
        console.error(error);
        showMessage('No se pudo cerrar sesión', 'error');
    }
});
