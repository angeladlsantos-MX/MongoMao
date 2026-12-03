<?php
// Manejo de imágenes: guardar, borrar y obtener la URL de una foto

// Valida y guarda una imagen en uploads/<subcarpeta>/.
// Devuelve [ruta_relativa, null] si todo salió bien o [null, mensaje_de_error].
function guardar_imagen($archivo, $subcarpeta) {
    if (!$archivo || $archivo['error'] !== UPLOAD_ERR_OK) return [null, 'No se pudo subir la foto. Inténtalo de nuevo.'];
    if ($archivo['size'] > 2 * 1024 * 1024)               return [null, 'La foto no puede pesar más de 2 MB.'];

    $tipos = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
    $mime  = (new finfo(FILEINFO_MIME_TYPE))->file($archivo['tmp_name']);
    if (!isset($tipos[$mime]) || !@getimagesize($archivo['tmp_name'])) {
        return [null, 'La foto debe ser una imagen JPG, PNG o WEBP.'];
    }

    $dir = __DIR__ . '/../uploads/' . $subcarpeta . '/';
    if (!is_dir($dir)) mkdir($dir, 0755, true);

    $nombre = bin2hex(random_bytes(12)) . '.' . $tipos[$mime];
    if (!move_uploaded_file($archivo['tmp_name'], $dir . $nombre)) {
        return [null, 'No se pudo guardar la foto en el servidor.'];
    }
    return ['uploads/' . $subcarpeta . '/' . $nombre, null];
}

// Elimina del servidor la foto guardada en la base de datos
function borrar_imagen($ruta) {
    $n = basename((string) $ruta);
    if ($n === '') return;
    foreach (['usuarios/', 'productos/', 'fotos/', ''] as $s) {
        $f = __DIR__ . '/../uploads/' . $s . $n;
        if (is_file($f)) unlink($f);
    }
}

// URL de la foto lista para usar en <img>. $base = '' (raíz) o '../' (subcarpetas).
// Devuelve '' si el archivo no existe. También reconoce rutas de versiones anteriores.
function foto_url($ruta, $base = '') {
    $n = basename((string) $ruta);
    if ($n === '') return '';
    foreach ([(string) $ruta, 'uploads/usuarios/' . $n, 'uploads/productos/' . $n, 'uploads/fotos/' . $n, 'uploads/' . $n] as $c) {
        if (strpos($c, '..') === false && is_file(__DIR__ . '/../' . $c)) return $base . $c;
    }
    return '';
}
