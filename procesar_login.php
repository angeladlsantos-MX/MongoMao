<?php
require_once __DIR__ . '/config/conexion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: login.php');
    exit;
}

$correo   = strtolower(trim($_POST['correo'] ?? ''));
$password = $_POST['password'] ?? '';

$usuario = filter_var($correo, FILTER_VALIDATE_EMAIL)
    ? $usuarios->findOne(['correo' => $correo])
    : null;

if ($usuario === null || !password_verify($password, $usuario['password'])) {
    flash('error', 'El correo o la contraseña son incorrectos.');
    header('Location: login.php');
    exit;
}

session_regenerate_id(true);

$_SESSION['usuario'] = [
    'id'     => (string) $usuario['_id'],
    'nombre' => $usuario['nombre'],
    'correo' => $usuario['correo'],
    'foto'   => $usuario['foto'],
];

header('Location: dashboard.php');
exit;
