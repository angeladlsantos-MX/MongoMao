<?php
require_once __DIR__ . '/../config/conexion.php';
requerir_login();

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !csrf_valido($_POST['csrf'] ?? '')) {
    flash('error', 'Solicitud no válida.');
    header('Location: index.php');
    exit;
}

try {
    $id       = new MongoDB\BSON\ObjectId($_POST['id'] ?? '');
    $producto = $productos->findOne(['_id' => $id]);
    if ($producto) {
        $productos->deleteOne(['_id' => $id]);
        borrar_imagen($producto['foto'] ?? '');
        flash('ok', 'Producto eliminado correctamente.');
    } else {
        flash('error', 'El producto ya no existe.');
    }
} catch (Exception $ex) {
    flash('error', 'No se pudo eliminar el producto.');
}

header('Location: index.php');
exit;
