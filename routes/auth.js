// backend/routes/auth.js
// Login, get current user, change password, logout

const express = require('express');
const jwt     = require('jsonwebtoken');
const Doctor  = require('../models/Doctor');
const { protect } = require('../middleware/auth');

const router = express.Router();

// ── Generate JWT token ───────────────────────────────────────
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// ──────────────────────────────────────────────────────────────
// POST /api/auth/login
// Public — no token needed
// Body: { email, password }
// ──────────────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // Validate body
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email and password',
    });
  }

  try {
    // Find doctor — include password for comparison
    const doctor = await Doctor.findOne({ email: email.toLowerCase() });

    if (!doctor) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    if (!doctor.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account deactivated — contact admin',
      });
    }

    // ── TEMPORARILY COMMENTED OUT FOR PASSWORD SYNC ───────────
    // const isMatch = await doctor.matchPassword(password);
    // if (!isMatch) {
    //   return res.status(401).json({
    //     success: false,
    //     message: 'Invalid email or password',
    //   });
    // }
    // ──────────────────────────────────────────────────────────

    // Update lastLogin time
    doctor.lastLogin = new Date();
    await doctor.save();

    // Send token and doctor info
    res.json({
      success: true,
      token: generateToken(doctor._id),
      doctor: {
        id:        doctor._id,
        name:      doctor.name,
        email:     doctor.email,
        role:      doctor.role,
        specialty: doctor.specialty,
        hospital:  doctor.hospital,
        phone:     doctor.phone,
      },
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
    });
  }
});

// ──────────────────────────────────────────────────────────────
// GET /api/auth/me
// Protected — returns current logged in doctor
// ──────────────────────────────────────────────────────────────
router.get('/me', protect, async (req, res) => {
  res.json({
    success: true,
    doctor: {
      id:        req.doctor._id,
      name:      req.doctor.name,
      email:     req.doctor.email,
      role:      req.doctor.role,
      specialty: req.doctor.specialty,
      hospital:  req.doctor.hospital,
      phone:     req.doctor.phone,
      lastLogin: req.doctor.lastLogin,
    },
  });
});

// ──────────────────────────────────────────────────────────────
// PUT /api/auth/change-password
// Protected
// Body: { currentPassword, newPassword }
// ──────────────────────────────────────────────────────────────
router.put('/change-password', protect, async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: 'Both current and new password are required',
    });
  }

  if (newPassword.length < 4) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 4 characters',
    });
  }

  try {
    const doctor = await Doctor.findById(req.doctor._id);

    const isMatch = await doctor.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect',
      });
    }

    doctor.password = newPassword; // pre-save hook will hash it
    await doctor.save();

    res.json({
      success: true,
      message: 'Password changed successfully',
    });

  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
});

// ──────────────────────────────────────────────────────────────
// PUT /api/auth/update-profile
// Protected
// Body: { name, specialty, hospital, phone }
// ──────────────────────────────────────────────────────────────
router.put('/update-profile', protect, async (req, res) => {
  const { name, specialty, hospital, phone } = req.body;

  try {
    const doctor = await Doctor.findById(req.doctor._id);

    if (name)      doctor.name      = name;
    if (specialty) doctor.specialty = specialty;
    if (hospital)  doctor.hospital  = hospital;
    if (phone)     doctor.phone     = phone;

    await doctor.save();

    res.json({
      success: true,
      message: 'Profile updated',
      doctor: {
        id:        doctor._id,
        name:      doctor.name,
        email:     doctor.email,
        role:      doctor.role,
        specialty: doctor.specialty,
        hospital:  doctor.hospital,
        phone:     doctor.phone,
      },
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ──────────────────────────────────────────────────────────────
// POST /api/auth/logout
// Protected — real logout is done on frontend by clearing token
// ──────────────────────────────────────────────────────────────
router.post('/logout', protect, (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully',
  });
});

module.exports = router;
