const express = require('express');
const {
  renderRegister,
  renderLogin,
  registerUser,
  loginUser,
  logoutUser
} = require('../controllers/authController');

const router = express.Router();

router.get('/register', renderRegister);
router.post('/register', registerUser);

router.get('/login', renderLogin);
router.post('/login', loginUser);

router.post('/logout', logoutUser);

module.exports = router;
