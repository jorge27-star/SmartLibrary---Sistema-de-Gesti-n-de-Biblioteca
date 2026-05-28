# Base de Datos — Sistema de Gestión de Biblioteca

# 1. Descripción General

La base de datos del Sistema de Gestión de Biblioteca permitirá almacenar y administrar la información relacionada con:

* usuarios
* libros
* préstamos
* devoluciones
* autenticación

La base de datos será desarrollada utilizando PostgreSQL.

---

# 2. Motor de Base de Datos

## Sistema Gestor

PostgreSQL

## Características

* Base de datos relacional
* Código abierto
* Alta seguridad
* Escalable
* Compatible con aplicaciones web modernas

---

# 3. Modelo Entidad Relación

## Entidades Principales

* usuarios
* libros
* prestamos

---

# 4. Diseño de Tablas

---

# 4.1 Tabla: usuarios

Esta tabla almacenará la información de los usuarios del sistema.

| Campo      | Tipo de Dato | Restricción               |
| ---------- | ------------ | ------------------------- |
| id         | SERIAL       | PRIMARY KEY               |
| nombre     | VARCHAR(100) | NOT NULL                  |
| email      | VARCHAR(100) | UNIQUE NOT NULL           |
| password   | VARCHAR(255) | NOT NULL                  |
| rol        | VARCHAR(20)  | NOT NULL                  |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP |

---

## Script SQL

```sql
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

# 4.2 Tabla: libros

Esta tabla almacenará los libros disponibles en la biblioteca.

| Campo            | Tipo de Dato | Restricción          |
| ---------------- | ------------ | -------------------- |
| id               | SERIAL       | PRIMARY KEY          |
| codigo           | VARCHAR(20)  | UNIQUE NOT NULL      |
| titulo           | VARCHAR(200) | NOT NULL             |
| autor            | VARCHAR(100) | NOT NULL             |
| categoria        | VARCHAR(100) | NOT NULL             |
| editorial        | VARCHAR(100) | NOT NULL             |
| anio_publicacion | INT          | NOT NULL             |
| stock            | INT          | NOT NULL             |
| estado           | VARCHAR(20)  | DEFAULT 'disponible' |

---

## Script SQL

```sql
CREATE TABLE libros (
    id SERIAL PRIMARY KEY,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    editorial VARCHAR(100) NOT NULL,
    anio_publicacion INT NOT NULL,
    stock INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'disponible'
);
```

---

# 4.3 Tabla: prestamos

Esta tabla almacenará los préstamos realizados.

| Campo            | Tipo de Dato | Restricción               |
| ---------------- | ------------ | ------------------------- |
| id               | SERIAL       | PRIMARY KEY               |
| usuario_id       | INT          | FOREIGN KEY               |
| libro_id         | INT          | FOREIGN KEY               |
| fecha_prestamo   | DATE         | NOT NULL                  |
| fecha_devolucion | DATE         | NOT NULL                  |
| estado           | VARCHAR(20)  | DEFAULT 'prestado'        |
| created_at       | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP |

---

## Script SQL

```sql
CREATE TABLE prestamos (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    libro_id INT NOT NULL,
    fecha_prestamo DATE NOT NULL,
    fecha_devolucion DATE NOT NULL,
    estado VARCHAR(20) DEFAULT 'prestado',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_usuario
        FOREIGN KEY(usuario_id)
        REFERENCES usuarios(id),

    CONSTRAINT fk_libro
        FOREIGN KEY(libro_id)
        REFERENCES libros(id)
);
```

---

# 5. Relaciones de la Base de Datos

## usuarios → prestamos

Un usuario puede tener muchos préstamos.

Relación:

* Uno a muchos (1:N)

---

## libros → prestamos

Un libro puede aparecer en muchos préstamos.

Relación:

* Uno a muchos (1:N)

---

# 6. Reglas de Integridad

* El correo electrónico del usuario deberá ser único.
* El código del libro deberá ser único.
* No se permitirá registrar préstamos sin usuario.
* No se permitirá registrar préstamos sin libro.
* El stock no podrá ser negativo.

---

# 7. Consideraciones de Seguridad

* Las contraseñas serán almacenadas cifradas.
* Se utilizarán llaves foráneas para mantener integridad referencial.
* Se controlará el acceso mediante roles.

---

# 8. Datos de Prueba

## Usuario Administrador

```sql
INSERT INTO usuarios(nombre, email, password, rol)
VALUES (
    'Administrador',
    'admin@biblioteca.com',
    '123456',
    'admin'
);
```

---

## Libro de Ejemplo

```sql
INSERT INTO libros(
    codigo,
    titulo,
    autor,
    categoria,
    editorial,
    anio_publicacion,
    stock
)
VALUES (
    'LIB001',
    'Clean Code',
    'Robert C. Martin',
    'Programación',
    'Prentice Hall',
    2008,
    10
);
```

---

# 9. Futuras Mejoras

La base de datos permitirá futuras ampliaciones como:

* multas
* reservas de libros
* historial de actividad
* reportes avanzados
* categorías dinámicas
* auditoría del sistema

---

# 10. Conclusión

La estructura de base de datos propuesta permitirá gestionar de manera eficiente y segura la información del Sistema de Gestión de Biblioteca, garantizando integridad, escalabilidad y facilidad de mantenimiento.
