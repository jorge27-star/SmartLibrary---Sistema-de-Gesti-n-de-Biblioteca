# Pruebas del Sistema — Sistema de Gestión de Biblioteca

# 1. Descripción General

Las pruebas del sistema permitirán verificar el correcto funcionamiento de los módulos desarrollados en el Sistema de Gestión de Biblioteca.

El objetivo principal es garantizar:

* funcionamiento correcto
* estabilidad
* seguridad
* validación de datos
* cumplimiento de requisitos

Las pruebas serán realizadas sobre:

* backend
* API REST
* validaciones
* autenticación
* operaciones CRUD

---

# 2. Tipos de Pruebas

## 2.1 Pruebas Unitarias

Permiten validar funciones individuales del sistema.

Ejemplos:

* validación de stock
* autenticación
* registro de préstamos

---

## 2.2 Pruebas Funcionales

Permiten verificar el comportamiento general del sistema.

Ejemplos:

* inicio de sesión
* registrar libros
* devolver libros

---

## 2.3 Pruebas de Integración

Permiten verificar la comunicación entre:

* frontend
* backend
* base de datos

---

# 3. Herramientas Utilizadas

| Herramienta        | Uso                  |
| ------------------ | -------------------- |
| Jest               | Pruebas unitarias    |
| Postman            | Pruebas API          |
| PostgreSQL         | Validación de datos  |
| Visual Studio Code | Desarrollo y testing |

---

# 4. Entorno de Pruebas

## Backend

* Node.js
* Express.js

---

## Base de Datos

* PostgreSQL

---

## Frontend

* Next.js
* React

---

# 5. Casos de Prueba

---

# CP-01 Inicio de Sesión Correcto

## Descripción

Verificar que un usuario pueda iniciar sesión con credenciales válidas.

---

## Entrada

```json id="jlwmxf"
{
  "email": "admin@biblioteca.com",
  "password": "123456"
}
```

---

## Resultado Esperado

* Inicio de sesión exitoso
* Retorno de token JWT
* Acceso al dashboard

---

# CP-02 Inicio de Sesión Incorrecto

## Descripción

Verificar que el sistema rechace credenciales inválidas.

---

## Entrada

```json id="nlz4v4"
{
  "email": "admin@biblioteca.com",
  "password": "incorrecta"
}
```

---

## Resultado Esperado

* Mensaje de error
* Acceso denegado

---

# CP-03 Registro de Libro

## Descripción

Verificar que el administrador pueda registrar libros.

---

## Resultado Esperado

* Libro registrado correctamente
* Registro almacenado en la base de datos

---

# CP-04 Registro de Usuario

## Descripción

Verificar que el sistema permita registrar usuarios correctamente.

---

## Resultado Esperado

* Usuario registrado correctamente

---

# CP-05 Registro de Préstamo

## Descripción

Verificar que un libro pueda ser prestado si existe stock disponible.

---

## Resultado Esperado

* Préstamo registrado
* Stock actualizado

---

# CP-06 Préstamo sin Stock

## Descripción

Verificar que el sistema impida préstamos de libros sin stock.

---

## Resultado Esperado

* Mensaje de error
* Préstamo rechazado

---

# CP-07 Registro de Devolución

## Descripción

Verificar que el sistema permita registrar devoluciones correctamente.

---

## Resultado Esperado

* Devolución registrada
* Stock incrementado

---

# 6. Pruebas Unitarias

---

# 6.1 Validación de Stock

## Función

```javascript id="lz0w0r"
function hayStock(stock) {
    return stock > 0;
}
```

---

## Prueba

```javascript id="1c5n1v"
test("Debe retornar true si hay stock", () => {
    expect(hayStock(5)).toBe(true);
});
```

---

## Resultado Esperado

La prueba deberá ejecutarse correctamente.

---

# 6.2 Validación de Correo

## Función

```javascript id="fs9bxu"
function validarEmail(email) {
    return email.includes("@");
}
```

---

## Prueba

```javascript id="5dh5zs"
test("Debe validar correo correctamente", () => {
    expect(validarEmail("correo@gmail.com")).toBe(true);
});
```

---

# 7. Validaciones del Sistema

El sistema deberá validar:

* correos duplicados
* libros duplicados
* stock negativo
* campos vacíos
* credenciales inválidas
* acceso no autorizado

---

# 8. Pruebas de API

Las pruebas API serán realizadas utilizando Postman.

---

# Endpoint de Ejemplo

```http id="i10xov"
POST /api/auth/login
```

---

## Respuesta Esperada

```json id="4qru5q"
{
  "success": true,
  "token": "jwt_token"
}
```

---

# 9. Manejo de Errores

El sistema deberá manejar:

* errores de autenticación
* errores de conexión
* errores de validación
* errores internos del servidor

---

# 10. Resultados Esperados

Se espera que el sistema:

* funcione correctamente
* mantenga integridad de datos
* responda adecuadamente ante errores
* permita operaciones CRUD completas
* garantice seguridad básica

---

# 11. Futuras Mejoras

Se podrán implementar:

* pruebas automatizadas avanzadas
* pruebas de rendimiento
* pruebas de carga
* pruebas de seguridad
* integración continua

---

# 12. Conclusión

Las pruebas realizadas permitirán garantizar la calidad, estabilidad y correcto funcionamiento del Sistema de Gestión de Biblioteca antes de su despliegue final.
