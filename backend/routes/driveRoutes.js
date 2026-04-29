const express = require('express');
const { getDrives, getDriveById, createDrive, registerVolunteer } = require('../controllers/driveController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getDrives);

// Register for a drive (authenticated users) - MUST be before /:id
router.post('/register', protect, registerVolunteer);

router.get('/:id', getDriveById);

// Only NGO or Organization can create drives
router.post('/', protect, authorize('ngo', 'organization'), createDrive);

module.exports = router;
