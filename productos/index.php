<?php
require_once __DIR__ . '/../config/conexion.php';
requerir_login();
$base = '../';

// ---- Búsqueda y filtros ----
$q   = trim($_GET['q'] ?? '');
$cat = trim($_GET['categoria'] ?? '');
$min = $_GET['min'] ?? '';
$max = $_GET['max'] ?? '';

$filtro = [];
if ($q !== '') {
    $rx = new MongoDB\BSON\Regex(preg_quote($q), 'i');
    $filtro['$or'] = [['nombre' => $rx], ['codigo' => $rx]];
}
if ($cat !== '') $filtro['categoria'] = $cat;
$precio = [];
if (is_numeric($min)) $precio['$gte'] = (float) $min;
if (is_numeric($max)) $precio['$lte'] = (float) $max;
if ($precio) $filtro['precio'] = $precio;

$lista      = $productos->find($filtro, ['sort' => ['nombre' => 1]])->toArray();
$categorias = $productos->distinct('categoria');
sort($categorias);
$hayFiltros = $filtro !== [];
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventario de productos</title>
    <link rel="stylesheet" href="../css/estilos.css">
</head>
<body class="pagina-privada">
    <?php include __DIR__ . '/../config/barra.php'; ?>

    <main class="contenido">
        <div class="encabezado">
            <h1 class="titulo-pagina">Inventario <span class="contador"><?= count($lista) ?></span></h1>
            <a class="btn" href="nuevo.php">+ Nuevo producto</a>
        </div>
        <?php mostrar_flash(); ?>

        <form class="filtros" method="GET">
            <input type="search" name="q" value="<?= e($q) ?>" placeholder="Buscar por nombre o código">
            <select name="categoria">
                <option value="">Todas las categorías</option>
                <?php foreach ($categorias as $c): ?>
                    <option value="<?= e($c) ?>" <?= $c === $cat ? 'selected' : '' ?>><?= e($c) ?></option>
                <?php endforeach; ?>
            </select>
            <input type="number" name="min" value="<?= e($min) ?>" placeholder="Precio mín." min="0" step="0.01">
            <input type="number" name="max" value="<?= e($max) ?>" placeholder="Precio máx." min="0" step="0.01">
            <button type="submit">Filtrar</button>
            <?php if ($hayFiltros): ?><a class="btn btn-sec" href="index.php">Limpiar</a><?php endif; ?>
        </form>

        <?php if (!$lista): ?>
            <p class="vacio"><?= $hayFiltros ? 'Ningún producto coincide con la búsqueda.' : 'Todavía no hay productos. ¡Registra el primero!' ?></p>
        <?php endif; ?>

        <div class="grid-productos">
            <?php foreach ($lista as $p): ?>
                <?php $f = foto_url($p['foto'] ?? '', '../'); $cant = (int) ($p['cantidad'] ?? 0); ?>
                <article class="producto">
                    <?php if ($f): ?><img src="<?= e($f) ?>" alt="<?= e($p['nombre']) ?>"><?php else: ?><div class="sin-foto">📦</div><?php endif; ?>
                    <div class="producto-info">
                        <span class="codigo"><?= e($p['codigo']) ?></span>
                        <h2><?= e($p['nombre']) ?></h2>
                        <p class="desc"><?= e($p['descripcion'] ?? '') ?></p>
                        <div class="producto-meta">
                            <span class="badge"><?= e($p['categoria']) ?></span>
                            <span class="badge <?= $cant <= 5 ? 'badge-alerta' : 'badge-ok' ?>"><?= $cant ?> en stock</span>
                        </div>
                        <p class="precio">$<?= number_format((float) $p['precio'], 2) ?></p>
                        <div class="producto-acciones">
                            <a class="btn btn-sec" href="editar.php?id=<?= e((string) $p['_id']) ?>">Editar</a>
                            <form action="eliminar.php" method="POST"
                                  onsubmit="return confirm('¿Eliminar «<?= e(addslashes($p['nombre'])) ?>»? Esta acción no se puede deshacer.');">
                                <input type="hidden" name="id" value="<?= e((string) $p['_id']) ?>">
                                <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                                <button type="submit" class="btn-peligro">Eliminar</button>
                            </form>
                        </div>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </main>
</body>
</html>
