<?php
session_start();

$_SESSION = [];                       // 1. eliminar variables de sesión

if (ini_get('session.use_cookies')) { // 2. borrar la cookie de sesión
    $p = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
}

session_destroy();                    // 3. destruir la sesión

header('Location: login.php');        // 4. volver al login
exit;
