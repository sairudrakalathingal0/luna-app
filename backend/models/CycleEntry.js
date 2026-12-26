// models/CycleEntry.js
// Concepts: Nested objects in MongoDB, enums, array fields

const mongoose = require('mongoose');

const cycleEntrySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    phase: {
      type: String,
      enum: ['menstrual', 'follicular', 'ovulation', 'luteal'],
      required: true,
    },
    symptoms: {
      type: [String],
      default: [],
      // Possible values: Cramps, Bloating, Fatigue, Headache, Mood Swings, Acne, etc.
    },
    energyLevel: {
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },
    mood: {
      type: String,
      default: '',
    },
    flowIntensity: {
      type: String,
      enum: ['none', 'light', 'medium', 'heavy', 'spotting'],
      default: 'none',
    },
    notes: {
      type: String,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
      default: '',
    },
    temperature: {
      type: Number, // Basal body temperature in Celsius
      default: null,
    },
    sleep: {
      hours: { type: Number, min: 0, max: 24, default: null },
      quality: { type: Number, min: 1, max: 5, default: null },
    },
    exercise: {
      type: Boolean,
      default: false,
    },
    water: {
      type: Number, // glasses of water
      default: null,
    },
  },
  { timestamps: true }
);

// Compound index for user + date queries
cycleEntrySchema.index({ user: 1, date: -1 });

const CycleEntry = mongoose.model('CycleEntry', cycleEntrySchema);
module.exports = CycleEntry;
