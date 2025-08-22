const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// Save attendance (CR/faculty posts)
router.post('/submit', async (req, res) => {
  try {
    const { date, section, submittedBy, records } = req.body;
    await Attendance.findOneAndUpdate(
      { date, section },
      { date, section, submittedBy, records },
      { upsert: true, new: true }
    );
    res.json({ message: 'Attendance saved!' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving attendance' });
  }
});

// Get all attendance (admin fetch)
router.get('/all', async (req, res) => {
  try {
    const all = await Attendance.find();
    res.json(all);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching attendance' });
  }
});

module.exports = router;