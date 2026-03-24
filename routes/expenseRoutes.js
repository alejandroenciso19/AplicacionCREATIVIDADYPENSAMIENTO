const express = require('express');
const ensureAuth = require('../middleware/authMiddleware');
const {
  renderExpensePage,
  createExpense,
  deleteExpense
} = require('../controllers/expenseController');

const router = express.Router();

router.get('/', ensureAuth, renderExpensePage);
router.post('/', ensureAuth, createExpense);
router.post('/:id/delete', ensureAuth, deleteExpense);

module.exports = router;
