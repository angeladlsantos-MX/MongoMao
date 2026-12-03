// authState.js
// Escucha si hay sesión o no y actualiza la pantalla.
import { auth, onAuthStateChanged } from './firebase.js';
import { providerName } from './ui.js';

const loggedInLinks = document.querySelectorAll('.logged-in');
const loggedOutLinks = document.querySelectorAll('.logged-out');
const guestView = document.querySelector('#guest-view');
const userView = document.querySelector('#user-view');

const DEFAULT_PHOTO = 'https://www.gravatar.com/avatar/?d=identicon&s=200';

onAuthStateChanged(auth, (user) => {
    if (user) {
        // Proveedor con el que entró (google.com, github.com, facebook.com o password)
        const provider = user.providerData[0]?.providerId || 'password';

        // GitHub a veces no trae displayName ni email (si el usuario no los hizo públicos)
        const nombre = user.displayName
            || user.reloadUserInfo?.screenName
            || user.email
            || 'usuario';

        console.log('🟢 Sesión activa:', nombre, `(${provider})`);

        document.querySelector('#user-photo').src = user.photoURL || DEFAULT_PHOTO;
        document.querySelector('#user-name').textContent = `¡Bienvenido, ${nombre}!`;
        document.querySelector('#user-email').textContent = user.email || '';
        document.querySelector('#user-provider').textContent = `Proveedor: ${providerName(provider)}`;

        toggle(loggedInLinks, true);
        toggle(loggedOutLinks, false);
        userView.classList.remove('d-none');
        guestView.classList.add('d-none');
    } else {
        console.log('🔴 Sin sesión');

        toggle(loggedInLinks, false);
        toggle(loggedOutLinks, true);
        userView.classList.add('d-none');
        guestView.classList.remove('d-none');
    }
});

function toggle(elements, show) {
    elements.forEach((el) => el.classList.toggle('d-none', !show));
}
