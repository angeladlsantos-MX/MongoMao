<?php
require_once __DIR__ . '/../config/conexion.php';
require_once __DIR__ . '/_validar.php';
requerir_login();
$base = '../';

// Buscar el producto a editar
try {
    $id       = new MongoDB\BSON\ObjectId($_GET['id'] ?? '');
    $producto = $productos->findOne(['_id' => $id]);
} catch (Exception $ex) {
    $producto = null;
}
if (!$producto) {
    flash('error', 'El producto no existe.');
    header('Location: index.php');
    exit;
}

$p = [
    'codigo' => $producto['codigo'], 'nombre' => $producto['nombre'],
    'descripcion' => $producto['descripcion'] ?? '', 'categoria' => $producto['categoria'],
    'cantidad' => $producto['cantidad'], 'precio' => $producto['precio'],
];
$error = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_valido($_POST['csrf'] ?? '')) {
        $error = 'Solicitud no válida. Recarga la página e inténtalo de nuevo.';
    } else {
        [$p, $error] = leer_producto($_POST);

        if (!$error && $productos->findOne(['codigo' => $p['codigo'], '_id' => ['$ne' => $id]])) {
            $error = 'Ya existe otro producto con ese código.';
        }

        $nuevaFoto = null;
        $subioFoto = isset($_FILES['foto']) && $_FILES['foto']['error'] !== UPLOAD_ERR_NO_FILE;
        if (!$error && $subioFoto) {
            [$nuevaFoto, $error] = guardar_imagen($_FILES['foto'], 'productos');
        }

        if (!$error) {
            if ($nuevaFoto) $p['foto'] = $nuevaFoto;
            try {
                $productos->updateOne(['_id' => $id], ['$set' => $p]);
                if ($nuevaFoto) borrar_imagen($producto['foto'] ?? '');   // quitar la foto anterior
                flash('ok', 'Producto actualizado correctamente.');
                header('Location: index.php');
                exit;
            } catch (Exception $ex) {
                if ($nuevaFoto) borrar_imagen($nuevaFoto);
                $error = 'Error al actualizar el producto: ' . $ex->getMessage();
            }
        }
    }
}

$categoriasExistentes = $productos->distinct('categoria');
$esEdicion  = true;
$fotoActual = foto_url($producto['foto'] ?? '', '../');
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editar producto</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="pagina-privada">
    <?php include __DIR__ . '/../config/barra.php'; ?>
    <main class="contenido contenido-estrecho">
        <h1 class="titulo-pagina">Editar producto</h1>
        <div class="panel-form"><?php include __DIR__ . '/_form.php'; ?></div>
    </main>
</body>
</html>
