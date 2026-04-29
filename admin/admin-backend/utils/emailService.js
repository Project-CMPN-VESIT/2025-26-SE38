const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
  port: process.env.EMAIL_PORT || 587,
  auth: {
    user: process.env.EMAIL_USER || 'test@example.com',
    pass: process.env.EMAIL_PASS || 'password',
  },
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = await transporter.sendMail({
      from: `"SwachhSetu Admin" <${process.env.EMAIL_USER || 'admin@swachhsetu.org'}>`,
      to,
      subject,
      html,
    });
    return info;
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

const getEnvTransporter = () => {
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendEmailSafe = async ({ to, subject, html }) => {
  try {
    const envTransporter = getEnvTransporter();

    if (!envTransporter) {
      console.warn('Email not sent: EMAIL_HOST/EMAIL_USER/EMAIL_PASS are not fully configured.');
      return null;
    }

    const info = await envTransporter.sendMail({
      from: `"SwachhSetu Admin" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    return info;
  } catch (error) {
    console.error('Error sending email safely:', error);
    return null;
  }
};

module.exports = {
  sendEmail,
  sendEmailSafe,
};
