const assert = require('node:assert/strict');
const { suite } = require('../test-helper');
const mongoose = require('mongoose');
const User = require('../models/User');
const Mood = require('../models/Mood');
const { getGrowth } = require('../services/growth');

suite('growth', async ({ t }) => {
  let n = 0;

  await t.test('growth metrics count correctly and hide small channels', async () => {
    await User.deleteMany({});
    await Mood.deleteMany({});
    const now = new Date();
    const ago = (d) => new Date(now.getTime() - d * 864e5);
    const add = async (source, joined, activeAfter = []) => {
      n += 1;
      const _id = new mongoose.Types.ObjectId();
      await User.collection.insertOne({ _id, email: `g${n}@luna.test`, role: 'user', onboardingCompleted: true, attribution: { source }, createdAt: ago(joined) });
      if (activeAfter.length) await Mood.collection.insertMany(activeAfter.map((d) => ({ user: _id, createdAt: ago(joined - d) })));
    };
    await add('club', 20, [1, 8]); // activated and retained
    await add('club', 20, [1]);    // activated only
    await add('club', 20, [8]);    // retained only
    await add('club', 20);         // neither
    await add('club', 3, [1]);     // activated, too new to judge retention
    await add('rare', 20, [1]);    // channel too small to show

    const growth = await getGrowth(now);
    assert.equal(growth.totals.signups, 6);
    assert.deepEqual(growth.channels.map((c) => c.source), ['club']);
    const [club] = growth.channels;
    assert.equal(club.activated, 3);
    assert.equal(club.retentionEligible, 4);
    assert.equal(club.retained, 2);
    assert.equal(club.retentionRate, 50);
    assert.equal(growth.hidden.signups, 1);
  });
});
