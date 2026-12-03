<?php
require_once __DIR__ . '/config/sesion.php';
solo_invitados();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registro de usuarios</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body>
    <div class="registro-container">
        <div class="registro-panel">
            <div class="registro-icono">👤</div>
            <h2>¡Regístrate!</h2>
            <p>Crea tu cuenta para comenzar.</p>
        </div>

        <div class="formulario-panel">
            <h1>Crear cuenta</h1>
            <p class="subtitulo">Completa tus datos para registrarte</p>
            <?php mostrar_flash(); ?>

            <form action="guardar.php" method="POST" enctype="multipart/form-data">
                <div class="campo">
                    <label for="nombre">Nombre completo</label>
                    <input type="text" name="nombre" id="nombre" placeholder="Escribe tu nombre completo" maxlength="100" required>
                </div>
                <div class="campo">
                    <label for="correo">Correo electrónico</label>
                    <input type="email" name="correo" id="correo" placeholder="ejemplo@correo.com" required>
                </div>
                <div class="campo">
                    <label for="edad">Edad</label>
                    <input type="number" name="edad" id="edad" placeholder="Tu edad" min="1" max="120" required>
                </div>
                <div class="campo">
                    <label for="password">Contraseña</label>
                    <input type="password" name="password" id="password" placeholder="Mínimo 6 caracteres" minlength="6" required>
                </div>
                <div class="campo">
                    <label for="foto">Foto de perfil</label>
                    <input type="file" name="foto" id="foto" accept="image/jpeg,image/png,image/webp" required>
                </div>
                <button type="submit">Registrar usuario</button>
            </form>

            <div class="enlace-login">
                <p>¿Ya tienes una cuenta? <a href="login.php">Iniciar sesión</a></p>
            </div>
        </div>
    </div>
</body>
</html>
