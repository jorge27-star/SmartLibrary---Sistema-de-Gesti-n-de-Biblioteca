const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Error interno en el servidor';
  const details = err.details || null;

  console.error(err);

  return res.status(status).json({
    success: false,
    message,
    details,
  });
};

const notFoundHandler = (req, res) => {
  res.status(404).json({ success: false, message: 'Recurso no encontrado.' });
};

module.exports = { errorHandler, notFoundHandler };
