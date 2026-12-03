// productForm.js
// Formulario (modal) para crear y editar productos.
import { auth } from './firebase.js';
import { showMessage, closeModal, openModal, errorMessage } from './ui.js';
import { setExistentes, resetPicker, getImagenes, validarCantidad } from './imagePicker.js';
import { createProduct, updateProduct } from './productsService.js';

const form = document.querySelector('#product-form');
const title = document.querySelector('#product-modal-title');
const submitBtn = document.querySelector('#product-submit');

let editando = null;   // producto que se está editando (null = modo crear)
let onSaved = () => {}; // callback para recargar la lista
let guardando = false;

/** El controlador registra qué hacer después de guardar. */
export function initProductForm({ onSaved: callback }) {
    onSaved = callback;
}

/** Abre el formulario vacío para crear un producto. */
export function openCreate() {
    editando = null;
    form.reset();
    resetPicker();
    title.textContent = 'Nuevo producto';
    submitBtn.textContent = 'Guardar producto';
    openModal('#product-modal');
}

/** Abre el formulario con los datos del producto para editarlo. */
export function openEdit(product) {
    editando = product;
    form.reset();
    form['product-name'].value = product.nombre;
    form['product-description'].value = product.descripcion;
    form['product-price'].value = product.precio;
    form['product-category'].value = product.categoria;
    form['product-stock'].value = product.existencias;
    setExistentes(product.imagenes);
    title.textContent = 'Editar producto';
    submitBtn.textContent = 'Guardar cambios';
    openModal('#product-modal');
}

/** Limpia el formulario (se usa al cerrar sesión). */
export function resetForm() {
    editando = null;
    form.reset();
    resetPicker();
    closeModal('#product-modal');
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (guardando) return;

    // El uid sale SIEMPRE de la sesión, nunca de un campo del formulario
    const user = auth.currentUser;
    if (!user) return showMessage('Tu sesión expiró, inicia sesión otra vez', 'error');

    const { existentes, nuevas, procesando } = getImagenes();
    if (procesando) return showMessage('Espera a que terminen de procesarse las imágenes', 'info');
    if (!validarCantidad()) return; // mínimo 1, máximo 5

    const datos = {
        nombre: form['product-name'].value.trim(),
        descripcion: form['product-description'].value.trim(),
        precio: Number(form['product-price'].value),
        categoria: form['product-category'].value,
        existencias: Number.parseInt(form['product-stock'].value, 10)
    };

    // Validación de los campos (además de los atributos required/min del HTML)
    if (!datos.nombre || !datos.descripcion || !datos.categoria) {
        return showMessage('Completa nombre, descripción y categoría', 'error');
    }
    if (!Number.isFinite(datos.precio) || datos.precio < 0) {
        return showMessage('El precio debe ser un número mayor o igual a 0', 'error');
    }
    if (!Number.isInteger(datos.existencias) || datos.existencias < 0) {
        return showMessage('Las existencias deben ser un número entero mayor o igual a 0', 'error');
    }

    guardando = true;
    submitBtn.disabled = true;
    try {
        if (editando) {
            // Imágenes que estaban guardadas y el usuario quitó
            const conservadas = new Set(existentes.map((i) => i.id));
            const idsAEliminar = editando.imagenes.filter((i) => !conservadas.has(i.id)).map((i) => i.id);
            const ordenInicial = existentes.reduce((max, i) => Math.max(max, i.orden), -1) + 1;

            await updateProduct(user.uid, editando.id, datos, idsAEliminar, nuevas, ordenInicial);
            showMessage('Producto actualizado');
        } else {
            await createProduct(user.uid, datos, nuevas);
            showMessage('Producto guardado');
        }
        closeModal('#product-modal');
        form.reset();
        resetPicker();
        editando = null;
        await onSaved();
    } catch (error) {
        console.error(error);
        showMessage(`No se pudo guardar: ${errorMessage(error)}`, 'error');
    } finally {
        guardando = false;
        submitBtn.disabled = false;
    }
});
