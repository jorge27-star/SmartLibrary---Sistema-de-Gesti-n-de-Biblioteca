const pool = require('../database/pool');
const {
  findAllBooks,
  findBookById,
  findBookByCode,
  createBook,
  updateBook,
  deleteBook,
  searchBooks,
} = require('../database/queries/bookQueries');

const getBooks = async () => {
  const result = await pool.query(findAllBooks);
  return result.rows;
};

const getBookById = async (id) => {
  const result = await pool.query(findBookById, [id]);
  return result.rows[0];
};

const searchBooksByQuery = async (query) => {
  const searchTerm = `%${query.trim()}%`;
  const result = await pool.query(searchBooks, [searchTerm]);
  return result.rows;
};

const createBookRecord = async (bookData) => {
  const existing = await pool.query(findBookByCode, [bookData.codigo]);
  if (existing.rows.length) {
    const error = new Error('El código del libro ya existe.');
    error.status = 409;
    throw error;
  }
  const result = await pool.query(createBook, [
    bookData.codigo,
    bookData.titulo,
    bookData.autor,
    bookData.categoria,
    bookData.editorial || null,
    bookData.anio_publicacion || null,
    Number(bookData.stock),
    bookData.estado || 'disponible',
  ]);
  return result.rows[0];
};

const updateBookRecord = async (id, bookData) => {
  const existing = await getBookById(id);
  if (!existing) {
    const error = new Error('Libro no encontrado.');
    error.status = 404;
    throw error;
  }

  if (bookData.codigo && bookData.codigo !== existing.codigo) {
    const conflict = await pool.query(findBookByCode, [bookData.codigo]);
    if (conflict.rows.length) {
      const error = new Error('El código del libro ya existe.');
      error.status = 409;
      throw error;
    }
  }

  const result = await pool.query(updateBook, [
    bookData.codigo || existing.codigo,
    bookData.titulo || existing.titulo,
    bookData.autor || existing.autor,
    bookData.categoria || existing.categoria,
    bookData.editorial != null ? bookData.editorial : existing.editorial,
    bookData.anio_publicacion != null ? bookData.anio_publicacion : existing.anio_publicacion,
    bookData.stock != null ? Number(bookData.stock) : existing.stock,
    bookData.estado || existing.estado,
    id,
  ]);
  return result.rows[0];
};

const deleteBookRecord = async (id) => {
  const result = await pool.query(deleteBook, [id]);
  return result.rowCount > 0;
};

module.exports = { getBooks, getBookById, searchBooksByQuery, createBookRecord, updateBookRecord, deleteBookRecord };
