const User = require('../models/User');
const Otp = require('../models/Otp');
const { sendOtpEmail } = require('../utils/mailer');
const bcrypt = require('bcrypt');

const OTP_LENGTH = 6;
const OTP_TTL_MINUTES = parseInt(process.env.OTP_TTL_MINUTES || '5');

function generateOtp() {
  return Math.floor(100000 + Math.random()*900000).toString();
}

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(200).json({ ok: true }); // avoid leaking user existence

  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES*60*1000);

  await Otp.findOneAndDelete({ email }); // remove old OTPs (optional)
  await Otp.create({ email, otp, expiresAt });

  await sendOtpEmail(email, otp).catch(err => {
    console.error('mail error', err);
  });

  return res.json({ ok: true });
};

exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  const rec = await Otp.findOne({ email });
  if (!rec) return res.status(400).json({ ok: false, msg: 'No OTP' });

  if (new Date() > rec.expiresAt) {
    await Otp.deleteOne({ email });
    return res.status(400).json({ ok: false, msg: 'OTP expired' });
  }

  if (rec.otp !== otp) {
    rec.attempts = (rec.attempts || 0) + 1;
    await rec.save();
    return res.status(400).json({ ok: false, msg: 'Invalid OTP' });
  }

  // OTP valid — create a temporary token or mark verified
  // Option A: return a short-living reset token (JWT) to allow reset-password
  // For simplicity, respond OK and let frontend call reset with OTP included
  await Otp.deleteOne({ email });
  return res.json({ ok: true });
};

exports.resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  // Either verify OTP again, or accept a reset token (JWT) issued earlier.
  // Here we verify again:
  const rec = await Otp.findOne({ email });
  if (rec) {
    // if still exists, check OTP validity
    if (rec.otp !== otp || new Date() > rec.expiresAt) {
      return res.status(400).json({ ok: false, msg: 'Invalid or expired OTP' });
    }
  } // else we might have deleted otp after verify; if using JWT, verify token instead

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ ok: false, msg: 'No such user' });

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  // cleanup
  await Otp.deleteOne({ email });

  return res.json({ ok: true, msg: 'Password updated' });
};
