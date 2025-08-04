const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Connect to MongoDB
require('./config/db');

const attendanceSchema = new mongoose.Schema({
  registerNumber: { type: String, required: true },
  section: { type: String, required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  status: { type: String, enum: ['present', 'absent', 'permission'], default: 'absent' }
});
attendanceSchema.index({ registerNumber: 1, date: 1 }, { unique: true });

const Attendance = mongoose.model('Attendance', attendanceSchema);

// Get attendance with optional filters: section, date
app.get('/attendance', async (req, res) => {
  try {
    const { section, date } = req.query;
    let filter = {};
    if (section) filter.section = section;
    if (date) filter.date = date;
    const records = await Attendance.find(filter);
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update or create attendance for a register number and date
app.post('/attendance', async (req, res) => {
  const { registerNumber, section, status, date } = req.body;
  if (!registerNumber || !section || !date || !['present','absent','permission'].includes(status)) {
    return res.status(400).json({ error: 'Invalid input' });
  }
  try {
    const record = await Attendance.findOneAndUpdate(
      { registerNumber, date },
      { status, section },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json({ success: true, record });
  } catch (err) {
    res.status(500).json({ error: 'Server error', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Attendance backend running on http://localhost:${PORT}`);
});