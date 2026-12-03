<?php
// Funciones compartidas: sesión, mensajes, protección CSRF
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function e($texto) {
    return htmlspecialchars((string) $texto, ENT_QUOTES, 'UTF-8');
}

// Guarda un mensaje para mostrarlo en la siguiente página
function flash($tipo, $mensaje) {
    $_SESSION['flash'] = ['tipo' => $tipo, 'msg' => $mensaje];
}

function mostrar_flash() {
    if (!empty($_SESSION['flash'])) {
        $f = $_SESSION['flash'];
        unset($_SESSION['flash']);
        echo '<div class="alerta alerta-' . e($f['tipo']) . '">' . e($f['msg']) . '</div>';
    }
}

// Páginas privadas: si no hay sesión, manda al login
function requerir_login() {
    if (!isset($_SESSION['usuario'])) {
        flash('error', 'Inicia sesión para continuar.');
        header('Location: login.php');
        exit;
    }
}

// Páginas públicas (login/registro): si ya hay sesión, manda al dashboard
function solo_invitados() {
    if (isset($_SESSION['usuario'])) {
        header('Location: dashboard.php');
        exit;
    }
}

function csrf_token() {
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function csrf_valido($token) {
    return !empty($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], (string) $token);
}
