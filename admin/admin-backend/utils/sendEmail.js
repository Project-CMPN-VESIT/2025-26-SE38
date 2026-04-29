const nodemailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'elleeegeee@gmail.com',
        pass: 'miqfjhpescbbsaxt'
      }
    });

    await transporter.sendMail({
      from: '"SwachhSetu" <elleeegeee@gmail.com>',
      to,
      subject,
      text
    });

    console.log("✅ Email sent to:", to);
  } catch (error) {
    console.error("❌ Email failed:", error.message);
  }
};

module.exports = sendEmail;