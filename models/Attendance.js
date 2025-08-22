const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  date: { type: String, required: true },
  section: { type: String, required: true },
  submittedBy: { type: String, required: true },
  records: [
    {
      registerNumber: String,
      status: String // 'present', 'absent', 'permission'
    }
  ]
});

module.exports = mongoose.model('Attendance', attendanceSchema);