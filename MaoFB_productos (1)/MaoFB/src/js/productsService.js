// productsService.js
// Acceso a Firestore. TODAS las rutas parten de users/{uid}/products,
// con el uid del usuario autenticado, así cada usuario solo ve lo suyo.
//
// Estructura:
//   users/{uid}/products/{productId}            nombre, descripcion, precio, categoria, existencias, fechaCreacion
//   users/{uid}/products/{productId}/images/{imageId}   data (Base64), nombreArchivo, orden
import {
    db, collection, doc, getDocs, query, orderBy, writeBatch, serverTimestamp
} from './firebase.js';

// Referencia a la colección de productos de ese usuario
const productsRef = (uid) => collection(db, 'users', uid, 'products');
// Referencia a la subcolección de imágenes de un producto
const imagesRef = (productRef) => collection(productRef, 'images');

/**
 * CREATE: guarda el producto y sus imágenes en un solo batch (todo o nada).
 */
export async function createProduct(uid, datos, imagenes) {
    const batch = writeBatch(db);
    const productRef = doc(productsRef(uid)); // doc() sin id genera uno nuevo

    batch.set(productRef, { ...datos, fechaCreacion: serverTimestamp() });
    imagenes.forEach((img, i) => {
        batch.set(doc(imagesRef(productRef)), {
            data: img.data,
            nombreArchivo: img.nombreArchivo,
            orden: i
        });
    });

    await batch.commit();
    return productRef.id;
}

/**
 * READ: lista los productos del usuario (más recientes primero), cada uno con sus imágenes.
 */
export async function listProducts(uid) {
    const snap = await getDocs(query(productsRef(uid), orderBy('fechaCreacion', 'desc')));

    // Las imágenes de cada producto se piden en paralelo
    return Promise.all(snap.docs.map(async (d) => {
        const imgSnap = await getDocs(query(imagesRef(d.ref), orderBy('orden')));
        return {
            id: d.id,
            ...d.data(),
            imagenes: imgSnap.docs.map((i) => ({ id: i.id, ...i.data() }))
        };
    }));
}

/**
 * UPDATE: actualiza los campos, borra las imágenes quitadas y agrega las nuevas.
 * @param {string[]} idsAEliminar   ids de imágenes existentes que el usuario quitó
 * @param {object[]} nuevas         imágenes nuevas { data, nombreArchivo }
 * @param {number}   ordenInicial   siguiente número de orden libre
 */
export async function updateProduct(uid, productId, datos, idsAEliminar, nuevas, ordenInicial) {
    const batch = writeBatch(db);
    const productRef = doc(productsRef(uid), productId);

    batch.update(productRef, datos);
    idsAEliminar.forEach((id) => batch.delete(doc(imagesRef(productRef), id)));
    nuevas.forEach((img, i) => {
        batch.set(doc(imagesRef(productRef)), {
            data: img.data,
            nombreArchivo: img.nombreArchivo,
            orden: ordenInicial + i
        });
    });

    await batch.commit();
}

/**
 * DELETE: Firestore NO borra las subcolecciones al borrar el documento padre,
 * así que primero se eliminan las imágenes y después el producto.
 */
export async function deleteProduct(uid, productId) {
    const productRef = doc(productsRef(uid), productId);
    const imgSnap = await getDocs(imagesRef(productRef));

    const batch = writeBatch(db);
    imgSnap.docs.forEach((i) => batch.delete(i.ref));
    batch.delete(productRef);
    await batch.commit();
}
