const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { sendEmailSafe } = require('../utils/emailService');

const generateToken = (id, role, email) => {
  return jwt.sign({ id, role, email }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const registerUser = async (req, res) => {
  const {
    role,
    full_name,
    organization_name,
    contact_person_name,
    phone_number,
    email,
    password,
    unique_id,
    address,
    website,
    description
  } = req.body;

  try {
    // Check if user exists
    const [existingUsers] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert user
    const [result] = await db.query(
      `INSERT INTO users (
        role, full_name, organization_name, contact_person_name, email, 
        password, phone_number, unique_id, address, website, description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        role || 'individual',
        full_name || null,
        organization_name || null,
        contact_person_name || null,
        email,
        hashedPassword,
        phone_number || null,
        unique_id || null,
        address || null,
        website || null,
        description || null
      ]
    );

    const userId = result.insertId;

    const displayName =
      full_name || organization_name || contact_person_name || 'User';

    // ✅ EMAIL BLOCK (THIS WAS MISSING)
    try {
      const emailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h1 style="color: #16a34a; margin: 0;">SwachhSetu</h1>
            <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Bridging Communities for a Cleaner India</p>
          </div>
          <h2 style="color: #1f2937;">Welcome to SwachhSetu!</h2>
          <p style="color: #374151; line-height: 1.6;">Hello <strong>${displayName}</strong>,</p>
          <p style="color: #374151; line-height: 1.6;">Your registration was successful. We are absolutely thrilled to have you join our growing community of change-makers!</p>
          <p style="color: #374151; line-height: 1.6;">Whether you are here to organize a cleanliness drive, volunteer for an upcoming event, or simply explore ways to contribute to a greener planet—you've come to the right place.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="http://localhost:5173" style="background-color: #16a34a; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Get Started</a>
          </div>
          <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
            Regards,<br/>The SwachhSetu Team
          </p>
        </div>
      `;

      await sendEmailSafe({
        to: email,
        subject: 'Welcome to SwachhSetu - Registration Successful 🎉',
        html: emailHtml
      });
    } catch (emailError) {
      console.error('Registration email error:', emailError);
    }

    res.status(201).json({
      id: userId,
      role: role || 'individual',
      name: full_name || organization_name,
      email: email,
      token: generateToken(userId, role || 'individual', email)
    });

  } catch (error) {
    console.error('Error in registerUser:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      res.json({
        id: user.id,
        role: user.role,
        name:
          user.role === 'individual'
            ? user.full_name
            : user.organization_name,
        email: user.email,
        token: generateToken(user.id, user.role, user.email)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }

  } catch (error) {
    console.error('Error in loginUser:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getMe = async (req, res) => {
  try {
    const [users] = await db.query(
      `SELECT id, role, full_name, organization_name, contact_person_name, 
              email, phone_number, address, description 
       FROM users WHERE id = ?`,
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(users[0]);

  } catch (error) {
    console.error('Error in getMe:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe
};