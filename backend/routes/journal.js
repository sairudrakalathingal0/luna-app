// routes/journal.js
// Concepts: CRUD operations, protected routes, MongoDB queries, pagination

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Journal = require('../models/Journal');
const { protect } = require('../middleware/auth');

// All journal routes require authentication
router.use(protect);

// ===========================
// @route   GET /api/journal
// @desc    Get all journal entries for current user (with pagination)
// @access  Private
// ===========================
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Query only entries belonging to the logged-in user
    const entries = await Journal.find({ user: req.user._id })
      .sort({ createdAt: -1 }) // Newest first
      .skip(skip)
      .limit(limit);

    const total = await Journal.countDocuments({ user: req.user._id });

    res.json({
      entries,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalEntries: total,
        hasMore: page * limit < total,
      },
    });
  } catch (err) {
    console.error('Get journal error:', err);
    res.status(500).json({ message: 'Error fetching journal entries.' });
  }
});

// ===========================
// @route   POST /api/journal
// @desc    Create a new journal entry
// @access  Private
// ===========================
router.post('/', [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('mood').optional().isIn(['happy', 'sad', 'anxious', 'calm', 'neutral', 'excited', 'angry', 'grateful']),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { title, content, mood, moodScore, tags, cyclePhase } = req.body;

    const entry = new Journal({
      user: req.user._id,
      title,
      content,
      mood: mood || 'neutral',
      moodScore: moodScore || 5,
      tags: tags || [],
      cyclePhase: cyclePhase || 'unknown',
    });

    await entry.save();
    res.status(201).json({ message: 'Journal entry saved!', entry });

  } catch (err) {
    console.error('Create journal error:', err);
    res.status(500).json({ message: 'Error saving journal entry.' });
  }
});

// ===========================
// @route   GET /api/journal/:id
// @desc    Get a single journal entry
// @access  Private
// ===========================
router.get('/:id', async (req, res) => {
  try {
    const entry = await Journal.findOne({ _id: req.params.id, user: req.user._id });

    if (!entry) {
      return res.status(404).json({ message: 'Journal entry not found.' });
    }

    res.json({ entry });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching entry.' });
  }
});

// ===========================
// @route   PUT /api/journal/:id
// @desc    Update a journal entry
// @access  Private
// ===========================
router.put('/:id', async (req, res) => {
  try {
    const { title, content, mood, moodScore, tags } = req.body;

    // findOneAndUpdate ensures user can only edit their own entries
    const entry = await Journal.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, content, mood, moodScore, tags },
      { new: true, runValidators: true } // Return updated doc, run validators
    );

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found or unauthorized.' });
    }

    res.json({ message: 'Entry updated!', entry });
  } catch (err) {
    res.status(500).json({ message: 'Error updating entry.' });
  }
});

// ===========================
// @route   DELETE /api/journal/:id
// @desc    Delete a journal entry
// @access  Private
// ===========================
router.delete('/:id', async (req, res) => {
  try {
    const entry = await Journal.findOneAndDelete({ _id: req.params.id, user: req.user._id });

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found or unauthorized.' });
    }

    res.json({ message: 'Entry deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting entry.' });
  }
});

// ===========================
// @route   GET /api/journal/stats/summary
// @desc    Get journal stats for the user (mood distribution, etc.)
// @access  Private
// ===========================
router.get('/stats/summary', async (req, res) => {
  try {
    // MongoDB aggregation pipeline to count entries by mood
    const moodStats = await Journal.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$mood', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const totalEntries = await Journal.countDocuments({ user: req.user._id });
    const avgMoodScore = await Journal.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: null, avg: { $avg: '$moodScore' } } },
    ]);

    res.json({
      totalEntries,
      moodStats,
      averageMoodScore: avgMoodScore[0]?.avg?.toFixed(1) || 0,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching stats.' });
  }
});

module.exports = router;
