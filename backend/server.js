require('dotenv').config();

const mongoose = require('mongoose');
const { getJwtSecret } = require('./config');

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/luna_db';

async function start() {
  getJwtSecret(); // Fail now, not on the first login.
  await mongoose.connect(MONGODB_URI);
  console.log('✅ Connected to MongoDB');
  require('./app').listen(PORT, () => {
    console.log(`🌙 Luna server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('❌ Could not start:', err.message);
  process.exit(1);
});
