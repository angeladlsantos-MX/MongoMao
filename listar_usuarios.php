<?php
require_once __DIR__ . '/config/conexion.php';
requerir_login();

$lista = $usuarios->find([], ['sort' => ['fecha_registro' => -1]])->toArray();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Usuarios registrados</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body class="pagina-privada">
    <?php include __DIR__ . '/config/barra.php'; ?>

    <main class="contenido">
        <h1 class="titulo-pagina">Usuarios registrados <span class="contador"><?= count($lista) ?></span></h1>
        <?php mostrar_flash(); ?>

        <?php if (!$lista): ?>
            <p class="vacio">Todavía no hay usuarios registrados.</p>
        <?php endif; ?>

        <div class="grid-usuarios">
            <?php foreach ($lista as $usr): ?>
                <article class="tarjeta">
                    <?php $f = foto_url($usr['foto']); ?>
                    <?php if ($f): ?><img src="<?= e($f) ?>" alt="Foto de <?= e($usr['nombre']) ?>"><?php else: ?><div class="sin-foto">👤</div><?php endif; ?>
                    <h2><?= e($usr['nombre']) ?></h2>
                    <p><?= e($usr['edad']) ?> años</p>
                    <p class="correo"><?= e($usr['correo']) ?></p>

                    <form action="eliminar_usuarios.php" method="POST"
                          onsubmit="return confirm('¿Eliminar a <?= e(addslashes($usr['nombre'])) ?>? Esta acción no se puede deshacer.');">
                        <input type="hidden" name="id" value="<?= e((string) $usr['_id']) ?>">
                        <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                        <button type="submit" class="btn-peligro">Eliminar</button>
                    </form>
                </article>
            <?php endforeach; ?>
        </div>
    </main>
</body>
</html>
