<?php
// Lee y valida los datos del formulario de producto.
// Devuelve [datos, mensaje_de_error|null]
function leer_producto($post) {
    $d = [
        'codigo'      => strtoupper(trim($post['codigo'] ?? '')),
        'nombre'      => trim($post['nombre'] ?? ''),
        'descripcion' => trim($post['descripcion'] ?? ''),
        'categoria'   => trim($post['categoria'] ?? ''),
    ];
    $cantidad = filter_var($post['cantidad'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]);
    $precio   = filter_var($post['precio'] ?? '', FILTER_VALIDATE_FLOAT);
    $d['cantidad'] = $cantidad === false ? ($post['cantidad'] ?? '') : $cantidad;
    $d['precio']   = $precio   === false ? ($post['precio'] ?? '')   : (float) $precio;

    $error = null;
    if (!preg_match('/^[A-Z0-9_-]{2,20}$/', $d['codigo']))         $error = 'El código debe tener de 2 a 20 letras, números, guiones o guion bajo.';
    elseif (mb_strlen($d['nombre']) < 2 || mb_strlen($d['nombre']) > 100) $error = 'El nombre debe tener entre 2 y 100 caracteres.';
    elseif (mb_strlen($d['descripcion']) > 500)                    $error = 'La descripción no puede pasar de 500 caracteres.';
    elseif (mb_strlen($d['categoria']) < 2 || mb_strlen($d['categoria']) > 50) $error = 'La categoría debe tener entre 2 y 50 caracteres.';
    elseif ($cantidad === false)                                   $error = 'La cantidad debe ser un número entero de 0 o más.';
    elseif ($precio === false || $precio < 0)                      $error = 'El precio debe ser un número de 0 o más.';

    return [$d, $error];
}
