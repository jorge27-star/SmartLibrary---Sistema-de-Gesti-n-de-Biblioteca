const findAllUsers = `SELECT id, nombre, email, rol, created_at FROM usuarios ORDER BY created_at DESC`;
const findUserById = `SELECT id, nombre, email, rol, created_at FROM usuarios WHERE id = $1`;
const findUserByIdWithPassword = `SELECT id, nombre, email, password, rol, created_at FROM usuarios WHERE id = $1`;
const findUserByEmail = `SELECT id, nombre, email, password, rol, created_at FROM usuarios WHERE email = $1`;
const createUser = `INSERT INTO usuarios (nombre, email, password, rol) VALUES ($1, $2, $3, $4) RETURNING id, nombre, email, rol, created_at`;
const updateUser = `UPDATE usuarios SET nombre = $1, email = $2, password = $3, rol = $4 WHERE id = $5 RETURNING id, nombre, email, rol, created_at`;
const deleteUser = `DELETE FROM usuarios WHERE id = $1`;
const findUserByEmailOrId = `SELECT id FROM usuarios WHERE email = $1 AND id != $2`;
module.exports = { findAllUsers, findUserById, findUserByIdWithPassword, findUserByEmail, createUser, updateUser, deleteUser, findUserByEmailOrId };
