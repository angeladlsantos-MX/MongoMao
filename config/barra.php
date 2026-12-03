<?php $base = $base ?? ''; ?>
<header class="barra">
    <a class="barra-marca" href="<?= $base ?>dashboard.php">📦 MongoMao</a>
    <nav class="barra-links">
        <a href="<?= $base ?>dashboard.php">Inicio</a>
        <a href="<?= $base ?>productos/index.php">Productos</a>
        <a href="<?= $base ?>listar_usuarios.php">Usuarios</a>
        <a href="<?= $base ?>logout.php" class="barra-salir">Cerrar sesión</a>
    </nav>
</header>
