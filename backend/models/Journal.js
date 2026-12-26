// models/Journal.js
// Concepts: Mongoose schema, relationships (referencing User), indexing

const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema(
  {
    // Reference to the User who owns this entry
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true, // Index for faster queries by user
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      maxlength: [10000, 'Content cannot exceed 10000 characters'],
    },
    mood: {
      type: String,
      enum: ['happy', 'sad', 'anxious', 'calm', 'neutral', 'excited', 'angry', 'grateful'],
      default: 'neutral',
    },
    moodScore: {
      type: Number,
      min: 1,
      max: 10,
      default: 5,
    },
    tags: {
      type: [String],
      default: [],
    },
    isPrivate: {
      type: Boolean,
      default: true,
    },
    aiInsight: {
      type: String,
      default: null, // AI-generated insight about the entry
    },
    cyclePhase: {
      type: String,
      enum: ['menstrual', 'follicular', 'ovulation', 'luteal', 'unknown'],
      default: 'unknown',
    },
  },
  { timestamps: true }
);

// Compound index for efficient user + date queries
journalSchema.index({ user: 1, createdAt: -1 });

const Journal = mongoose.model('Journal', journalSchema);
module.exports = Journal;
