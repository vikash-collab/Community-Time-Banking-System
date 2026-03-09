const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { getDashboardStats, getSystemStats, getLeaderboard } = require('../controllers/dashboardController');

// Protected routes
router.get('/my-stats', authenticateToken, getDashboardStats);
router.get('/system-stats', getSystemStats);
router.get('/leaderboard', getLeaderboard);

module.exports = router;
