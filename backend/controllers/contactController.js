const db = require('../config/db');
const { sendEmailSafe } = require('../utils/emailService');

// @desc    Submit contact message
// @route   POST /api/contact
// @access  Public
const submitContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    await db.query(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );

    // Send acknowledgement email
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #16a34a; margin: 0;">SwachhSetu</h1>
          <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Bridging Communities for a Cleaner India</p>
        </div>
        <h2 style="color: #1f2937;">We received your message!</h2>
        <p style="color: #374151; line-height: 1.6;">Hello <strong>${name}</strong>,</p>
        <p style="color: #374151; line-height: 1.6;">Thank you for reaching out to us. We have received your message and one of our team members will get back to you shortly.</p>
        <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; color: #6b7280; font-style: italic;">
          "${message}"
        </div>
        <p style="color: #6b7280; font-size: 14px; text-align: center; margin-top: 30px; border-top: 1px solid #e0e0e0; padding-top: 20px;">
          Regards,<br/>The SwachhSetu Team
        </p>
      </div>
    `;

    await sendEmailSafe({
      to: email,
      subject: 'Thank you for contacting SwachhSetu',
      html: emailHtml
    });

    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Error submitting contact message:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  submitContactMessage
};
