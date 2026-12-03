// ui.js
// Funciones de interfaz que usan los demás módulos.

// Muestra un mensaje tipo toast (en vez de alert)
// Quita el foco cuando cualquier modal se empieza a cerrar (arregla el warning de aria-hidden)
document.addEventListener('hide.bs.modal', () => {
    document.activeElement?.blur();
});
export function showMessage(message, type = 'success') {
    const container = document.querySelector('#toast-container');
    const toast = document.createElement('div');
    const color = type === 'error' ? 'text-bg-danger' : type === 'info' ? 'text-bg-secondary' : 'text-bg-success';

    toast.className = `toast align-items-center border-0 ${color}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body"></div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
        </div>`;
    toast.querySelector('.toast-body').textContent = message;

    container.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast, { delay: 3500 });
    bsToast.show();
    toast.addEventListener('hidden.bs.toast', () => toast.remove());
}

// Cierra un modal sin el warning de aria-hidden:
// primero se le quita el foco al botón que está dentro del modal.
export function closeModal(selector) {
    document.activeElement?.blur();
    const el = document.querySelector(selector);
    bootstrap.Modal.getInstance(el)?.hide();
}

// Abre un modal por su selector
export function openModal(selector) {
    bootstrap.Modal.getOrCreateInstance(document.querySelector(selector)).show();
}

// Nombre bonito según el proveedor
export function providerName(providerId) {
    const names = {
        'google.com': 'Google',
        'github.com': 'GitHub',
        'facebook.com': 'Facebook',
        'password': 'Email'
    };
    return names[providerId] || providerId;
}

// Traduce los códigos de error de Firebase a algo entendible
export function errorMessage(error) {
    const messages = {
        'auth/email-already-in-use': 'El correo electrónico ya está en uso',
        'auth/invalid-email': 'El correo no es válido',
        'auth/weak-password': 'La contraseña es muy débil (mínimo 6 caracteres)',
        'auth/invalid-credential': 'Correo o contraseña incorrectos',
        'auth/wrong-password': 'Contraseña incorrecta',
        'auth/user-not-found': 'No existe una cuenta con ese correo',
        'auth/too-many-requests': 'Demasiados intentos, espera un momento',
        'auth/popup-blocked': 'El navegador bloqueó la ventana emergente, permítela',
        'auth/account-exists-with-different-credential':
            'Ese correo ya está registrado con otro proveedor. Entra con el que usaste la primera vez.',
        'auth/unauthorized-domain':
            'Este dominio no está autorizado en Firebase (Authentication > Configuración > Dominios autorizados)',
        'auth/operation-not-allowed': 'Este método de inicio de sesión no está habilitado en Firebase',
        'permission-denied': 'Firestore rechazó la operación (revisa que esté en modo de prueba o las reglas)',
        'unavailable': 'Sin conexión con Firestore, intenta de nuevo',
        'failed-precondition': 'Firestore necesita un índice o no está activado en el proyecto',
        'invalid-argument': 'Los datos o las imágenes son demasiado grandes para Firestore'
    };
    return messages[error.code] || error.message;
}
