const pool = require('../database/pool');
const { getBookById, updateBookRecord } = require('./bookService');
const { getUserById } = require('./userService');
const { insertLoan, findAllLoans, findLoanById, findLoansByUser, updateLoanReturn } = require('../database/queries/loanQueries');

const getLoans = async (user) => {
  if (user.rol === 'admin') {
    const result = await pool.query(findAllLoans);
    return result.rows;
  }
  const result = await pool.query(findLoansByUser, [user.id]);
  return result.rows;
};

const createLoanRecord = async ({ usuario_id, libro_id }) => {
  const user = await getUserById(usuario_id);
  if (!user) {
    const error = new Error('Usuario no encontrado.');
    error.status = 404;
    throw error;
  }

  const book = await getBookById(libro_id);
  if (!book) {
    const error = new Error('Libro no encontrado.');
    error.status = 404;
    throw error;
  }

  if (book.stock <= 0) {
    const error = new Error('No hay stock disponible para el libro seleccionado.');
    error.status = 409;
    throw error;
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    const loanResult = await client.query(insertLoan, [usuario_id, libro_id]);
    await client.query('UPDATE libros SET stock = stock - 1 WHERE id = $1', [libro_id]);
    await client.query('COMMIT');
    return loanResult.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

const returnLoanRecord = async (id, user) => {
  const loanResult = await pool.query(findLoanById, [id]);
  const loan = loanResult.rows[0];
  if (!loan) {
    const error = new Error('Préstamo no encontrado.');
    error.status = 404;
    throw error;
  }

  if (loan.estado !== 'activo') {
    const error = new Error('El préstamo ya ha sido devuelto.');
    error.status = 409;
    throw error;
  }

  if (user.rol !== 'admin' && user.id !== loan.usuario_id) {
    const error = new Error('No tiene permiso para devolver este préstamo.');
    error.status = 403;
    throw error;
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    const returnResult = await client.query(updateLoanReturn, [id]);
    await client.query('UPDATE libros SET stock = stock + 1 WHERE id = $1', [loan.libro_id]);
    await client.query('COMMIT');
    return returnResult.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

module.exports = { getLoans, createLoanRecord, returnLoanRecord };
