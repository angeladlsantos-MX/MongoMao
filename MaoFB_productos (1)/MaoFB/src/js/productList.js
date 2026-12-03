// productList.js
// Dibuja la lista de productos (con sus imágenes) en pantalla.
// Todo el texto del usuario se inserta con textContent (nunca innerHTML) para evitar XSS.

const container = document.querySelector('#products-list');

const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

/** Muestra un estado simple: 'loading' | 'empty' | 'error'. */
export function showListState(state, text) {
    container.replaceChildren();
    const p = document.createElement('p');
    p.className = 'text-secondary text-center my-4';
    p.textContent = text || {
        loading: 'Cargando productos…',
        empty: 'Aún no tienes productos. ¡Agrega el primero!',
        error: 'No se pudieron cargar los productos.'
    }[state];
    container.appendChild(p);
}

/** Vacía la lista (se usa al cerrar sesión para no dejar datos del usuario anterior). */
export function clearList() {
    container.replaceChildren();
}

/**
 * Dibuja los productos.
 * @param {object[]} products
 * @param {{onEdit: Function, onDelete: Function}} handlers
 */
export function renderProducts(products, { onEdit, onDelete }) {
    if (products.length === 0) return showListState('empty');

    container.replaceChildren(...products.map((p) => crearTarjeta(p, onEdit, onDelete)));
}

function crearTarjeta(p, onEdit, onDelete) {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-4';

    const card = document.createElement('div');
    card.className = 'card product-card h-100';

    // Imágenes: la primera grande y las demás como miniaturas
    const gallery = document.createElement('div');
    gallery.className = 'product-gallery';
    const principal = document.createElement('img');
    principal.className = 'product-main-img';
    principal.alt = p.nombre;
    principal.src = p.imagenes[0]?.data || '';
    gallery.appendChild(principal);

    if (p.imagenes.length > 1) {
        const thumbs = document.createElement('div');
        thumbs.className = 'product-thumbs';
        p.imagenes.forEach((img) => {
            const t = document.createElement('img');
            t.src = img.data;
            t.alt = img.nombreArchivo;
            t.addEventListener('click', () => { principal.src = img.data; }); // cambia la imagen grande
            thumbs.appendChild(t);
        });
        gallery.appendChild(thumbs);
    }

    const body = document.createElement('div');
    body.className = 'card-body d-flex flex-column';

    const nombre = document.createElement('h5');
    nombre.className = 'card-title mb-1';
    nombre.textContent = p.nombre;

    const categoria = document.createElement('span');
    categoria.className = 'badge text-bg-secondary align-self-start mb-2';
    categoria.textContent = p.categoria;

    const desc = document.createElement('p');
    desc.className = 'card-text text-secondary small flex-grow-1';
    desc.textContent = p.descripcion;

    const datos = document.createElement('div');
    datos.className = 'd-flex justify-content-between align-items-center mb-3';
    const precio = document.createElement('strong');
    precio.textContent = money.format(p.precio);
    const stock = document.createElement('small');
    stock.className = p.existencias > 0 ? 'text-success' : 'text-danger';
    stock.textContent = `Existencias: ${p.existencias}`;
    datos.append(precio, stock);

    const acciones = document.createElement('div');
    acciones.className = 'd-flex gap-2';
    acciones.append(
        crearBoton('Editar', 'bi-pencil', 'btn-outline-light', () => onEdit(p)),
        crearBoton('Eliminar', 'bi-trash', 'btn-outline-danger', () => onDelete(p))
    );

    body.append(nombre, categoria, desc, datos, acciones);
    card.append(gallery, body);
    col.appendChild(card);
    return col;
}

function crearBoton(texto, icono, clase, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn btn-sm flex-fill ${clase}`;
    const i = document.createElement('i');
    i.className = `bi ${icono}`;
    btn.append(i, ` ${texto}`);
    btn.addEventListener('click', onClick);
    return btn;
}
