const { getBooks, getBookById, searchBooksByQuery, createBookRecord, updateBookRecord, deleteBookRecord } = require('../services/bookService');

const listBooks = async (req, res, next) => {
  try {
    const books = await getBooks();
    return res.status(200).json({ success: true, data: books });
  } catch (error) {
    next(error);
  }
};

const getBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await getBookById(id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Libro no encontrado.' });
    }

    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    next(error);
  }
};

const searchBooks = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, message: 'El parámetro q es obligatorio.' });
    }

    const books = await searchBooksByQuery(q);
    return res.status(200).json({ success: true, data: books });
  } catch (error) {
    next(error);
  }
};

const createBook = async (req, res, next) => {
  try {
    const book = await createBookRecord(req.body);
    return res.status(201).json({ success: true, data: book, message: 'Libro registrado correctamente.' });
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const book = await updateBookRecord(id, req.body);
    return res.status(200).json({ success: true, data: book, message: 'Libro actualizado correctamente.' });
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await deleteBookRecord(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Libro no encontrado.' });
    }
    return res.status(200).json({ success: true, message: 'Libro eliminado correctamente.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { listBooks, getBook, searchBooks, createBook, updateBook, deleteBook };
