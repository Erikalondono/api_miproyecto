const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUsers } = require('../controllers/usersController');

// Registrar usuario
router.post('/register', registerUser);

// Login usuario
router.post('/login', loginUser);

// Obtener lista de usuarios registrados
router.get('/', getUsers);

module.exports = router;
