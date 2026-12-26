// Product metrics, computed as counts only. No names, emails, journal text or
// chat content ever leave this file.
const User = require('../models/User');
const Journal = require('../models/Journal');
const Mood = require('../models/Mood');
const CycleEntry = require('../models/CycleEntry');
const ChatMessage = require('../models/ChatMessage');

const DAY = 24 * 60 * 60 * 1000;
const MIN_GROUP = 5; // Smaller groups are merged, so a channel can't single someone out.

const rate = (n, total) => (total ? Math.round((n / total) * 100) : null);

async function getGrowth(now = new Date()) {
  const users = await User.find({ role: { $ne: 'admin' } }).select('createdAt onboardingCompleted attribution').lean();

  const activity = new Map(users.map((u) => [String(u._id), []]));
  const sources = [
    Journal.find().select('user createdAt').lean(),
    Mood.find().select('user createdAt').lean(),
    CycleEntry.find().select('user createdAt').lean(),
    ChatMessage.find({ role: 'user' }).select('user createdAt').lean(),
  ];
  for (const events of await Promise.all(sources)) {
    for (const e of events) activity.get(String(e.user))?.push(e.createdAt.getTime());
  }

  const rows = users.map((u) => {
    const start = u.createdAt.getTime();
    const times = activity.get(String(u._id));
    const activeBetween = (from, to) => times.some((t) => t >= start + from * DAY && t < start + to * DAY);
    return {
      source: u.attribution?.source || 'direct',
      onboarded: u.onboardingCompleted,
      // Activated: did something real in the first week.
      activated: activeBetween(0, 7),
      // Retention only counts people whose second week is already over.
      eligible: now.getTime() - start >= 14 * DAY,
      retained: activeBetween(7, 14),
    };
  });

  const summarize = (list) => {
    const eligible = list.filter((r) => r.eligible);
    const count = (key, from = list) => from.filter((r) => r[key]).length;
    return {
      signups: list.length,
      onboarded: count('onboarded'),
      activated: count('activated'),
      activationRate: rate(count('activated'), list.length),
      retentionEligible: eligible.length,
      retained: count('retained', eligible),
      retentionRate: rate(count('retained', eligible), eligible.length),
    };
  };

  const groups = {};
  rows.forEach((r) => (groups[r.source] = groups[r.source] || []).push(r));
  const channels = [];
  let small = [];
  for (const [source, list] of Object.entries(groups)) {
    if (list.length >= MIN_GROUP) channels.push({ source, ...summarize(list) });
    else small = small.concat(list);
  }
  channels.sort((a, b) => b.signups - a.signups);

  return {
    synthetic: process.env.LUNA_DEMO === 'true',
    totals: summarize(rows),
    channels,
    hidden: { signups: small.length, minGroup: MIN_GROUP },
  };
}

module.exports = { getGrowth };
