const express = require('express');

const router = express.Router();

const { protect, adminOnly } = require('../middleware/auth');
const { getGrowth } = require('../services/growth');

// GET /api/growth
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    return res.json(await getGrowth());
  } catch (err) {
    console.error('Growth error:', err);
    return res.status(500).json({ message: 'Failed to load growth metrics' });
  }
});

module.exports = router;
