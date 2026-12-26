// Demo mode: a throwaway in-memory database filled with SYNTHETIC data.
// No MongoDB install, no API key. Everything disappears when you stop it.
const crypto = require('crypto');

process.env.LUNA_DEMO = 'true';
process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

const mongoose = require('mongoose');
const { startMemoryDb } = require('./scripts/memory-db');
const app = require('./app');
const User = require('./models/User');
const Journal = require('./models/Journal');
const Mood = require('./models/Mood');
const CycleEntry = require('./models/CycleEntry');

const DAY = 24 * 60 * 60 * 1000;
const PASSWORD = 'luna-demo';
const ago = (days) => new Date(Date.now() - days * DAY);

async function seed() {
  const [demo] = await Promise.all([
    User.create({
      name: 'Demo User', email: 'demo@luna.test', password: PASSWORD, age: 27,
      onboardingCompleted: true, symptoms: ['Mood Swings', 'Fatigue', 'Anxiety'],
      wellnessTriggers: [{ key: 'pms', label: 'Severe PMS / PMDD', ageGroup: 'Teenagers & Youth', desc: '' }],
    }),
    User.create({ name: 'Demo Admin', email: 'admin@luna.test', password: PASSWORD, role: 'admin', onboardingCompleted: true, age: 30 }),
  ]);

  const moods = ['calm', 'happy', 'anxious', 'grateful', 'sad', 'hopeful', 'neutral'];
  const days = [...Array(21).keys()];
  await Mood.insertMany(days.map((d) => ({
    user: demo._id, mood: moods[d % 7], score: 4 + ((d * 3) % 6), createdAt: ago(d), updatedAt: ago(d), date: ago(d),
  })));
  await CycleEntry.insertMany(days.slice(0, 10).map((d) => ({
    user: demo._id, date: ago(d), phase: d < 7 ? 'luteal' : 'ovulation', energyLevel: d < 7 ? 4 : 8,
    symptoms: d < 7 ? ['Fatigue'] : [], createdAt: ago(d), updatedAt: ago(d),
  })));
  await Journal.create({ user: demo._id, title: 'A slower day', content: 'Took a walk before work and it helped.', mood: 'calm' });

  // Fixed pattern, not random, so the growth page looks the same every run.
  const plan = [['campus-club', 24, 0.75, 0.5], ['instagram', 30, 0.4, 0.2], ['newsletter', 12, 0.67, 0.42], ['direct', 14, 0.5, 0.29], ['podcast', 3, 0.67, 0.33]];
  const users = [];
  const checkIns = [];
  for (const [source, total, activated, retained] of plan) {
    for (let i = 0; i < total; i += 1) {
      const _id = new mongoose.Types.ObjectId();
      const joined = 15 + (i % 30);
      users.push({
        _id, name: 'Synthetic', email: `${source}-${i}@luna.test`, password: 'not-a-login',
        onboardingCompleted: i < total * (activated + 0.15), attribution: { source },
        createdAt: ago(joined), updatedAt: ago(joined),
      });
      const log = (offset) => checkIns.push({ user: _id, mood: 'calm', score: 6, createdAt: ago(joined - offset), updatedAt: ago(joined - offset) });
      if (i < Math.round(total * activated)) log(1);
      if (i < Math.round(total * retained)) log(9);
    }
  }
  await User.insertMany(users);
  await Mood.insertMany(checkIns);
}

async function main() {
  const db = await startMemoryDb();
  await mongoose.connect(db.getUri('luna_demo'));
  await seed();

  const port = process.env.PORT || 5000;
  app.listen(port, '127.0.0.1', () => {
    console.log(`🌙 Luna DEMO on http://localhost:${port} (synthetic data, nothing is saved)`);
    console.log(`   User:  demo@luna.test / ${PASSWORD}`);
    console.log(`   Admin: admin@luna.test / ${PASSWORD}  -> /growth`);
  });

  const stop = async () => { await mongoose.disconnect(); await db.stop(); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}

main().catch((err) => { console.error(err); process.exit(1); });
