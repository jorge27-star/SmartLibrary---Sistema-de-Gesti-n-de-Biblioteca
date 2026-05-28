const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const bookRoutes = require('./bookRoutes');
const loanRoutes = require('./loanRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/usuarios', userRoutes);
router.use('/libros', bookRoutes);
router.use('/prestamos', loanRoutes);

module.exports = router;
