const pool = require('../database/pool');
const { hashPassword } = require('../utils/hash');
const {
  findAllUsers,
  findUserById,
  findUserByIdWithPassword,
  findUserByEmail,
  createUser,
  updateUser,
  deleteUser,
  findUserByEmailOrId,
} = require('../database/queries/userQueries');

const getUsers = async () => {
  const result = await pool.query(findAllUsers);
  return result.rows;
};

const getUserById = async (id) => {
  const result = await pool.query(findUserById, [id]);
  return result.rows[0];
};

const getUserByEmail = async (email) => {
  const result = await pool.query(findUserByEmail, [email]);
  return result.rows[0];
};

const createUserRecord = async ({ nombre, email, password, rol = 'user' }) => {
  const existing = await getUserByEmail(email);
  if (existing) {
    const error = new Error('El email ya está registrado.');
    error.status = 409;
    throw error;
  }

  const hashedPassword = await hashPassword(password);
  const result = await pool.query(createUser, [nombre, email, hashedPassword, rol]);
  return result.rows[0];
};

const updateUserRecord = async (id, { nombre, email, password, rol }) => {
  const existsResult = await pool.query(findUserByIdWithPassword, [id]);
  const exists = existsResult.rows[0];
  if (!exists) {
    const error = new Error('Usuario no encontrado.');
    error.status = 404;
    throw error;
  }

  const conflict = await pool.query(findUserByEmailOrId, [email, id]);
  if (conflict.rows.length) {
    const error = new Error('El email ya pertenece a otro usuario.');
    error.status = 409;
    throw error;
  }

  const hashedPassword = password ? await hashPassword(password) : exists.password;
  const finalPassword = password ? hashedPassword : exists.password;
  const updateResult = await pool.query(updateUser, [nombre || exists.nombre, email || exists.email, finalPassword, rol || exists.rol, id]);
  return updateResult.rows[0];
};

const deleteUserRecord = async (id) => {
  const result = await pool.query(deleteUser, [id]);
  return result.rowCount > 0;
};

module.exports = { getUsers, getUserById, createUserRecord, updateUserRecord, deleteUserRecord };
