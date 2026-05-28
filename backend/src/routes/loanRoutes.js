const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const { validateLoanPayload } = require('../validations/loanValidation');
const { listLoans, createLoan, returnLoan } = require('../controllers/loansController');

const router = express.Router();

router.get('/', authMiddleware, listLoans);
router.post('/', authMiddleware, validateLoanPayload, createLoan);
router.put('/devolver/:id', authMiddleware, returnLoan);

module.exports = router;
