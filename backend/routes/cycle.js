// routes/cycle.js
// Concepts: CRUD, date-based queries, MongoDB aggregation

const express = require('express');
const router = express.Router();
const CycleEntry = require('../models/CycleEntry');
const { protect } = require('../middleware/auth');

router.use(protect);

// GET all cycle entries (with optional date range filter)
router.get('/', async (req, res) => {
  try {
    const { startDate, endDate, phase } = req.query;
    const query = { user: req.user._id };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    if (phase) query.phase = phase;

    const entries = await CycleEntry.find(query).sort({ date: -1 }).limit(90);
    res.json({ entries });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching cycle data.' });
  }
});

// POST create a cycle entry
router.post('/', async (req, res) => {
  try {
    const {
      date, phase, symptoms, energyLevel,
      mood, flowIntensity, notes, temperature,
      sleep, exercise, water
    } = req.body;

    // Check if entry for this date already exists
    const existingEntry = await CycleEntry.findOne({
      user: req.user._id,
      date: {
        $gte: new Date(new Date(date || Date.now()).setHours(0, 0, 0, 0)),
        $lt: new Date(new Date(date || Date.now()).setHours(23, 59, 59, 999)),
      },
    });

    if (existingEntry) {
      // Update existing entry instead of creating duplicate
      const updated = await CycleEntry.findByIdAndUpdate(
        existingEntry._id,
        { phase, symptoms, energyLevel, mood, flowIntensity, notes, temperature, sleep, exercise, water },
        { new: true }
      );
      return res.json({ message: "Today's entry updated!", entry: updated });
    }

    const entry = new CycleEntry({
      user: req.user._id,
      date: date ? new Date(date) : new Date(),
      phase: phase || 'follicular',
      symptoms: symptoms || [],
      energyLevel: energyLevel || 5,
      mood: mood || '',
      flowIntensity: flowIntensity || 'none',
      notes: notes || '',
      temperature,
      sleep,
      exercise: exercise || false,
      water,
    });

    await entry.save();
    res.status(201).json({ message: 'Cycle entry saved!', entry });
  } catch (err) {
    console.error('Cycle save error:', err);
    res.status(500).json({ message: 'Error saving cycle entry.' });
  }
});

// DELETE a cycle entry
router.delete('/:id', async (req, res) => {
  try {
    await CycleEntry.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Cycle entry deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting entry.' });
  }
});

// GET cycle insights/stats
router.get('/stats/insights', async (req, res) => {
  try {
    const entries = await CycleEntry.find({ user: req.user._id }).sort({ date: -1 }).limit(60);

    // Phase distribution
    const phaseDistribution = await CycleEntry.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$phase', count: { $sum: 1 }, avgEnergy: { $avg: '$energyLevel' } } },
    ]);

    // Most common symptoms
    const allSymptoms = entries.flatMap(e => e.symptoms);
    const symptomCounts = allSymptoms.reduce((acc, s) => {
      acc[s] = (acc[s] || 0) + 1;
      return acc;
    }, {});
    const topSymptoms = Object.entries(symptomCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([symptom, count]) => ({ symptom, count }));

    res.json({
      totalDaysTracked: entries.length,
      phaseDistribution,
      topSymptoms,
      averageEnergyLevel: entries.length
        ? (entries.reduce((s, e) => s + e.energyLevel, 0) / entries.length).toFixed(1)
        : null,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching insights.' });
  }
});

module.exports = router;
