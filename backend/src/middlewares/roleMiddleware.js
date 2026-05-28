const roleMiddleware = (allowedRoles = []) => (req, res, next) => {
  const user = req.user;

  if (!user || !allowedRoles.includes(user.rol)) {
    return res.status(403).json({ success: false, message: 'Permisos insuficientes para acceder a este recurso.' });
  }

  next();
};

module.exports = roleMiddleware;
