<?php
// Conexión a MongoDB: base "tienda_db" con las colecciones "usuarios" y "productos"
// (las colecciones se crean solas al guardar el primer documento)
require_once __DIR__ . '/../vendor/autoload.php';
require_once __DIR__ . '/sesion.php';
require_once __DIR__ . '/imagenes.php';

try {
    $cliente   = new MongoDB\Client('mongodb://localhost:27017');
    $db        = $cliente->tienda_db;
    $usuarios  = $db->usuarios;
    $productos = $db->productos;
} catch (Exception $e) {
    die('Error al conectar a MongoDB: ' . $e->getMessage());
}
