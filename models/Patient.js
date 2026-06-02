// backend/models/Patient.js
// Full patient schema matching all frontend data fields

const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema(
  {
    // ── Identity ─────────────────────────────────────
    name:      { type: String, required: true },
    age:       { type: Number, required: true },
    gender:    { type: String, enum: ['Male', 'Female', 'Other'] },
    blood:     { type: String },
    dob:       { type: String },
    nationalId:{ type: String },

    // ── Contact ──────────────────────────────────────
    phone:   { type: String },
    email:   { type: String },
    address: { type: String },

    // ── Emergency Contact ─────────────────────────────
    emergencyName:  { type: String },
    emergencyRel:   { type: String },
    emergencyPhone: { type: String },

    // ── Insurance ─────────────────────────────────────
    insuranceProvider: { type: String },
    policyNumber:      { type: String },
    groupId:           { type: String },

    // ── Demographics ──────────────────────────────────
    occupation:    { type: String },
    maritalStatus: { type: String },
    language:      { type: String, default: 'English' },

    // ── Clinical ──────────────────────────────────────
    condition: { type: String },
    ward:      { type: String },
    status: {
      type:    String,
      enum:    ['Active', 'Stable', 'Critical'],
      default: 'Active',
    },
    admitted: { type: String },
    doctor:   { type: String },

    // ── Medical History ───────────────────────────────
    history: [{ type: String }],

    // ── Prescriptions ─────────────────────────────────
    prescriptions: [
      {
        drug:     { type: String },
        dose:     { type: String },
        freq:     { type: String },
        start:    { type: String },
        end:      { type: String },
        status:   { type: String, default: 'Active' },
      },
    ],

    // ── Lab Results ───────────────────────────────────
    labResults: [
      {
        test:   { type: String },
        date:   { type: String },
        result: { type: String },
        status: {
          type: String,
          enum: ['Normal', 'Review', 'Urgent'],
        },
        dept: { type: String },
        size: { type: String },
      },
    ],

    // ── Visit History ─────────────────────────────────
    visits: [
      {
        date:   { type: String },
        reason: { type: String },
        notes:  { type: String },
      },
    ],

    // ── SOAP Encounter Notes ──────────────────────────
    encounters: [
      {
        date:        { type: String },
        type:        { type: String },
        subjective:  { type: String },
        objective:   { type: String },
        assessment:  { type: String },
        plan:        { type: String },
      },
    ],

    // ── Immunizations ─────────────────────────────────
    immunizations: [
      {
        vaccine: { type: String },
        date:    { type: String },
        nextDue: { type: String },
      },
    ],

    // ── Vitals ────────────────────────────────────────
    vitals: {
      bp:     { type: String,  default: '120/80' },
      hr:     { type: Number,  default: 72 },
      rr:     { type: Number,  default: 16 },
      temp:   { type: String,  default: '98.6°F' },
      o2:     { type: String,  default: '98%' },
      height: { type: String,  default: '—' },
      weight: { type: Number,  default: 70 },
      bmi:    { type: String,  default: '—' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', PatientSchema);
