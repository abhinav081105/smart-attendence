const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  type: { type: String, enum: ['cr', 'faculty', 'admin'], required: true },
  reg: String,
  facultyId: String,
  adminId: String,
  mail: { type: String, required: true },
  pass: { type: String, required: true },
  section: String
});

module.exports = mongoose.model('User', userSchema);