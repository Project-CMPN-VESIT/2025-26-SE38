const db = require('../config/db');
const { sendEmail, sendEmailSafe } = require('../utils/emailService');

// ================= GET ALL APPROVED DRIVES =================
const getDrives = async (req, res) => {
  try {
    const [drives] = await db.query(`
      SELECT 
        d.id, d.title, d.type_of_location, d.city, d.location, d.exact_address,
        d.date, d.start_time, d.end_time, d.expected_volunteers, d.current_volunteers,
        d.description, d.special_instructions,
        u.id as ngo_id, u.organization_name as organizer_name, u.role as organizerType
      FROM drives d
      LEFT JOIN users u ON d.ngo_id = u.id
      WHERE d.status = 'approved'
      ORDER BY d.date ASC
    `);

    const formattedDrives = drives.map(d => ({
      id: d.id.toString(),
      name: d.title,
      location: d.city ? `${d.exact_address}, ${d.city}` : d.location,
      date: d.date,
      time: `${d.start_time} - ${d.end_time}`,
      organizer: d.organizer_name,
      organizerType: d.organizerType === 'ngo' ? 'NGO' : 'Organization',
      volunteersNeeded: d.expected_volunteers,
      volunteersRegistered: d.current_volunteers,
      description: d.description,
      specialInstructions: d.special_instructions
    }));

    res.json(formattedDrives);
  } catch (error) {
    console.error('Error fetching drives:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ================= GET DRIVE BY ID =================
const getDriveById = async (req, res) => {
  try {
    const { id } = req.params;

    const [drives] = await db.query(`
      SELECT d.*, u.organization_name as organizer_name
      FROM drives d
      LEFT JOIN users u ON d.ngo_id = u.id
      WHERE d.id = ?
    `, [id]);

    if (drives.length === 0) {
      return res.status(404).json({ message: 'Drive not found' });
    }

    res.json(drives[0]);

  } catch (error) {
    console.error('Error fetching drive:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ================= CREATE DRIVE =================
const createDrive = async (req, res) => {
  try {
    const {
      driveTitle,
      locationType,
      city,
      location,
      date,
      startTime,
      endTime,
      volunteersNeeded,
      materialsGloves,
      materialsBags,
      materialsBrooms,
      materialsWater,
      materialsFirstAid,
      materialsOther,
      materialsOtherText,
      permissionStatus,
      wasteDisposal,
      description,
      specialInstructions
    } = req.body;

    const materials = JSON.stringify({
      gloves: materialsGloves || false,
      bags: materialsBags || false,
      brooms: materialsBrooms || false,
      water: materialsWater || false,
      firstAid: materialsFirstAid || false,
      other: materialsOther || false,
      otherText: materialsOtherText || ''
    });

    const [result] = await db.query(
      `INSERT INTO drives (
        title, type_of_location, city, exact_address, location, date, start_time, end_time,
        expected_volunteers, materials, permission_status, waste_disposal_plan,
        description, special_instructions, ngo_id, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        driveTitle,
        locationType,
        city,
        location,
        `${location}, ${city}`,
        date,
        startTime,
        endTime,
        volunteersNeeded,
        materials,
        permissionStatus,
        wasteDisposal,
        description,
        specialInstructions,
        req.user.id,
        'pending'
      ]
    );

    // EMAIL TO USER
    if (req.user.email) {
      const userHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #16a34a; margin: 0;">SwachhSetu</h1>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Bridging Communities for a Cleaner India</p>
          </div>
          <h2 style="color: #1f2937;">Drive Application Received</h2>
          <p style="color: #374151; line-height: 1.6;">Hello,</p>
          <p style="color: #374151; line-height: 1.6;">Thank you for stepping up to organize a cleanliness drive! We have successfully received your application for <strong>${driveTitle}</strong>.</p>
          <ul style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; list-style-type: none; color: #374151;">
            <li style="margin-bottom: 10px;"><strong>Location:</strong> ${location}, ${city}</li>
            <li style="margin-bottom: 10px;"><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</li>
            <li><strong>Status:</strong> <span style="color: #d97706; font-weight: bold;">Pending Approval</span></li>
          </ul>
          <p style="color: #374151; line-height: 1.6;">Our team will review your application shortly. You will receive an email notification once your drive is approved.</p>
          <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
            Regards,<br/>The SwachhSetu Team
          </p>
        </div>
      `;
      sendEmailSafe({
        to: req.user.email,
        subject: `Application Received: ${driveTitle}`,
        html: userHtml
      });
    }

    // EMAIL TO ADMIN
    if (process.env.ADMIN_EMAIL) {
      const adminHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #16a34a; margin: 0;">SwachhSetu Admin</h1>
          </div>
          <h2 style="color: #1f2937;">New Drive Application</h2>
          <p style="color: #374151; line-height: 1.6;">A new cleanliness drive application requires your review.</p>
          <ul style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; list-style-type: none; color: #374151;">
            <li style="margin-bottom: 10px;"><strong>Drive Name:</strong> ${driveTitle}</li>
            <li style="margin-bottom: 10px;"><strong>Location:</strong> ${location}, ${city}</li>
            <li><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</li>
          </ul>
          <div style="text-align: center; margin: 30px 0;">
            <a href="http://localhost:5174/drives" style="background-color: #1f2937; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Review in Admin Panel</a>
          </div>
        </div>
      `;
      sendEmailSafe({
        to: process.env.ADMIN_EMAIL,
        subject: 'Action Required: New Drive Submitted',
        html: adminHtml
      });
    }

    res.status(201).json({
      message: 'Drive created successfully',
      driveId: result.insertId
    });

  } catch (error) {
    console.error('Error creating drive:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// ================= REGISTER VOLUNTEER =================
const registerVolunteer = async (req, res) => {
  try {
    const { driveId } = req.body;
    const userId = req.user.id;

    // 1. Check if already registered
    const [existing] = await db.query(
      `SELECT id FROM registrations WHERE drive_id = ? AND user_id = ?`,
      [driveId, userId]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: 'Already registered for this drive' });
    }

    // 2. Fetch drive details to send email
    const [driveData] = await db.query(
      `SELECT d.title, d.date, d.start_time, d.end_time, d.location, d.city, d.exact_address, u.organization_name as organizer_name 
       FROM drives d
       LEFT JOIN users u ON d.ngo_id = u.id
       WHERE d.id = ?`,
       [driveId]
    );

    if (driveData.length === 0) {
      return res.status(404).json({ message: 'Drive not found' });
    }

    const drive = driveData[0];

    // 3. Register user
    await db.query(
      `INSERT INTO registrations (drive_id, user_id)
       VALUES (?, ?)`,
      [driveId, userId]
    );

    await db.query(
      `UPDATE drives 
       SET current_volunteers = current_volunteers + 1 
       WHERE id = ?`,
      [driveId]
    );

    // 4. Send Confirmation Email
    if (req.user.email) {
      const driveDate = new Date(drive.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
      const driveTime = `${drive.start_time} - ${drive.end_time}`;
      const location = drive.city ? `${drive.exact_address}, ${drive.city}` : drive.location;

      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #16a34a; margin: 0;">SwachhSetu</h1>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Bridging Communities for a Cleaner India</p>
          </div>
          <h2 style="color: #16a34a;">Registration Confirmation</h2>
          <p style="color: #374151; line-height: 1.6;">Hi <strong>${req.user.full_name || req.user.name || 'Volunteer'}</strong>,</p>
          <p style="color: #374151; line-height: 1.6;">You have successfully registered for the cleanliness drive! Here are the details:</p>
          <ul style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; list-style-type: none; color: #374151;">
            <li style="margin-bottom: 10px;"><strong>Drive Name:</strong> ${drive.title}</li>
            <li style="margin-bottom: 10px;"><strong>Date:</strong> ${driveDate}</li>
            <li style="margin-bottom: 10px;"><strong>Time:</strong> ${driveTime}</li>
            <li style="margin-bottom: 10px;"><strong>Location:</strong> ${location}</li>
            <li><strong>Organizer:</strong> ${drive.organizer_name}</li>
          </ul>
          <p style="color: #374151; line-height: 1.6;">Thank you for stepping up to make a difference in your community. Please ensure you arrive on time and follow any special instructions provided by the organizer.</p>
          <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
            Regards,<br/>The SwachhSetu Team
          </p>
        </div>
      `;

      sendEmailSafe({
        to: req.user.email,
        subject: `Registration Confirmed: ${drive.title}`,
        html: emailHtml
      });
    }

    res.status(201).json({ message: 'Registered successfully' });

  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Already registered for this drive' });
    }
    console.error('Error registering:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getDrives,
  getDriveById,
  createDrive,
  registerVolunteer
};