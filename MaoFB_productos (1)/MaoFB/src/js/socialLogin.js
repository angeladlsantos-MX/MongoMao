// socialLogin.js
// Lógica común para Google, GitHub y Facebook.
import {
    auth,
    signInWithPopup,
    linkWithCredential,
    GoogleAuthProvider,
    GithubAuthProvider,
    FacebookAuthProvider
} from './firebase.js';
import { showMessage, closeModal, errorMessage, providerName } from './ui.js';

// Candado: mientras haya un popup abierto no se abre otro.
let enProceso = false;

// Si el correo ya existe con otro proveedor, guardamos la credencial
// y se vincula cuando la persona entre con el proveedor original.
let credencialPendiente = null;

export async function loginWithProvider(provider) {
    if (enProceso) return;
    enProceso = true;
    setSocialButtons(true);

    try {
        const cred = await signInWithPopup(auth, provider);
        console.log(`✅ Login con ${cred.providerId} exitoso`, cred.user);

        if (credencialPendiente) {
            await linkWithCredential(cred.user, credencialPendiente.credential);
            showMessage(`${providerName(credencialPendiente.providerId)} quedó vinculado a tu cuenta`);
            credencialPendiente = null;
        }

        closeModal('#signin-modal');
        showMessage(`Sesión iniciada con ${providerName(cred.providerId)}`);
        return cred;
    } catch (error) {
        manejarError(error, provider);
    } finally {
        enProceso = false;
        setSocialButtons(false);
    }
}

function manejarError(error, provider) {
    switch (error.code) {
        case 'auth/popup-closed-by-user':
        case 'auth/cancelled-popup-request':
            showMessage('Inicio de sesión cancelado', 'info');
            return;

        case 'auth/account-exists-with-different-credential': {
            const credential = credencialDesdeError(provider.providerId, error);
            const email = error.customData?.email || 'ese correo';
            if (credential) {
                credencialPendiente = { credential, providerId: provider.providerId };
            }
            showMessage(
                `${email} ya está registrado con otro método (probablemente Google). ` +
                `Entra con ese y ${providerName(provider.providerId)} se vinculará automáticamente.`,
                'info'
            );
            return;
        }

        case 'auth/invalid-credential':
            console.error(error);
            showMessage(
                `${providerName(provider.providerId)} rechazó el inicio de sesión. ` +
                `Revisa el Client ID y Client Secret en Firebase > Authentication > Sign-in method.`,
                'error'
            );
            return;

        case 'auth/provider-already-linked':
        case 'auth/credential-already-in-use':
            credencialPendiente = null;
            return;

        default:
            console.error(error);
            showMessage(errorMessage(error), 'error');
    }
}

function credencialDesdeError(providerId, error) {
    switch (providerId) {
        case 'github.com': return GithubAuthProvider.credentialFromError(error);
        case 'facebook.com': return FacebookAuthProvider.credentialFromError(error);
        case 'google.com': return GoogleAuthProvider.credentialFromError(error);
        default: return null;
    }
}

function setSocialButtons(disabled) {
    document.querySelectorAll('.social-btn').forEach((btn) => (btn.disabled = disabled));
}