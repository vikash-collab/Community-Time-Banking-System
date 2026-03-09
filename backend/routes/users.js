const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { getUserProfile, updateUserProfile, getUserStats, searchUsers } = require('../controllers/userController');

// Protected routes
router.get('/profile', authenticateToken, getUserProfile);
router.put('/profile', authenticateToken, updateUserProfile);
router.get('/stats', authenticateToken, getUserStats);
router.get('/search', authenticateToken, searchUsers);

module.exports = router;
