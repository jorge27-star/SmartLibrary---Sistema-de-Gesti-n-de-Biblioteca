const validateUserPayload = (req, res, next) => {
  const { nombre, email, password, rol } = req.body;
  const errors = [];

  if (!nombre) errors.push('El nombre es obligatorio.');
  if (!email) errors.push('El email es obligatorio.');
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push('El email debe tener un formato válido.');
  if (!password && req.method === 'POST') errors.push('La contraseña es obligatoria.');
  if (password && password.length < 6) errors.push('La contraseña debe tener al menos 6 caracteres.');
  if (rol && !['admin', 'user'].includes(rol)) errors.push('El rol debe ser admin o user.');

  if (errors.length) {
    return res.status(422).json({ success: false, message: 'Validación de usuario fallida', errors });
  }

  next();
};

module.exports = { validateUserPayload };
