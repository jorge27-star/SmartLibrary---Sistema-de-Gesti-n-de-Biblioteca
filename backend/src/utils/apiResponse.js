const success = (res, data = null, message = 'Operación exitosa', status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

const error = (res, message = 'Ocurrió un error', status = 400, details = null) => {
  const payload = { success: false, message };
  if (details) payload.details = details;
  return res.status(status).json(payload);
};

module.exports = { success, error };
