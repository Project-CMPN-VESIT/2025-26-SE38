const db = require('../config/db');

// @desc    Get custom NGO profile
// @route   GET /api/ngo/:id
// @access  Public
const getNgoProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const [ngos] = await db.query(
      'SELECT id as ngoId, organization_name, unique_id, address, website, description, email, phone_number as phone FROM users WHERE id = ? AND role IN ("ngo", "organization")',
      [id]
    );

    if (ngos.length === 0) {
      return res.status(404).json({ message: 'NGO not found' });
    }

    res.json(ngos[0]);
  } catch (error) {
    console.error('Error fetching NGO profile:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get drives created by NGO
// @route   GET /api/ngo/:id/drives
// @access  Private (NGO/Org)
const getNgoDrives = async (req, res) => {
  try {
    const { id } = req.params;

    // Optional Check: Is the requested id same as logged-in user id
    if (req.user.id.toString() !== id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view these drives' });
    }

    const [drives] = await db.query('SELECT * FROM drives WHERE ngo_id = ? ORDER BY date DESC', [id]);
    res.json(drives);
  } catch (error) {
    console.error('Error fetching NGO drives:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get registered drives for a user
// @route   GET /api/user/:id/registrations
// @access  Private
const getUserRegistrations = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id.toString() !== id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const [registrations] = await db.query(`
      SELECT r.id as registration_id, r.created_at as registered_on, d.*, u.organization_name as ngo_name
      FROM registrations r
      JOIN drives d ON r.drive_id = d.id
      LEFT JOIN users u ON d.ngo_id = u.id
      WHERE r.user_id = ?
      ORDER BY d.date DESC
    `, [id]);

    res.json(registrations);
  } catch (error) {
    console.error('Error fetching user registrations:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get volunteers for a specific drive
// @route   GET /api/drives/:id/volunteers
// @access  Private (NGO/Org)
const getDriveVolunteers = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify drive ownership
    const [drives] = await db.query('SELECT ngo_id FROM drives WHERE id = ?', [id]);
    if (drives.length === 0) {
      return res.status(404).json({ message: 'Drive not found' });
    }

    if (drives[0].ngo_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const [volunteers] = await db.query(`
      SELECT r.id, r.created_at, u.full_name, u.email 
      FROM registrations r 
      JOIN users u ON r.user_id = u.id 
      WHERE r.drive_id = ? 
      ORDER BY r.created_at DESC
    `, [id]);
    res.json(volunteers);
  } catch (error) {
    console.error('Error fetching volunteers:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get logged in NGO profile with full details
// @route   GET /api/ngo/profile
// @access  Private (NGO/Org)
const getLoggedNgoProfile = async (req, res) => {
  try {
    const [ngos] = await db.query(
      'SELECT email, phone_number as phone, address, website, description, unique_id, organization_name FROM users WHERE id = ?',
      [req.user.id]
    );

    if (ngos.length === 0) {
      return res.status(404).json({ message: 'NGO not found' });
    }

    res.json(ngos[0]);
  } catch (error) {
    console.error('Error fetching logged in NGO profile:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get logged in user profile with full details
// @route   GET /api/user/profile
// @access  Private
const getLoggedUserProfile = async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT id, role, full_name, email, phone_number as phone, address, description FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Error fetching logged in user profile:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user profile by ID
// @route   GET /api/user/:id
// @access  Protected (Admin)
const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const [users] = await db.query(
      'SELECT id, role, full_name, email, phone_number as phone, address, description, created_at FROM users WHERE id = ?',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Error fetching user profile by ID:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getNgoProfile,
  getNgoDrives,
  getUserRegistrations,
  getDriveVolunteers,
  getLoggedNgoProfile,
  getLoggedUserProfile,
  getUserProfile
};
