const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const {
  createService,
  getMyServices,
  getAllServices,
  getServiceDetails,
  updateService,
  deleteService
} = require('../controllers/serviceController');

// Public routes
router.get('/', getAllServices);
router.get('/:serviceId', getServiceDetails);

// Protected routes
router.post('/', authenticateToken, createService);
router.get('/user/my-services', authenticateToken, getMyServices);
router.put('/:serviceId', authenticateToken, updateService);
router.delete('/:serviceId', authenticateToken, deleteService);

module.exports = router;
