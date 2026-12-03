// imagePicker.js
// Selector de imágenes del formulario: valida, procesa y muestra la vista previa
// ANTES de guardar. Mantiene dos listas:
//   - existentes: imágenes que ya están en Firestore (al editar)
//   - nuevas:     imágenes recién elegidas, ya comprimidas, aún sin guardar
import { showMessage } from './ui.js';
import { validateSelection, validateCount, processImage, MAX_IMAGES } from './imageProcessor.js';

const input = document.querySelector('#product-images');
const previews = document.querySelector('#image-previews');
const counter = document.querySelector('#image-counter');
const errorBox = document.querySelector('#image-error');

let existentes = []; // { id, data, nombreArchivo, orden }
let nuevas = [];     // { data, nombreArchivo }
let procesando = false;

input.addEventListener('change', async () => {
    const files = [...input.files];
    input.value = ''; // permite volver a elegir el mismo archivo
    if (files.length === 0) return;

    const error = validateSelection(files, total());
    if (error) return mostrarError(error);

    ocultarError();
    procesando = true;
    counter.textContent = 'Procesando imágenes…';
    try {
        for (const file of files) {
            nuevas.push(await processImage(file));
        }
    } catch (err) {
        console.error(err);
        mostrarError(err.message);
    } finally {
        procesando = false;
        render();
    }
});

/** Total de imágenes que tendrá el producto si se guarda ahora. */
function total() {
    return existentes.length + nuevas.length;
}

/** Carga las imágenes de un producto existente (modo edición). */
export function setExistentes(imagenes) {
    existentes = imagenes.map((i) => ({ ...i }));
    nuevas = [];
    ocultarError();
    render();
}

/** Deja el selector vacío (modo crear / cerrar sesión). */
export function resetPicker() {
    existentes = [];
    nuevas = [];
    input.value = '';
    ocultarError();
    render();
}

/** Estado actual, para que el formulario lo guarde. */
export function getImagenes() {
    return { existentes, nuevas, procesando };
}

/** Valida el mínimo/máximo; muestra el mensaje y devuelve false si no cumple. */
export function validarCantidad() {
    const error = validateCount(total());
    if (error) {
        mostrarError(error);
        return false;
    }
    ocultarError();
    return true;
}

// ---------- Vista previa ----------
function render() {
    previews.replaceChildren();

    existentes.forEach((img, i) => previews.appendChild(crearMiniatura(img, () => {
        existentes.splice(i, 1);
        ocultarError();
        render();
    })));
    nuevas.forEach((img, i) => previews.appendChild(crearMiniatura(img, () => {
        nuevas.splice(i, 1);
        ocultarError();
        render();
    })));

    counter.textContent = `${total()} de ${MAX_IMAGES} imágenes (mínimo 1)`;
    counter.classList.toggle('text-warning', total() === 0);
}

function crearMiniatura(img, onRemove) {
    const wrap = document.createElement('div');
    wrap.className = 'thumb';

    const el = document.createElement('img');
    el.src = img.data;           // Data URL: se asigna como atributo, no como HTML
    el.alt = img.nombreArchivo;
    el.title = img.nombreArchivo;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb-remove btn btn-sm btn-danger';
    btn.setAttribute('aria-label', 'Quitar imagen');
    btn.innerHTML = '<i class="bi bi-x-lg"></i>';
    btn.addEventListener('click', onRemove);

    wrap.append(el, btn);
    return wrap;
}

function mostrarError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove('d-none');
    showMessage(msg, 'error');
}

function ocultarError() {
    errorBox.textContent = '';
    errorBox.classList.add('d-none');
}
