const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers, deleteUser, getAllReservations, updateReservationStatus } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/reservations', getAllReservations);
router.put('/reservations/:id', updateReservationStatus);

module.exports = router;
