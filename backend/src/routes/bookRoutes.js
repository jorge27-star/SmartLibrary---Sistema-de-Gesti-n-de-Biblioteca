const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { validateBookPayload } = require('../validations/bookValidation');
const { listBooks, getBook, searchBooks, createBook, updateBook, deleteBook } = require('../controllers/booksController');

const router = express.Router();

router.get('/', authMiddleware, listBooks);
router.get('/buscar', authMiddleware, searchBooks);
router.get('/:id', authMiddleware, getBook);
router.post('/', authMiddleware, validateBookPayload, createBook);
router.put('/:id', authMiddleware, validateBookPayload, updateBook);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteBook);

module.exports = router;
