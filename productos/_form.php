<?php /* Formulario compartido por nuevo.php y editar.php. Variables: $p (valores), $error, $esEdicion, $fotoActual */ ?>
<?php if ($error): ?><div class="alerta alerta-error"><?= e($error) ?></div><?php endif; ?>

<form class="form-producto" method="POST" enctype="multipart/form-data">
    <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">

    <div class="campo">
        <label for="codigo">Código de producto</label>
        <input type="text" name="codigo" id="codigo" value="<?= e($p['codigo']) ?>" placeholder="P001" maxlength="20" required>
    </div>
    <div class="campo">
        <label for="categoria">Categoría</label>
        <input type="text" name="categoria" id="categoria" value="<?= e($p['categoria']) ?>" placeholder="Tecnología" maxlength="50" list="lista-categorias" required>
        <datalist id="lista-categorias">
            <?php foreach ($categoriasExistentes as $c): ?><option value="<?= e($c) ?>"><?php endforeach; ?>
        </datalist>
    </div>
    <div class="campo ancho">
        <label for="nombre">Nombre del producto</label>
        <input type="text" name="nombre" id="nombre" value="<?= e($p['nombre']) ?>" placeholder="Laptop Dell" maxlength="100" required>
    </div>
    <div class="campo ancho">
        <label for="descripcion">Descripción</label>
        <textarea name="descripcion" id="descripcion" rows="3" maxlength="500" placeholder="Describe el producto"><?= e($p['descripcion']) ?></textarea>
    </div>
    <div class="campo">
        <label for="cantidad">Cantidad disponible</label>
        <input type="number" name="cantidad" id="cantidad" value="<?= e($p['cantidad']) ?>" min="0" step="1" required>
    </div>
    <div class="campo">
        <label for="precio">Precio (MXN)</label>
        <input type="number" name="precio" id="precio" value="<?= e($p['precio']) ?>" min="0" step="0.01" required>
    </div>
    <div class="campo ancho">
        <label for="foto">Fotografía del producto<?= $esEdicion ? ' (deja vacío para conservar la actual)' : '' ?></label>
        <?php if ($esEdicion && $fotoActual): ?>
            <img class="foto-actual" src="<?= e($fotoActual) ?>" alt="Foto actual">
        <?php endif; ?>
        <input type="file" name="foto" id="foto" accept="image/jpeg,image/png,image/webp" <?= $esEdicion ? '' : 'required' ?>>
    </div>

    <div class="acciones ancho">
        <button type="submit"><?= $esEdicion ? 'Guardar cambios' : 'Registrar producto' ?></button>
        <a class="btn btn-sec" href="index.php">Cancelar</a>
    </div>
</form>
