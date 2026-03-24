const express = require('express');
const ensureAuth = require('../middleware/authMiddleware');
const {
  renderIncomePage,
  createIncome,
  deleteIncome
} = require('../controllers/incomeController');

const router = express.Router();

router.get('/', ensureAuth, renderIncomePage);
router.post('/', ensureAuth, createIncome);
router.post('/:id/delete', ensureAuth, deleteIncome);

module.exports = router;
