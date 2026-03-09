const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const {
  requestService,
  completeTransaction,
  getTransactionHistory,
  getCreditHistory,
  getTransactionDetails
} = require('../controllers/transactionController');

// Protected routes
router.post('/request', authenticateToken, requestService);
router.post('/complete', authenticateToken, completeTransaction);
router.get('/history', authenticateToken, getTransactionHistory);
router.get('/credit-history', authenticateToken, getCreditHistory);
router.get('/:transactionId', authenticateToken, getTransactionDetails);

module.exports = router;
