// backend/routes/patients.js
// Full CRUD for patients — all routes protected

const express = require('express');
const Patient = require('../models/Patient');
const { protect } = require('../middleware/auth');

const router = express.Router();

// ── GET /api/patients ────────────────────────────────────────
// Get all patients — sorted newest first
router.get('/', protect, async (req, res) => {
  try {
    // Support search query: /api/patients?search=john
    const search = req.query.search;
    let query = {};

    if (search) {
      query = {
        $or: [
          { name:      { $regex: search, $options: 'i' } },
          { condition: { $regex: search, $options: 'i' } },
          { ward:      { $regex: search, $options: 'i' } },
        ],
      };
    }

    // Support status filter: /api/patients?status=Critical
    if (req.query.status && req.query.status !== 'All') {
      query.status = req.query.status;
    }

    const patients = await Patient.find(query).sort({ createdAt: -1 });
    res.json(patients);

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── GET /api/patients/:id ────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    res.json(patient);

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── POST /api/patients ───────────────────────────────────────
router.post('/', protect, async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── PUT /api/patients/:id ────────────────────────────────────
router.put('/:id', protect, async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    res.json(patient);

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── DELETE /api/patients/:id ─────────────────────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    res.json({ success: true, message: 'Patient deleted successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── POST /api/patients/:id/vitals ────────────────────────────
// Add new vitals reading
router.post('/:id/vitals', protect, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    patient.vitals = { ...patient.vitals, ...req.body };
    await patient.save();

    res.json({ success: true, vitals: patient.vitals });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── POST /api/patients/:id/prescriptions ─────────────────────
// Add a new prescription to a patient
router.post('/:id/prescriptions', protect, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    patient.prescriptions.push(req.body);
    await patient.save();

    res.json({ success: true, prescriptions: patient.prescriptions });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ── POST /api/patients/:id/encounters ────────────────────────
// Add a new SOAP note
router.post('/:id/encounters', protect, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    patient.encounters.push(req.body);
    await patient.save();

    res.json({ success: true, encounters: patient.encounters });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
