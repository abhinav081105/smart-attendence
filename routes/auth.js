const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
  try {
    const { type, reg, facultyId, adminId, mail, pass, section } = req.body;
    let exists;
    if (type === 'cr') exists = await User.findOne({ reg, type });
    else if (type === 'faculty') exists = await User.findOne({ facultyId, type });
    else exists = await User.findOne({ adminId, type });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const user = new User({ type, reg, facultyId, adminId, mail, pass, section });
    await user.save();
    res.json({ message: 'Registration successful!' });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { type, reg, facultyId, adminId, pass } = req.body;
    let user;
    if (type === 'cr') user = await User.findOne({ reg, type });
    else if (type === 'faculty') user = await User.findOne({ facultyId, type });
    else user = await User.findOne({ adminId, type });
    if (!user) return res.status(400).json({ message: 'No such user found!' });
    if (user.pass !== pass) return res.status(400).json({ message: 'Incorrect password!' });
    res.json({ message: 'Login successful!', user });
  } catch (err) {
    res.status(500).json({ message: 'Login failed' });
  }
});

module.exports = router;