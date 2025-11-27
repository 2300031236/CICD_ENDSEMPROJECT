const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // or smtp host
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS // app password if using Gmail
  }
});

async function sendOtpEmail(to, otp) {
  const msg = {
    to,
    subject: 'Your OTP for Event App',
    text: `Your OTP is ${otp}. Expires in ${process.env.OTP_TTL_MINUTES || 5} minutes.`
  };
  return transporter.sendMail(msg);
}

module.exports = { sendOtpEmail };
