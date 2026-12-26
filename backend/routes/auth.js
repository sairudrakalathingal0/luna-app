const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { getJwtSecret } = require('../config');

const isText = (...values) => values.every((v) => typeof v === 'string' && v.trim());

// Keep campaign tags short and plain so they are safe to group and display.
const cleanTag = (value) =>
  (typeof value === 'string' ? value : '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

const generateToken = (id) => {
  return jwt.sign(
    { id },
    getJwtSecret(),
    { expiresIn: '30d' }
  );
};

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, attribution } = req.body;

    if (!isText(name, email, password)) {
      return res.status(400).json({
        message: 'Please provide name, email, and password',
      });
    }

    if (password.length < 7) {
      return res.status(400).json({
        message: 'Password must be at least 7 characters',
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: cleanEmail });

    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists with this email',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password,
      onboardingCompleted: false,
      wellnessTriggers: [],
      symptoms: [],
      attribution: {
        source: cleanTag(attribution?.source) || 'direct',
        medium: cleanTag(attribution?.medium),
        campaign: cleanTag(attribution?.campaign),
      },
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      token,
      user: user.toPublicJSON(),
    });
  } catch (err) {
    console.error('Register error:', err);

    return res.status(500).json({
      message: 'Error creating account. Please try again.',
    });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!isText(email, password)) {
      return res.status(400).json({
        message: 'Please provide email and password',
      });
    }

    const cleanEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: cleanEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password',
      });
    }

    const token = generateToken(user._id);

    return res.json({
      token,
      user: user.toPublicJSON(),
    });
  } catch (err) {
    console.error('Login error:', err);

    return res.status(500).json({
      message: 'Error logging in. Please try again.',
    });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.json({
      user: user.toPublicJSON(),
    });
  } catch (err) {
    console.error('Get me error:', err);

    return res.status(500).json({
      message: 'Error fetching user.',
    });
  }
});

// POST /api/auth/logout
router.post('/logout', protect, async (req, res) => {
  return res.json({
    message: 'Logged out successfully',
  });
});

module.exports = router;