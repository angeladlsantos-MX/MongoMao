// providers.js
// Botones de Google, GitHub y Facebook. Cada listener se registra UNA vez.
import { GoogleAuthProvider, GithubAuthProvider, FacebookAuthProvider } from './firebase.js';
import { loginWithProvider } from './socialLogin.js';

// Google: siempre muestra el selector de cuentas
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// GitHub: pide el correo aunque el usuario lo tenga privado.
// Nota: GitHub NO tiene selector de cuentas; usa la sesión abierta en github.com.
// Para entrar con otra cuenta hay que cerrar sesión en github.com o usar incógnito.
const githubProvider = new GithubAuthProvider();
githubProvider.addScope('user:email');
githubProvider.setCustomParameters({ prompt: 'select_account' });

// Facebook: pide volver a autenticarse, así se puede cambiar de cuenta
const facebookProvider = new FacebookAuthProvider();
facebookProvider.addScope('email');
facebookProvider.setCustomParameters({ auth_type: 'reauthenticate' });

document.querySelector('#google-btn').addEventListener('click', () => loginWithProvider(googleProvider));
document.querySelector('#github-btn').addEventListener('click', () => loginWithProvider(githubProvider));
document.querySelector('#facebook-btn').addEventListener('click', () => loginWithProvider(facebookProvider));
