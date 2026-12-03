<?php
require_once __DIR__ . '/../config/conexion.php';
require_once __DIR__ . '/_validar.php';
requerir_login();
$base = '../';

$p = ['codigo' => '', 'nombre' => '', 'descripcion' => '', 'categoria' => '', 'cantidad' => '', 'precio' => ''];
$error = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_valido($_POST['csrf'] ?? '')) {
        $error = 'Solicitud no válida. Recarga la página e inténtalo de nuevo.';
    } else {
        [$p, $error] = leer_producto($_POST);

        if (!$error && $productos->findOne(['codigo' => $p['codigo']])) {
            $error = 'Ya existe un producto con ese código.';
        }
        if (!$error) {
            [$ruta, $error] = guardar_imagen($_FILES['foto'] ?? null, 'productos');
            if (!$error) {
                $p['foto'] = $ruta;
                $p['fecha_registro'] = new MongoDB\BSON\UTCDateTime();
                try {
                    $productos->insertOne($p);
                    flash('ok', 'Producto registrado correctamente.');
                    header('Location: index.php');
                    exit;
                } catch (Exception $ex) {
                    borrar_imagen($ruta);
                    $error = 'Error al guardar el producto: ' . $ex->getMessage();
                }
            }
        }
    }
}

$categoriasExistentes = $productos->distinct('categoria');
$esEdicion = false;
$fotoActual = '';
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nuevo producto</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="pagina-privada">
    <?php include __DIR__ . '/../config/barra.php'; ?>
    <main class="contenido contenido-estrecho">
        <h1 class="titulo-pagina">Nuevo producto</h1>
        <div class="panel-form"><?php include __DIR__ . '/_form.php'; ?></div>
    </main>
</body>
</html>
