const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email) errors.push('El email es obligatorio.');
  if (!password) errors.push('La contraseña es obligatoria.');

  if (errors.length) {
    return res.status(422).json({ success: false, message: 'Validación de login fallida', errors });
  }

  next();
};

module.exports = { validateLogin };
