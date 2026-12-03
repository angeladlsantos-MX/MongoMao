<?php
// Página de diagnóstico: comprueba la conexión con MongoDB (bórrala al terminar)
require_once __DIR__ . '/config/conexion.php';
header('Content-Type: text/plain; charset=utf-8');
try {
    $cliente->selectDatabase('admin')->command(['ping' => 1]);
    echo "Conexión con MongoDB: OK\n";
    echo "Base de datos: tienda_db\n";
    echo "Colección: usuarios\n";
    echo "Usuarios registrados: " . $usuarios->countDocuments() . "\n";
} catch (Exception $ex) {
    echo "No se pudo conectar: " . $ex->getMessage() . "\n";
}
