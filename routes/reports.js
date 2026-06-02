// backend/routes/reports.js
// Aggregated report data from all patients

const express = require('express');
const Patient = require('../models/Patient');
const { protect } = require('../middleware/auth');

const router = express.Router();

// ── GET /api/reports/summary ─────────────────────────────────
// Overall hospital statistics
router.get('/summary', protect, async (req, res) => {
  try {
    const patients = await Patient.find({});

    const summary = {
      totalPatients:   patients.length,
      active:          patients.filter(p => p.status === 'Active').length,
      stable:          patients.filter(p => p.status === 'Stable').length,
      critical:        patients.filter(p => p.status === 'Critical').length,
      totalLabs:       patients.reduce((a, p) => a + p.labResults.length, 0),
      urgentLabs:      patients.reduce((a, p) => a + p.labResults.filter(r => r.status === 'Urgent').length, 0),
      totalRx:         patients.reduce((a, p) => a + p.prescriptions.length, 0),
      totalVisits:     patients.reduce((a, p) => a + p.visits.length, 0),
      totalEncounters: patients.reduce((a, p) => a + (p.encounters?.length || 0), 0),
    };

    res.json({ success: true, summary });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── GET /api/reports/labs ────────────────────────────────────
// All lab results across all patients
router.get('/labs', protect, async (req, res) => {
  try {
    const patients = await Patient.find({}).select('name labResults');

    const labs = patients.flatMap(p =>
      p.labResults.map(r => ({
        ...r.toObject(),
        patientName: p.name,
        patientId:   p._id,
      }))
    );

    res.json({ success: true, labs });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── GET /api/reports/ward-occupancy ─────────────────────────
// Patient counts per ward
router.get('/ward-occupancy', protect, async (req, res) => {
  try {
    const patients = await Patient.find({}).select('ward status');

    const wards = {};
    patients.forEach(p => {
      if (!wards[p.ward]) wards[p.ward] = { ward: p.ward, patients: 0 };
      wards[p.ward].patients++;
    });

    res.json({
      success: true,
      wards: Object.values(wards),
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
