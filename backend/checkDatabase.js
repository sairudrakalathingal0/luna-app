// Prints how many records exist. It does not print anyone's journal, chat or
// profile: those are private, even from the team.
require('dotenv').config();
const mongoose = require('mongoose');

const models = ['User', 'Journal', 'CycleEntry', 'Mood', 'ChatMessage'].map((name) => require(`./models/${name}`));

async function main() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/luna_db');
  for (const model of models) {
    console.log(`${model.modelName}: ${await model.countDocuments()}`);
  }
}

main()
  .catch((err) => { console.error(err.message); process.exitCode = 1; })
  .finally(() => mongoose.disconnect());
