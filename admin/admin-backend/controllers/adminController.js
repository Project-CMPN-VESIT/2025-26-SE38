const db = require('../config/db');
const { sendEmailSafe } = require('../utils/emailService');

// ================= ADMIN LOGIN =================
const adminLogin = async (req, res) => {
  res.json({ message: "Admin login working" });
};

// ================= GET USERS =================
const getUsers = async (req, res) => {
  try {
    const [users] = await db.query("SELECT * FROM users WHERE role='individual'");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching users" });
  }
};

// ================= GET NGOS =================
const getNgos = async (req, res) => {
  try {
    const [ngos] = await db.query("SELECT * FROM users WHERE role='ngo'");
    res.json(ngos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching NGOs" });
  }
};

// ================= GET PENDING DRIVES =================
const getPendingDrives = async (req, res) => {
  try {
    const [drives] = await db.query("SELECT * FROM drives WHERE status='pending'");
    res.json(drives);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching drives" });
  }
};

// ================= APPROVE DRIVE =================
const approveDrive = async (req, res) => {
  try {
    const driveId = req.params.id;

    // Update drive status
    await db.query(
      "UPDATE drives SET status='approved' WHERE id=?",
      [driveId]
    );

    // Get drive and user details
    const [driveData] = await db.query(
      `SELECT d.title, d.date, d.start_time, d.end_time, d.location, d.city, d.exact_address,
              u.email, u.organization_name, u.full_name
       FROM drives d
       JOIN users u ON d.ngo_id = u.id
       WHERE d.id = ?`,
      [driveId]
    );

    if (driveData.length === 0) {
      return res.status(404).json({ message: "Drive not found or user missing" });
    }

    const driveInfo = driveData[0];
    const organizerName = driveInfo.organization_name || driveInfo.full_name || 'Organizer';
    const driveDate = driveInfo.date ? new Date(driveInfo.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'TBD';
    const driveTime = `${driveInfo.start_time || ''} - ${driveInfo.end_time || ''}`.trim();
    const locationStr = driveInfo.city ? `${driveInfo.exact_address}, ${driveInfo.city}` : driveInfo.location;

    // Send email
    if (driveInfo.email) {
      const approvalHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #16a34a; margin: 0;">SwachhSetu</h1>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Bridging Communities for a Cleaner India</p>
          </div>
          <h2 style="color: #1f2937;">Drive Application Approved 🎉</h2>
          <p style="color: #374151; line-height: 1.6;">Hello <strong>${organizerName}</strong>,</p>
          <p style="color: #374151; line-height: 1.6;">Your cleanliness drive application has been reviewed and officially approved. Your drive is now live and ready for participation.</p>
          <ul style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; list-style-type: none; color: #374151;">
            <li style="margin-bottom: 10px;"><strong>Drive Name:</strong> ${driveInfo.title}</li>
            <li style="margin-bottom: 10px;"><strong>Location:</strong> ${locationStr}</li>
            <li style="margin-bottom: 10px;"><strong>Date:</strong> ${driveDate}</li>
            <li style="margin-bottom: 10px;"><strong>Time:</strong> ${driveTime}</li>
            <li><strong>Status:</strong> <span style="color: #16a34a; font-weight: bold;">Approved ✅</span></li>
          </ul>
          <p style="color: #374151; line-height: 1.6; margin-top: 20px;"><strong>Next Steps:</strong></p>
          <ul style="color: #374151; line-height: 1.6;">
            <li>Volunteers can now discover your drive</li>
            <li>Registrations may begin soon</li>
            <li>You can manage the drive from your dashboard</li>
          </ul>
          <div style="text-align: center; margin: 30px 0;">
            <a href="http://localhost:5173/profile" style="background-color: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">View Dashboard</a>
          </div>
          <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
            Regards,<br/>The SwachhSetu Team
          </p>
        </div>
      `;

      await sendEmailSafe({
        to: driveInfo.email,
        subject: "Your SwachhSetu Drive Has Been Approved 🎉",
        html: approvalHtml
      });

      console.log("✅ Approval email sent to:", driveInfo.email);
    }

    res.json({ message: "Drive approved successfully" });

  } catch (err) {
    console.error("❌ Approve error:", err);
    res.status(500).json({ message: "Error approving drive" });
  }
};

// ================= REJECT DRIVE =================
const rejectDrive = async (req, res) => {
  try {
    const driveId = req.params.id;
    const { reason } = req.body;

    // Update drive status
    await db.query(
      "UPDATE drives SET status='rejected' WHERE id=?",
      [driveId]
    );

    // Get drive details
    const [drive] = await db.query(
      "SELECT title, ngo_id FROM drives WHERE id=?",
      [driveId]
    );

    if (drive.length === 0) {
      return res.status(404).json({ message: "Drive not found" });
    }

    // Get NGO email
    const [user] = await db.query(
      "SELECT email FROM users WHERE id=?",
      [drive[0].ngo_id]
    );

    // Send email
    if (user.length > 0) {
      const rejectionHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #16a34a; margin: 0;">SwachhSetu</h1>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Bridging Communities for a Cleaner India</p>
          </div>
          <h2 style="color: #b91c1c;">Update on Your Drive Application</h2>
          <p style="color: #374151; line-height: 1.6;">Hello,</p>
          <p style="color: #374151; line-height: 1.6;">Thank you for your interest in organizing a cleanliness drive. Unfortunately, your application for "<strong>${drive[0].title}</strong>" could not be approved at this time.</p>
          ${reason ? `<div style="background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0;">
            <p style="color: #b91c1c; margin: 0;"><strong>Reason:</strong> ${reason}</p>
          </div>` : ''}
          <p style="color: #374151; line-height: 1.6;">We encourage you to review our guidelines and submit a new application in the future.</p>
          <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
            Regards,<br/>The SwachhSetu Team
          </p>
        </div>
      `;

      await sendEmailSafe({
        to: user[0].email,
        subject: "Update Regarding Your Drive Application",
        html: rejectionHtml
      });

      console.log("✅ Rejection email sent to:", user[0].email);
    }

    res.json({ message: "Drive rejected successfully" });

  } catch (err) {
    console.error("❌ Reject error:", err);
    res.status(500).json({ message: "Error rejecting drive" });
  }
};

// ================= GET USER BY ID =================
const getUserById = async (req, res) => {
  try {
    const [user] = await db.query("SELECT * FROM users WHERE id=?", [req.params.id]);
    if (user.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(user[0]);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user" });
  }
};

// ================= GET USER DRIVES =================
const getUserDrives = async (req, res) => {
  try {
    const [drives] = await db.query(`
      SELECT d.* 
      FROM drives d
      JOIN registrations r ON d.id = r.drive_id
      WHERE r.user_id = ?
    `, [req.params.id]);
    res.json(drives);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user drives" });
  }
};

// ================= GET DRIVE VOLUNTEERS =================
const getDriveVolunteers = async (req, res) => {
  try {
    const [vols] = await db.query(`
      SELECT u.id, u.full_name, u.email, r.created_at
      FROM users u
      JOIN registrations r ON u.id = r.user_id
      WHERE r.drive_id = ?
    `, [req.params.id]);
    res.json(vols);
  } catch (err) {
    res.status(500).json({ message: "Error fetching volunteers" });
  }
};

// ================= GET CONTACT MESSAGES =================
const getContactMessages = async (req, res) => {
  try {
    const [messages] = await db.query("SELECT * FROM contact_messages ORDER BY created_at DESC");
    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching messages" });
  }
};

// ================= GET ONGOING DRIVES =================
const getOngoingDrives = async (req, res) => {
  try {
    const [drives] = await db.query(`
      SELECT 
        d.id, d.title as name, d.type_of_location, d.city, d.exact_address,
        CONCAT(d.exact_address, ', ', d.city) as location,
        d.date, d.start_time as time, d.end_time,
        d.expected_volunteers as volunteersNeeded, d.current_volunteers as volunteersRegistered,
        d.description, d.special_instructions as specialInstructions,
        u.id as ngoId, u.organization_name as organizer, u.role as organizerType
      FROM drives d
      LEFT JOIN users u ON d.ngo_id = u.id
      WHERE d.status = 'approved'
      ORDER BY d.date ASC
    `);
    res.json(drives);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching drives" });
  }
};

const getOngoingDriveById = async (req, res) => {
  try {
    const [drives] = await db.query(`
      SELECT 
        d.id, d.title as name, d.type_of_location, d.city, d.exact_address,
        CONCAT(d.exact_address, ', ', d.city) as location,
        d.date, d.start_time as time, d.end_time,
        d.expected_volunteers as volunteersNeeded, d.current_volunteers as volunteersRegistered,
        d.description, d.special_instructions as specialInstructions,
        u.id as ngoId, u.organization_name as organizer, u.role as organizerType
      FROM drives d
      LEFT JOIN users u ON d.ngo_id = u.id
      WHERE d.id = ?
    `, [req.params.id]);
    if (drives.length === 0) return res.status(404).json({ message: 'Drive not found' });
    res.json(drives[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching drive" });
  }
};

// ================= EXPORT =================
module.exports = {
  adminLogin,
  getPendingDrives,
  approveDrive,
  rejectDrive,
  getUsers,
  getUserById,
  getUserDrives,
  getDriveVolunteers,
  getNgos,
  getContactMessages,
  getOngoingDrives,
  getOngoingDriveById
};