<?php
require_once __DIR__ . '/config/sesion.php';
solo_invitados();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Iniciar sesión</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>
    <div class="registro-container">
        <div class="registro-panel">
            <div class="registro-icono">🔑</div>
            <h2>¡Bienvenido!</h2>
            <p>Entra con tu correo y contraseña.</p>
        </div>

        <div class="formulario-panel">
            <h1>Iniciar sesión</h1>
            <p class="subtitulo">Accede a tu cuenta</p>
            <?php mostrar_flash(); ?>

            <form action="procesar_login.php" method="POST">
                <div class="campo">
                    <label for="correo">Correo electrónico</label>
                    <input type="email" name="correo" id="correo" placeholder="ejemplo@correo.com" required>
                </div>
                <div class="campo">
                    <label for="password">Contraseña</label>
                    <input type="password" name="password" id="password" placeholder="Tu contraseña" required>
                </div>
                <button type="submit">Iniciar sesión</button>
            </form>

            <div class="enlace-login">
                <p>¿No tienes cuenta? <a href="formulario.php">Regístrate</a></p>
            </div>
        </div>
    </div>
</body>
</html>
