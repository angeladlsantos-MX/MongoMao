<?php
require_once __DIR__ . '/config/conexion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: formulario.php');
    exit;
}

function volver($mensaje) {
    flash('error', $mensaje);
    header('Location: formulario.php');
    exit;
}

// ---- 1. Validar datos de texto ----
$nombre   = trim($_POST['nombre'] ?? '');
$correo   = strtolower(trim($_POST['correo'] ?? ''));
$password = $_POST['password'] ?? '';
$edad     = filter_var($_POST['edad'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 120]]);

if (mb_strlen($nombre) < 2 || mb_strlen($nombre) > 100) volver('Escribe tu nombre completo.');
if (!filter_var($correo, FILTER_VALIDATE_EMAIL))        volver('El correo electrónico no es válido.');
if ($edad === false)                                    volver('La edad debe ser un número entre 1 y 120.');
if (strlen($password) < 6)                              volver('La contraseña debe tener al menos 6 caracteres.');

if ($usuarios->findOne(['correo' => $correo])) {
    volver('Ese correo ya está registrado. Inicia sesión o usa otro.');
}

// ---- 2. Validar y guardar la foto (uploads/usuarios/) ----
[$rutaFoto, $errorFoto] = guardar_imagen($_FILES['foto'] ?? null, 'usuarios');
if ($errorFoto) volver($errorFoto);

// ---- 3. Guardar en MongoDB ----
try {
    $usuarios->insertOne([
        'nombre'         => $nombre,
        'correo'         => $correo,
        'edad'           => $edad,
        'password'       => password_hash($password, PASSWORD_DEFAULT),
        'foto'           => $rutaFoto,
        'fecha_registro' => new MongoDB\BSON\UTCDateTime(),
    ]);
} catch (Exception $ex) {
    borrar_imagen($rutaFoto);
    volver('Error al guardar el usuario: ' . $ex->getMessage());
}

flash('ok', '¡Cuenta creada! Ya puedes iniciar sesión.');
header('Location: login.php');
exit;
