const jwt = require('jsonwebtoken');
const pool = require('../database/pool');
const { comparePassword } = require('../utils/hash');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config');
const { findUserByEmail } = require('../database/queries/userQueries');

const authenticate = async (email, password) => {
  const result = await pool.query(findUserByEmail, [email]);
  const user = result.rows[0];
  if (!user) return null;

  const isValid = await comparePassword(password, user.password);
  if (!isValid) return null;

  return user;
};

const generateToken = (user) => {
  return jwt.sign({ id: user.id, email: user.email, rol: user.rol }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

module.exports = { authenticate, generateToken };
