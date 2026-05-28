const validateLoanPayload = (req, res, next) => {
  const { usuario_id, libro_id } = req.body;
  const errors = [];

  if (!usuario_id) errors.push('El usuario_id es obligatorio.');
  if (!libro_id) errors.push('El libro_id es obligatorio.');

  if (errors.length) {
    return res.status(422).json({ success: false, message: 'Validación de préstamo fallida', errors });
  }

  next();
};

module.exports = { validateLoanPayload };
