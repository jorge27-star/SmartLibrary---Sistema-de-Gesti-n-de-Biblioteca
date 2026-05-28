const { getLoans, createLoanRecord, returnLoanRecord } = require('../services/loanService');

const listLoans = async (req, res, next) => {
  try {
    const loans = await getLoans(req.user);
    return res.status(200).json({ success: true, data: loans });
  } catch (error) {
    next(error);
  }
};

const createLoan = async (req, res, next) => {
  try {
    const loan = await createLoanRecord(req.body);
    return res.status(201).json({ success: true, data: loan, message: 'Préstamo registrado correctamente.' });
  } catch (error) {
    next(error);
  }
};

const returnLoan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const loan = await returnLoanRecord(id, req.user);
    return res.status(200).json({ success: true, data: loan, message: 'Devolución registrada correctamente.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { listLoans, createLoan, returnLoan };
