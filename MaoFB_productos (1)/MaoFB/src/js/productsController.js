// productsController.js
// Conecta la sesión con el módulo de productos:
//  - Con sesión: muestra el módulo y carga SOLO los productos de ese uid.
//  - Sin sesión: lo oculta y limpia lista y formulario (no quedan datos del usuario anterior).
import { auth, onAuthStateChanged } from './firebase.js';
import { showMessage, errorMessage } from './ui.js';
import { listProducts, deleteProduct } from './productsService.js';
import { renderProducts, showListState, clearList } from './productList.js';
import { initProductForm, openCreate, openEdit, resetForm } from './productForm.js';

const productsView = document.querySelector('#products-view');

// Cada carga recibe un número; si el usuario cambia mientras se espera la
// respuesta, la respuesta vieja se descarta (evita mostrar datos de otra cuenta).
let cargaActual = 0;

async function cargarProductos() {
    const user = auth.currentUser;
    if (!user) return;

    const miCarga = ++cargaActual;
    showListState('loading');
    try {
        const products = await listProducts(user.uid);
        if (miCarga !== cargaActual || auth.currentUser?.uid !== user.uid) return; // respuesta obsoleta
        renderProducts(products, { onEdit: openEdit, onDelete: eliminar });
    } catch (error) {
        console.error(error);
        if (miCarga !== cargaActual) return;
        showListState('error', `No se pudieron cargar los productos: ${errorMessage(error)}`);
    }
}

async function eliminar(product) {
    const user = auth.currentUser;
    if (!user) return;
    if (!confirm(`¿Eliminar "${product.nombre}" y sus ${product.imagenes.length} imagen(es)?`)) return;

    try {
        await deleteProduct(user.uid, product.id);
        showMessage('Producto eliminado');
        await cargarProductos();
    } catch (error) {
        console.error(error);
        showMessage(`No se pudo eliminar: ${errorMessage(error)}`, 'error');
    }
}

initProductForm({ onSaved: cargarProductos });
document.querySelector('#new-product-btn').addEventListener('click', openCreate);

onAuthStateChanged(auth, (user) => {
    if (user) {
        productsView.classList.remove('d-none');
        cargarProductos();
    } else {
        cargaActual++;          // invalida cualquier carga en curso
        productsView.classList.add('d-none');
        clearList();
        resetForm();
    }
});
