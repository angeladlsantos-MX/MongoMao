# MongoMao – Sistema de Inventario (PHP + MongoDB)

## Estructura
```
MongoMao/
├── config/            conexion.php (MongoDB), sesion.php (sesiones, CSRF, mensajes),
│                      imagenes.php (subida/borrado de fotos), barra.php (menú)
├── css/estilos.css    hoja de estilos única
├── uploads/
│   ├── usuarios/      fotos de perfil
│   └── productos/     fotos de productos
├── productos/         index.php (listado, búsqueda, filtros), nuevo.php, editar.php, eliminar.php
├── base_de_datos/     estructura_mongodb.json
├── formulario.php + guardar.php          registro de usuarios
├── login.php + procesar_login.php        inicio de sesión
├── dashboard.php                         panel con indicadores y módulos
├── listar_usuarios.php + eliminar_usuarios.php
├── logout.php   index.php   probar_conexion.php
└── vendor/            librería mongodb/mongodb (Composer)
```
## Requisitos
PHP 8+ con la extensión `mongodb` activa, MongoDB en `localhost:27017`, Apache (XAMPP).
Abrir: `http://localhost/MongoMao/`
