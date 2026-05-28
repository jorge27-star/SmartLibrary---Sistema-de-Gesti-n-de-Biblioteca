const validateBookPayload = (req, res, next) => {
  const { codigo, titulo, autor, categoria, stock, estado } = req.body;
  const errors = [];

  if (!codigo) errors.push('El código del libro es obligatorio.');
  if (!titulo) errors.push('El título es obligatorio.');
  if (!autor) errors.push('El autor es obligatorio.');
  if (!categoria) errors.push('La categoría es obligatoria.');
  if (stock == null || Number.isNaN(Number(stock))) errors.push('El stock es obligatorio y debe ser numérico.');
  if (stock < 0) errors.push('El stock no puede ser negativo.');
  if (estado && typeof estado !== 'string') errors.push('El estado debe ser un texto.');

  if (errors.length) {
    return res.status(422).json({ success: false, message: 'Validación de libro fallida', errors });
  }

  next();
};

module.exports = { validateBookPayload };
