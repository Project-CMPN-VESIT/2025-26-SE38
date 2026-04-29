const express = require('express');
const { adminLogin, getPendingDrives, approveDrive, rejectDrive, getUsers, getUserById, getUserDrives, getDriveVolunteers, getNgos, getContactMessages, getOngoingDrives, getOngoingDriveById } = require('../controllers/adminController');


const router = express.Router();

router.post('/login', adminLogin);
router.get('/drives/pending', getPendingDrives);
router.put('/drives/approve/:id', approveDrive);
router.put('/drives/reject/:id', rejectDrive);

router.get('/drives/ongoing', getOngoingDrives);
router.get('/drives/ongoing/:id', getOngoingDriveById);

router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.get('/users/:id/drives', getUserDrives);
router.get('/ngos', getNgos);
router.get('/drives/:id/volunteers', getDriveVolunteers);
router.get('/messages', getContactMessages);

module.exports = router;
