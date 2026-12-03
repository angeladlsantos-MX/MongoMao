// imageProcessor.js
// Validación y procesamiento de imágenes en el navegador (sin servidor).
// Flujo: File -> <img> -> <canvas> redimensionado -> JPEG comprimido -> Data URL (Base64).

export const MIN_IMAGES = 1;
export const MAX_IMAGES = 5;

const MAX_WIDTH = 800;                    // ancho máximo en px
const MAX_DATAURL_CHARS = 300 * 1024;     // ~300 KB por imagen (string Base64 incluido)
const MAX_ORIGINAL_BYTES = 15 * 1024 * 1024; // archivo original máximo: 15 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

/**
 * Valida una selección de archivos ANTES de procesarlos.
 * @param {File[]} files          archivos recién elegidos
 * @param {number} currentCount   imágenes que el producto ya tiene
 * @returns {string|null} mensaje de error, o null si todo está bien
 */
export function validateSelection(files, currentCount) {
    if (files.length === 0) {
        return 'No seleccionaste ninguna imagen.';
    }
    if (currentCount + files.length > MAX_IMAGES) {
        const disponibles = MAX_IMAGES - currentCount;
        return `Solo se permiten ${MAX_IMAGES} imágenes por producto. ` +
            (disponibles > 0
                ? `Puedes agregar ${disponibles} más (intentaste agregar ${files.length}).`
                : 'Ya tienes el máximo; elimina una para agregar otra.');
    }
    for (const file of files) {
        if (!ALLOWED_TYPES.includes(file.type)) {
            return `"${file.name}" no es una imagen válida (usa JPG, PNG, WebP o GIF).`;
        }
        if (file.size > MAX_ORIGINAL_BYTES) {
            return `"${file.name}" pesa más de ${MAX_ORIGINAL_BYTES / 1024 / 1024} MB.`;
        }
    }
    return null;
}

/**
 * Valida la cantidad final de imágenes del producto (mínimo 1, máximo 5).
 * @returns {string|null} mensaje de error, o null si está bien
 */
export function validateCount(total) {
    if (total < MIN_IMAGES) return `Debes subir al menos ${MIN_IMAGES} imagen (tienes 0).`;
    if (total > MAX_IMAGES) return `Máximo ${MAX_IMAGES} imágenes por producto (tienes ${total}).`;
    return null;
}

/**
 * Redimensiona y comprime un archivo de imagen.
 * @param {File} file
 * @returns {Promise<{data: string, nombreArchivo: string}>} Data URL JPEG
 */
export async function processImage(file) {
    const img = await loadImage(file);

    // Se baja la calidad y, si hace falta, el tamaño, hasta entrar en el límite.
    let width = Math.min(img.naturalWidth, MAX_WIDTH);
    for (let intento = 0; intento < 6; intento++) {
        const height = Math.round(img.naturalHeight * (width / img.naturalWidth));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        // Fondo blanco: JPEG no tiene transparencia (PNG/GIF con alfa se verían negros)
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        for (const calidad of [0.85, 0.75, 0.65, 0.5, 0.4]) {
            const data = canvas.toDataURL('image/jpeg', calidad);
            if (data.length <= MAX_DATAURL_CHARS) {
                return { data, nombreArchivo: file.name };
            }
        }
        width = Math.round(width * 0.8); // sigue pesando mucho: reducir dimensiones
    }
    throw new Error(`No se pudo comprimir "${file.name}" por debajo de 300 KB.`);
}

// Carga el archivo en un elemento <img> usando una URL temporal.
function loadImage(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error(`"${file.name}" no se pudo leer como imagen.`));
        };
        img.src = url;
    });
}
