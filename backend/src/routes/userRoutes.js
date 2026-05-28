const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { validateUserPayload } = require('../validations/userValidation');
const { listUsers, getUser, createUser, updateUser, deleteUser } = require('../controllers/usersController');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(['admin']), listUsers);
router.get('/:id', authMiddleware, getUser);
router.post('/', validateUserPayload, createUser);
router.put('/:id', authMiddleware, validateUserPayload, updateUser);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), deleteUser);

module.exports = router;
