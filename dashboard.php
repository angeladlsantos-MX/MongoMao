<?php
require_once __DIR__ . '/config/conexion.php';
requerir_login();
$u = $_SESSION['usuario'];

// Indicadores del inventario
$totalProductos  = $productos->countDocuments();
$totalCategorias = count($productos->distinct('categoria'));
$totalUsuarios   = $usuarios->countDocuments();
$fotoPerfil      = foto_url($u['foto']);
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>
<body class="pagina-privada">
    <?php include __DIR__ . '/config/barra.php'; ?>

    <main class="contenido">
        <?php mostrar_flash(); ?>

        <section class="perfil perfil-compacto">
            <?php if ($fotoPerfil): ?>
                <img class="foto-perfil" src="<?= e($fotoPerfil) ?>" alt="Foto de <?= e($u['nombre']) ?>">
            <?php else: ?>
                <div class="foto-perfil sin-foto">👤</div>
            <?php endif; ?>
            <div class="perfil-datos">
                <h1>Hola, <?= e($u['nombre']) ?></h1>
                <p class="perfil-linea"><?= e($u['correo']) ?></p>
                <p class="perfil-linea mono">ID: <?= e($u['id']) ?></p>
            </div>
        </section>

        <h2 class="subtitulo-seccion">Resumen del inventario</h2>
        <section class="stats">
            <div class="stat"><span class="stat-num"><?= $totalProductos ?></span><span class="stat-txt">Productos registrados</span></div>
            <div class="stat"><span class="stat-num"><?= $totalCategorias ?></span><span class="stat-txt">Categorías</span></div>
            <div class="stat"><span class="stat-num"><?= $totalUsuarios ?></span><span class="stat-txt">Usuarios registrados</span></div>
        </section>

        <h2 class="subtitulo-seccion">Módulos</h2>
        <section class="modulos">
            <a class="modulo" href="productos/index.php"><span>📦</span><strong>Inventario</strong><small>Consultar, buscar y filtrar productos</small></a>
            <a class="modulo" href="productos/nuevo.php"><span>➕</span><strong>Nuevo producto</strong><small>Registrar un producto con su foto</small></a>
            <a class="modulo" href="listar_usuarios.php"><span>👥</span><strong>Usuarios</strong><small>Ver y administrar usuarios</small></a>
            <a class="modulo" href="logout.php"><span>🚪</span><strong>Cerrar sesión</strong><small>Salir del sistema</small></a>
        </section>
    </main>
</body>
</html>
