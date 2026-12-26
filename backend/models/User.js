const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 7,
      select: false,
    },

    bio: {
      type: String,
      default: '',
    },

    cycleLength: {
      type: Number,
      default: 28,
    },

    periodLength: {
      type: Number,
      default: 5,
    },

    age: {
      type: Number,
      default: null,
    },

    // Set only by scripts/make-admin.js, never from a request.
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },

    // Which link brought her here (utm_* tags). Nothing else is tracked.
    attribution: {
      source: { type: String, default: 'direct' },
      medium: { type: String, default: '' },
      campaign: { type: String, default: '' },
    },

    onboardingCompleted: {
      type: Boolean,
      default: false,
    },

    wellnessTriggers: [
      {
        key: String,
        label: String,
        ageGroup: String,
        desc: String,
      },
    ],

    symptoms: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);

  next();
});

UserSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

UserSchema.methods.toPublicJSON = function () {
  return {
    _id: this._id,
    id: this._id,
    name: this.name,
    email: this.email,
    bio: this.bio,
    cycleLength: this.cycleLength,
    periodLength: this.periodLength,
    age: this.age,
    role: this.role,
    onboardingCompleted: this.onboardingCompleted,
    wellnessTriggers: this.wellnessTriggers || [],
    symptoms: this.symptoms || [],
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

module.exports = mongoose.model('User', UserSchema);