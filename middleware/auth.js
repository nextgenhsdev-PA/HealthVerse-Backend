// backend/middleware/auth.js
// Guard middleware — sits in front of protected routes
// Every request to /api/patients passes through here first

const jwt    = require('jsonwebtoken');
const Doctor = require('../models/Doctor');

// ── protect: blocks unauthenticated requests ─────────────────
const protect = async (req, res, next) => {
  let token;

  // Check Authorization header
  // Format: Authorization: Bearer eyJhbGci...
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Pull out just the token
      token = req.headers.authorization.split(' ')[1];

      // Verify it was signed with our secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Load doctor from DB and attach to request
      req.doctor = await Doctor
        .findById(decoded.id)
        .select('-password'); // never send password

      if (!req.doctor) {
        return res.status(401).json({
          success: false,
          message: 'Doctor account not found',
        });
      }

      if (!req.doctor.isActive) {
        return res.status(401).json({
          success: false,
          message: 'Account deactivated — contact admin',
        });
      }

      next(); // all good — continue to the route

    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Session expired — please login again',
        });
      }
      return res.status(401).json({
        success: false,
        message: 'Invalid token — please login again',
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized — no token provided',
    });
  }
};

// ── adminOnly: blocks non-admin users ────────────────────────
const adminOnly = (req, res, next) => {
  if (req.doctor && req.doctor.role === 'admin') {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Admin access required',
    });
  }
};

module.exports = { protect, adminOnly };
