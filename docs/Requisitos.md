# Sistema de Gestión de Biblioteca

# 1. Descripción del Sistema

El Sistema de Gestión de Biblioteca es una aplicación web desarrollada para optimizar y automatizar los procesos administrativos de una biblioteca. El sistema permitirá gestionar libros, usuarios, préstamos y devoluciones mediante una plataforma digital accesible y segura.

El software busca reducir el manejo manual de información, mejorar el control de préstamos y facilitar la administración general de la biblioteca.

---

# 2. Problema

Actualmente, muchas bibliotecas realizan el control de libros y préstamos de manera manual o mediante herramientas no integradas, generando problemas como:

* pérdida de información
* dificultad para controlar préstamos
* errores en registros
* falta de control del stock de libros
* demora en la búsqueda de información
* poca organización administrativa

Estas limitaciones afectan la eficiencia de la gestión bibliotecaria y generan retrasos en los procesos internos.

---

# 3. Objetivos

## 3.1 Objetivo General

Desarrollar un sistema web de gestión de biblioteca que permita administrar libros, usuarios y préstamos de manera eficiente, segura y organizada.

---

## 3.2 Objetivos Específicos

* Registrar y administrar libros disponibles en la biblioteca.
* Gestionar usuarios del sistema.
* Registrar préstamos y devoluciones de libros.
* Implementar autenticación de usuarios.
* Facilitar la búsqueda rápida de libros.
* Generar una interfaz amigable e intuitiva.
* Mantener la información almacenada de forma segura.

---

# 4. Alcance

El sistema permitirá:

* gestión de usuarios
* gestión de libros
* registro de préstamos
* registro de devoluciones
* autenticación mediante inicio de sesión
* control de disponibilidad de libros
* visualización de información mediante panel administrativo

El sistema será desarrollado como una aplicación web responsiva accesible desde navegadores modernos.

---

# 5. Actores del Sistema

## 5.1 Administrador

Responsable de administrar completamente el sistema.

Funciones:

* registrar libros
* editar libros
* eliminar libros
* registrar usuarios
* visualizar préstamos
* administrar el sistema

---

## 5.2 Bibliotecario

Responsable de la gestión operativa de préstamos y devoluciones.

Funciones:

* registrar préstamos
* registrar devoluciones
* consultar libros
* consultar usuarios

---

# 6. Requisitos Funcionales

## RF-01 Inicio de Sesión

El sistema deberá permitir el inicio de sesión mediante correo electrónico y contraseña.

---

## RF-02 Gestión de Usuarios

El sistema deberá permitir registrar, editar, eliminar y visualizar usuarios.

---

## RF-03 Gestión de Libros

El sistema deberá permitir registrar, editar, eliminar y visualizar libros.

---

## RF-04 Búsqueda de Libros

El sistema deberá permitir buscar libros por:

* título
* autor
* categoría
* código

---

## RF-05 Gestión de Préstamos

El sistema deberá permitir registrar préstamos de libros a usuarios.

---

## RF-06 Gestión de Devoluciones

El sistema deberá permitir registrar devoluciones y actualizar automáticamente el stock disponible.

---

## RF-07 Control de Disponibilidad

El sistema deberá impedir préstamos de libros sin stock disponible.

---

## RF-08 Panel Administrativo

El sistema deberá mostrar estadísticas generales:

* total de libros
* total de usuarios
* préstamos activos
* devoluciones realizadas

---

## RF-09 Cierre de Sesión

El sistema deberá permitir cerrar sesión de forma segura.

---

# 7. Requisitos No Funcionales

## RNF-01 Seguridad

El sistema deberá proteger las contraseñas mediante cifrado.

---

## RNF-02 Rendimiento

El sistema deberá responder las solicitudes en un tiempo menor a 3 segundos.

---

## RNF-03 Usabilidad

La interfaz deberá ser intuitiva y fácil de usar.

---

## RNF-04 Disponibilidad

El sistema deberá estar disponible para acceso desde navegadores modernos.

---

## RNF-05 Escalabilidad

El sistema deberá permitir futuras ampliaciones y nuevos módulos.

---

## RNF-06 Compatibilidad

El sistema deberá funcionar correctamente en:

* Google Chrome
* Microsoft Edge
* Mozilla Firefox

---

# 8. Casos de Uso

## CU-01 Iniciar Sesión

Actor:

* Administrador
* Bibliotecario

Descripción:
El usuario ingresa sus credenciales para acceder al sistema.

---

## CU-02 Registrar Libro

Actor:

* Administrador

Descripción:
Permite registrar nuevos libros en la biblioteca.

---

## CU-03 Registrar Usuario

Actor:

* Administrador

Descripción:
Permite registrar nuevos usuarios en el sistema.

---

## CU-04 Registrar Préstamo

Actor:

* Bibliotecario

Descripción:
Permite registrar el préstamo de un libro disponible.

---

## CU-05 Registrar Devolución

Actor:

* Bibliotecario

Descripción:
Permite registrar la devolución de un libro prestado.

---

# 9. Reglas del Negocio

* Un libro no podrá ser prestado si no existe stock disponible.
* Cada usuario deberá tener un identificador único.
* Los préstamos deberán registrar fecha de inicio y devolución.
* Solo el administrador podrá eliminar registros.
* Las contraseñas deberán almacenarse cifradas.

---

# 10. Tecnologías Utilizadas

## Frontend

* Next.js
* React
* TailwindCSS

## Backend

* Node.js
* Express.js

## Base de Datos

* PostgreSQL

## Herramientas

* Visual Studio Code
* Git
* GitHub
* Postman
* Figma

├── 01-requisitos.md
├── 02-base-datos.md
├── 03-api.md
├── 04-pruebas.md
├── 05-despliegue.md
└── README.md