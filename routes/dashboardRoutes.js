const express = require('express');
const ensureAuth = require('../middleware/authMiddleware');
const { renderDashboard } = require('../controllers/dashboardController');

const router = express.Router();

router.get('/', ensureAuth, renderDashboard);

module.exports = router;
