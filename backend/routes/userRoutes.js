const express = require('express');
const { getNgoProfile, getNgoDrives, getUserRegistrations, getDriveVolunteers, getLoggedNgoProfile, getLoggedUserProfile, getUserProfile } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Protected Logged In NGO Profile
router.get('/ngo/profile', protect, getLoggedNgoProfile);

// Public NGO Profile
router.get('/ngo/:id', getNgoProfile);

// Protected NGO Routes
router.get('/ngo/:id/drives', protect, authorize('ngo', 'organization', 'admin'), getNgoDrives);
router.get('/drives/:id/volunteers', protect, authorize('ngo', 'organization', 'admin'), getDriveVolunteers);

// Protected User Routes
router.get('/user/profile', protect, getLoggedUserProfile);
router.get('/user/:id', protect, authorize('admin'), getUserProfile);
router.get('/user/:id/registrations', protect, getUserRegistrations);

module.exports = router;
