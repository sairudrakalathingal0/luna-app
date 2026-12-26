const express = require('express');

const router = express.Router();

const User = require('../models/User');
const Journal = require('../models/Journal');
const CycleEntry = require('../models/CycleEntry');
const Mood = require('../models/Mood');
const ChatMessage = require('../models/ChatMessage');

const { protect } = require('../middleware/auth');

router.use(protect);

// GET /api/user/profile
router.get('/profile', async (req, res) => {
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
    console.error('Get profile error:', err);

    return res.status(500).json({
      message: 'Failed to fetch profile',
    });
  }
});

// PUT /api/user/profile
router.put('/profile', async (req, res) => {
  try {
    const {
      name,
      bio,
      cycleLength,
      periodLength,
      age,
      wellnessTriggers,
      symptoms,
      onboardingCompleted,
    } = req.body;

    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (bio !== undefined) updateData.bio = bio;
    if (cycleLength !== undefined) updateData.cycleLength = cycleLength;
    if (periodLength !== undefined) updateData.periodLength = periodLength;
    if (age !== undefined) updateData.age = age;
    if (wellnessTriggers !== undefined) updateData.wellnessTriggers = wellnessTriggers;
    if (symptoms !== undefined) updateData.symptoms = symptoms;
    if (onboardingCompleted !== undefined) {
      updateData.onboardingCompleted = onboardingCompleted;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.json({
      message: 'Profile updated successfully',
      user: user.toPublicJSON(),
    });
  } catch (err) {
    console.error('Update profile error:', err);

    return res.status(500).json({
      message: 'Failed to update profile',
    });
  }
});

// PUT /api/user/onboarding
router.put('/onboarding', async (req, res) => {
  try {
    const { age, wellnessTriggers, symptoms } = req.body;

    if (!age) {
      return res.status(400).json({
        message: 'Age is required',
      });
    }

    if (!Array.isArray(wellnessTriggers) || wellnessTriggers.length === 0) {
      return res.status(400).json({
        message: 'Please select at least one concern',
      });
    }

    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({
        message: 'Please select at least one symptom',
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        age: Number(age),
        wellnessTriggers,
        symptoms,
        onboardingCompleted: true,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    return res.json({
      message: 'Onboarding saved successfully',
      user: user.toPublicJSON(),
    });
  } catch (err) {
    console.error('Onboarding save error:', err);

    return res.status(500).json({
      message: 'Failed to save onboarding data',
    });
  }
});

// PUT /api/user/password
router.put('/password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: 'Current password and new password are required',
      });
    }

    if (newPassword.length < 7) {
      return res.status(400).json({
        message: 'New password must be at least 7 characters',
      });
    }

    const user = await User.findById(req.user._id).select('+password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    const isMatch = await user.matchPassword(currentPassword);

    if (!isMatch) {
      return res.status(400).json({
        message: 'Current password is incorrect',
      });
    }

    user.password = newPassword;
    await user.save();

    return res.json({
      message: 'Password changed successfully',
    });
  } catch (err) {
    console.error('Change password error:', err);

    return res.status(500).json({
      message: 'Failed to change password',
    });
  }
});

// GET /api/user/dashboard-stats
router.get('/dashboard-stats', async (req, res) => {
  try {
    const userId = req.user._id;

    const journalEntries = await Journal.countDocuments({ user: userId });
    const cycleDaysTracked = await CycleEntry.countDocuments({ user: userId });
    const moodCheckIns = await Mood.countDocuments({ user: userId });

    return res.json({
      journalEntries,
      cycleDaysTracked,
      moodCheckIns,
    });
  } catch (err) {
    console.error('Dashboard stats error:', err);

    return res.json({
      journalEntries: 0,
      cycleDaysTracked: 0,
      moodCheckIns: 0,
    });
  }
});

// DELETE /api/user/account
router.delete('/account', async (req, res) => {
  try {
    await Journal.deleteMany({ user: req.user._id });
    await CycleEntry.deleteMany({ user: req.user._id });
    await Mood.deleteMany({ user: req.user._id });
    await ChatMessage.deleteMany({ user: req.user._id });
    await User.findByIdAndDelete(req.user._id);

    return res.json({
      message: 'Account deleted successfully',
    });
  } catch (err) {
    console.error('Delete account error:', err);

    return res.status(500).json({
      message: 'Failed to delete account',
    });
  }
});

module.exports = router;