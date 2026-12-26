const express = require('express');

const router = express.Router();

const Mood = require('../models/Mood');
const { protect } = require('../middleware/auth');

router.use(protect);

// GET /api/mood
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;

    const moods = await Mood.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(limit);

    return res.json({
      moods,
    });
  } catch (err) {
    console.error('Get moods error:', err);

    return res.status(500).json({
      message: 'Failed to fetch moods',
    });
  }
});

// POST /api/mood
router.post('/', async (req, res) => {
  try {
    const { mood, score, note } = req.body;

    if (!mood) {
      return res.status(400).json({
        message: 'Mood is required',
      });
    }

    const moodScore = Number(score) || 5;

    if (moodScore < 1 || moodScore > 10) {
      return res.status(400).json({
        message: 'Mood score must be between 1 and 10',
      });
    }

    const entry = await Mood.create({
      user: req.user._id,
      mood,
      score: moodScore,
      note: note || '',
      date: new Date(),
    });

    return res.status(201).json({
      message: 'Mood logged successfully',
      mood: entry,
    });
  } catch (err) {
    console.error('Log mood error:', err);

    return res.status(500).json({
      message: 'Failed to log mood',
    });
  }
});

// GET /api/mood/trends
router.get('/trends', async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const trends = await Mood.aggregate([
      {
        $match: {
          user: req.user._id,
          createdAt: {
            $gte: thirtyDaysAgo,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: '$createdAt',
            },
          },
          avgScore: {
            $avg: '$score',
          },
          moods: {
            $push: '$mood',
          },
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
    ]);

    const formattedTrends = trends.map((day) => {
      const moodCounts = {};

      day.moods.forEach((mood) => {
        moodCounts[mood] = (moodCounts[mood] || 0) + 1;
      });

      const mostCommonMood =
        Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ||
        'neutral';

      return {
        _id: day._id,
        avgScore: day.avgScore,
        mostCommonMood,
        count: day.count,
      };
    });

    return res.json({
      trends: formattedTrends,
    });
  } catch (err) {
    console.error('Mood trends error:', err);

    return res.status(500).json({
      message: 'Failed to fetch mood trends',
    });
  }
});

module.exports = router;