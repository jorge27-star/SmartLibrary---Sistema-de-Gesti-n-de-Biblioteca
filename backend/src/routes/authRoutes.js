const express = require('express');
const { login } = require('../controllers/authController');
const { validateLogin } = require('../validations/authValidation');

const router = express.Router();
router.post('/login', validateLogin, login);

module.exports = router;
