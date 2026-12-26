// Usage: npm run make-admin -- someone@example.com
// Admins can open /growth. There is deliberately no API for this.
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

async function main() {
  const email = (process.argv[2] || '').toLowerCase().trim();
  if (!email) throw new Error('Pass the email of an existing account.');
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luna_db');
  const user = await User.findOneAndUpdate({ email }, { role: 'admin' });
  console.log(user ? 'Done. That account can now open /growth.' : 'No account with that email.');
}

main()
  .catch((err) => { console.error(err.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
