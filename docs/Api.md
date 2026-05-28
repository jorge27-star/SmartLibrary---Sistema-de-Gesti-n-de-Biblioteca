# API REST — Sistema de Gestión de Biblioteca

# 1. Descripción General

La API REST del Sistema de Gestión de Biblioteca permitirá la comunicación entre el frontend y la base de datos mediante servicios HTTP.

La API será desarrollada utilizando:

* Node.js
* Express.js
* PostgreSQL

La arquitectura utilizada será tipo REST, permitiendo operaciones CRUD sobre los recursos del sistema.

---

# 2. Arquitectura de la API

```text
Frontend (Next.js)
        ↓
API REST (Express.js)
        ↓
PostgreSQL
```

---

# 3. URL Base

```text
http://localhost:3001/api
```

---

# 4. Formato de Respuesta

La API utilizará formato JSON.

---

## Respuesta Exitosa

```json
{
  "success": true,
  "message": "Operación realizada correctamente",
  "data": {}
}
```

---

## Respuesta de Error

```json
{
  "success": false,
  "message": "Ocurrió un error"
}
```

---

# 5. Módulo de Autenticación

---

# 5.1 Iniciar Sesión

## Endpoint

```http
POST /api/auth/login
```

---

## Descripción

Permite autenticar usuarios mediante correo y contraseña.

---

## Body

```json
{
  "email": "admin@biblioteca.com",
  "password": "123456"
}
```

---

## Respuesta Exitosa

```json
{
  "success": true,
  "token": "jwt_token",
  "user": {
    "id": 1,
    "nombre": "Administrador",
    "rol": "admin"
  }
}
```

---

# 5.2 Cerrar Sesión

## Endpoint

```http
POST /api/auth/logout
```

---

## Descripción

Permite cerrar la sesión del usuario autenticado.

---

# 6. Módulo de Usuarios

---

# 6.1 Obtener Usuarios

## Endpoint

```http
GET /api/usuarios
```

---

## Descripción

Obtiene la lista de usuarios registrados.

---

# 6.2 Obtener Usuario por ID

## Endpoint

```http
GET /api/usuarios/:id
```

---

# 6.3 Registrar Usuario

## Endpoint

```http
POST /api/usuarios
```

---

## Body

```json
{
  "nombre": "Juan Perez",
  "email": "juan@gmail.com",
  "password": "123456",
  "rol": "bibliotecario"
}
```

---

# 6.4 Actualizar Usuario

## Endpoint

```http
PUT /api/usuarios/:id
```

---

# 6.5 Eliminar Usuario

## Endpoint

```http
DELETE /api/usuarios/:id
```

---

# 7. Módulo de Libros

---

# 7.1 Obtener Libros

## Endpoint

```http
GET /api/libros
```

---

# 7.2 Obtener Libro por ID

## Endpoint

```http
GET /api/libros/:id
```

---

# 7.3 Registrar Libro

## Endpoint

```http
POST /api/libros
```

---

## Body

```json
{
  "codigo": "LIB001",
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "categoria": "Programación",
  "editorial": "Prentice Hall",
  "anio_publicacion": 2008,
  "stock": 10
}
```

---

# 7.4 Actualizar Libro

## Endpoint

```http
PUT /api/libros/:id
```

---

# 7.5 Eliminar Libro

## Endpoint

```http
DELETE /api/libros/:id
```

---

# 7.6 Buscar Libros

## Endpoint

```http
GET /api/libros/buscar?q=clean
```

---

## Descripción

Permite buscar libros por:

* título
* autor
* categoría
* código

---

# 8. Módulo de Préstamos

---

# 8.1 Obtener Préstamos

## Endpoint

```http
GET /api/prestamos
```

---

# 8.2 Registrar Préstamo

## Endpoint

```http
POST /api/prestamos
```

---

## Body

```json
{
  "usuario_id": 1,
  "libro_id": 1,
  "fecha_prestamo": "2026-05-27",
  "fecha_devolucion": "2026-06-05"
}
```

---

## Reglas

* El libro debe tener stock disponible.
* El usuario debe existir.
* El libro debe existir.

---

# 8.3 Registrar Devolución

## Endpoint

```http
PUT /api/prestamos/devolver/:id
```

---

## Descripción

Permite registrar la devolución de un libro prestado.

---

# 9. Seguridad de la API

---

# 9.1 Autenticación JWT

La API utilizará JSON Web Tokens (JWT) para autenticar usuarios.

---

# 9.2 Contraseñas

Las contraseñas serán almacenadas cifradas utilizando bcrypt.

---

# 9.3 Middleware de Seguridad

Se implementarán middlewares para:

* validación de tokens
* control de acceso
* validación de roles

---

# 10. Códigos de Estado HTTP

| Código | Descripción                |
| ------ | -------------------------- |
| 200    | Solicitud exitosa          |
| 201    | Recurso creado             |
| 400    | Solicitud incorrecta       |
| 401    | No autorizado              |
| 404    | Recurso no encontrado      |
| 500    | Error interno del servidor |

---

# 11. Estructura del Backend

```text
backend/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middlewares/
│   ├── config/
│   ├── database/
│   └── app.js
│
├── tests/
│
├── package.json
└── .env
```

---

# 12. Variables de Entorno

```env
PORT=3001

DB_HOST=localhost
DB_PORT=5432
DB_NAME=biblioteca_db
DB_USER=postgres
DB_PASSWORD=123456

JWT_SECRET=secret_key
```

---

# 13. Futuras Mejoras

La API permitirá futuras ampliaciones como:

* reservas de libros
* multas
* reportes PDF
* notificaciones
* historial de actividad
* auditoría

---

# 14. Conclusión

La API REST permitirá una comunicación eficiente y segura entre el frontend y la base de datos, garantizando escalabilidad, mantenibilidad y organización del sistema.
