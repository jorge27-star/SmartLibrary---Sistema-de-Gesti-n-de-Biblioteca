const { getUsers, getUserById, createUserRecord, updateUserRecord, deleteUserRecord } = require('../services/userService');

const listUsers = async (req, res, next) => {
  try {
    const users = await getUsers();
    return res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado.' });
    }

    if (req.user.rol !== 'admin' && req.user.id !== Number(id)) {
      return res.status(403).json({ success: false, message: 'Permisos insuficientes para ver este usuario.' });
    }

    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const user = await createUserRecord(req.body);
    return res.status(201).json({ success: true, data: user, message: 'Usuario creado correctamente.' });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (req.user.rol !== 'admin' && req.user.id !== Number(id)) {
      return res.status(403).json({ success: false, message: 'Permisos insuficientes para actualizar este usuario.' });
    }

    const user = await updateUserRecord(id, req.body);
    return res.status(200).json({ success: true, data: user, message: 'Usuario actualizado correctamente.' });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await deleteUserRecord(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Usuario no encontrado.' });
    }
    return res.status(200).json({ success: true, message: 'Usuario eliminado correctamente.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser };
