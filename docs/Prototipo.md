# Prototipos del Sistema — Sistema de Gestión de Biblioteca

# 1. Descripción General

Los prototipos representan el diseño visual preliminar del Sistema de Gestión de Biblioteca.

El objetivo es definir:

* estructura visual
* navegación
* distribución de componentes
* interacción del usuario
* experiencia de usuario (UX)

Los prototipos servirán como guía para el desarrollo del frontend del sistema.

---

# 2. Diseño General del Sistema

El sistema tendrá una interfaz web responsiva con:

* menú lateral
* barra superior
* panel administrativo
* formularios
* tablas dinámicas

---

# 3. Flujo de Navegación

```text id="l0uqxz"
Login
  ↓
Dashboard
  ↓
├── Gestión de Libros
├── Gestión de Usuarios
├── Gestión de Préstamos
└── Gestión de Devoluciones
```

---

# 4. Pantalla de Inicio de Sesión

## Objetivo

Permitir autenticación segura de usuarios.

---

## Componentes

* logo del sistema
* campo correo electrónico
* campo contraseña
* botón iniciar sesión

---

## Wireframe

```text id="pjhty3"
+----------------------------------+
|      Sistema Biblioteca          |
+----------------------------------+

        [ Correo Electrónico ]

        [ Contraseña ]

            [ Ingresar ]

+----------------------------------+
```

---

# 5. Dashboard Principal

## Objetivo

Mostrar información general del sistema.

---

## Componentes

* menú lateral
* estadísticas
* accesos rápidos
* resumen general

---

## Información Mostrada

* total de libros
* usuarios registrados
* préstamos activos
* devoluciones realizadas

---

## Wireframe

```text id="pnclga"
+------------------------------------------------+
| Navbar                                         |
+------------+-----------------------------------+
|            |                                   |
| Menú       |      Dashboard                    |
|            |                                   |
| - Libros   |  [ Libros ] [ Usuarios ]          |
| - Usuarios |                                   |
| - Prest.   |  [ Prestamos ] [ Devoluciones ]   |
| - Logout   |                                   |
|            |                                   |
+------------+-----------------------------------+
```

---

# 6. Pantalla Gestión de Libros

## Objetivo

Administrar libros registrados en el sistema.

---

## Componentes

* tabla de libros
* buscador
* botón agregar libro
* botón editar
* botón eliminar

---

## Campos del Libro

* código
* título
* autor
* categoría
* editorial
* año
* stock

---

## Wireframe

```text id="hhtgk8"
+------------------------------------------------------+
| Gestión de Libros                                   |
+------------------------------------------------------+

[ Buscar Libro ]              [ + Agregar Libro ]

+------------------------------------------------------+
| Código | Título | Autor | Categoría | Stock | Acción |
+------------------------------------------------------+
| LIB01  | Clean  | Martin| Program.  | 10    | Editar |
+------------------------------------------------------+
```

---

# 7. Formulario Registrar Libro

## Objetivo

Registrar nuevos libros.

---

## Componentes

* formulario
* validaciones
* botón guardar
* botón cancelar

---

## Wireframe

```text id="gb8gjf"
+--------------------------------------+
| Registrar Libro                      |
+--------------------------------------+

Código:        [____________]

Título:        [____________]

Autor:         [____________]

Categoría:     [____________]

Editorial:     [____________]

Año:           [____________]

Stock:         [____________]

        [ Guardar ]
        [ Cancelar ]

+--------------------------------------+
```

---

# 8. Pantalla Gestión de Usuarios

## Objetivo

Administrar usuarios registrados.

---

## Componentes

* tabla de usuarios
* formulario de registro
* botón editar
* botón eliminar

---

## Wireframe

```text id="vov5aq"
+------------------------------------------------------+
| Gestión de Usuarios                                 |
+------------------------------------------------------+

[ Buscar Usuario ]          [ + Nuevo Usuario ]

+------------------------------------------------------+
| Nombre | Email | Rol | Estado | Acción              |
+------------------------------------------------------+
| Juan   | mail  | admin | activo | Editar             |
+------------------------------------------------------+
```

---

# 9. Pantalla Gestión de Préstamos

## Objetivo

Registrar préstamos de libros.

---

## Componentes

* selección de usuario
* selección de libro
* fecha préstamo
* fecha devolución

---

## Wireframe

```text id="8vk4ih"
+--------------------------------------+
| Registrar Préstamo                   |
+--------------------------------------+

Usuario:        [ Seleccionar ]

Libro:          [ Seleccionar ]

Fecha Inicio:   [____________]

Fecha Fin:      [____________]

        [ Registrar ]

+--------------------------------------+
```

---

# 10. Pantalla Gestión de Devoluciones

## Objetivo

Registrar devolución de libros.

---

## Componentes

* listado de préstamos
* botón devolver

---

## Wireframe

```text id="znly4g"
+------------------------------------------------------+
| Gestión de Devoluciones                             |
+------------------------------------------------------+

+------------------------------------------------------+
| Usuario | Libro | Fecha | Estado | Acción           |
+------------------------------------------------------+
| Juan    | Clean | 27/05 | Prest. | Devolver         |
+------------------------------------------------------+
```

---

# 11. Diseño Responsivo

El sistema deberá adaptarse a:

* computadoras
* tablets
* dispositivos móviles

---

# 12. Estilo Visual

## Colores

* azul oscuro
* blanco
* gris claro

---

## Diseño

* interfaz moderna
* navegación simple
* diseño limpio
* experiencia intuitiva

---

# 13. Componentes UI

## Botones

* agregar
* editar
* eliminar
* guardar
* cancelar

---

## Formularios

* login
* libros
* usuarios
* préstamos

---

## Tablas

* listado de libros
* listado de usuarios
* historial de préstamos

---

# 14. Tecnologías Frontend

* Next.js
* React
* TailwindCSS

---

# 15. Futuras Mejoras

* modo oscuro
* gráficos estadísticos
* notificaciones
* búsqueda avanzada
* filtros dinámicos

---

# 16. Conclusión

Los prototipos definidos permitirán desarrollar una interfaz organizada, intuitiva y funcional, sirviendo como guía visual para la implementación del frontend del Sistema de Gestión de Biblioteca.
