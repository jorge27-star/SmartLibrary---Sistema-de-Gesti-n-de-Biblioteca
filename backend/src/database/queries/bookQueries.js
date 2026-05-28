const findAllBooks = `SELECT id, codigo, titulo, autor, categoria, editorial, anio_publicacion, stock, estado FROM libros ORDER BY titulo`;
const findBookById = `SELECT id, codigo, titulo, autor, categoria, editorial, anio_publicacion, stock, estado FROM libros WHERE id = $1`;
const findBookByCode = `SELECT id FROM libros WHERE codigo = $1`;
const createBook = `INSERT INTO libros (codigo, titulo, autor, categoria, editorial, anio_publicacion, stock, estado) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, codigo, titulo, autor, categoria, editorial, anio_publicacion, stock, estado`;
const updateBook = `UPDATE libros SET codigo = $1, titulo = $2, autor = $3, categoria = $4, editorial = $5, anio_publicacion = $6, stock = $7, estado = $8 WHERE id = $9 RETURNING id, codigo, titulo, autor, categoria, editorial, anio_publicacion, stock, estado`;
const deleteBook = `DELETE FROM libros WHERE id = $1`;
const searchBooks = `SELECT id, codigo, titulo, autor, categoria, editorial, anio_publicacion, stock, estado FROM libros WHERE LOWER(titulo) LIKE LOWER($1) OR LOWER(autor) LIKE LOWER($1) OR LOWER(categoria) LIKE LOWER($1) ORDER BY titulo`;
module.exports = { findAllBooks, findBookById, findBookByCode, createBook, updateBook, deleteBook, searchBooks };
