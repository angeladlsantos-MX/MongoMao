<?php
require_once __DIR__ . '/config/conexion.php';
requerir_login();

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !csrf_valido($_POST['csrf'] ?? '')) {
    flash('error', 'Solicitud no válida.');
    header('Location: listar_usuarios.php');
    exit;
}

try {
    $id      = new MongoDB\BSON\ObjectId($_POST['id'] ?? '');
    $usuario = $usuarios->findOne(['_id' => $id]);

    if ($usuario) {
        $usuarios->deleteOne(['_id' => $id]);
        // Borrar también la foto del servidor
        borrar_imagen($usuario['foto']);

        // Si el usuario se eliminó a sí mismo, cerrar su sesión
        if ((string) $id === $_SESSION['usuario']['id']) {
            header('Location: logout.php');
            exit;
        }
        flash('ok', 'Usuario eliminado correctamente.');
    } else {
        flash('error', 'El usuario ya no existe.');
    }
} catch (Exception $ex) {
    flash('error', 'No se pudo eliminar el usuario.');
}

header('Location: listar_usuarios.php');
exit;
