// backend/models/Doctor.js
// Defines what a Doctor looks like in MongoDB
// Handles automatic password hashing before saving

const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const DoctorSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Name is required'],
      trim:     true,
    },
    email: {
      type:      String,
      required:  [true, 'Email is required'],
      unique:    true,
      lowercase: true,
      trim:      true,
    },
    password: {
      type:      String,
      required:  [true, 'Password is required'],
      minlength: 4,
    },
    role: {
      type:    String,
      enum:    ['doctor', 'nurse', 'admin'],
      default: 'doctor',
    },
    specialty: {
      type:    String,
      default: 'General',
    },
    hospital: {
      type:    String,
      default: 'NextGen Hospital',
    },
    phone: {
      type: String,
      default: '',
    },
    isActive: {
      type:    Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  { timestamps: true }
);

// ── Hash password BEFORE saving to database ─────────────────
// This runs automatically every time .save() is called
// Only re-hashes if the password field was actually changed
DoctorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// ── Instance method: compare entered password ────────────────
// Usage: const isMatch = await doctor.matchPassword("1234")
DoctorSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Doctor', DoctorSchema);
