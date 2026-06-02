// backend/server.js
// Main entry point — connects everything

const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();

const app = express();

// ── Middleware ─────────────────────────────────────
app.use(cors({
  origin:      'http://localhost:3000',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

// ── API Routes ─────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'));
app.use('/api/patients', require('./routes/patients'));
app.use('/api/reports',  require('./routes/reports'));

// ── Health check ───────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: '🏥 NextGen Health API',
    status:  'running',
    version: '1.0.0',
    time:    new Date().toISOString(),
    routes: [
      'POST /api/auth/login',
      'GET  /api/auth/me',
      'PUT  /api/auth/change-password',
      'GET  /api/patients',
      'GET  /api/patients/:id',
      'POST /api/patients',
      'PUT  /api/patients/:id',
      'DELETE /api/patients/:id',
      'GET  /api/reports/summary',
      'GET  /api/reports/labs',
      'GET  /api/reports/ward-occupancy',
    ],
  });
});

// ── 404 catch ──────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ── Connect to MongoDB then start server ───────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server → http://localhost:${process.env.PORT}`);
      console.log(`📋 Docs  → http://localhost:${process.env.PORT}/`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB failed:', err.message);
    process.exit(1);
  });
  