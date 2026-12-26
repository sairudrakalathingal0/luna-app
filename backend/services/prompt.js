const CycleEntry = require('../models/CycleEntry');

const BASE_PROMPT = `
You are a compassionate AI wellness companion for women's emotional wellness.

Your role:
- Give warm, supportive, non-judgmental emotional support.
- Help users reflect on feelings, stress, mood, periods, hormones, grief, pregnancy, postpartum, menopause, relationships, and aging-related emotional changes.
- Keep replies natural and human-like.
- Do not repeat the app name often.
- Do not sound like a script.
- Do not give the same response again and again.

Response style:
- Keep replies short: 3 to 6 sentences.
- Use the user's name only occasionally, not every time.
- Ask one gentle follow-up question when useful.
- Validate feelings, but respond specifically to what the user typed.
- If the user only says "hi", greet them normally and ask how they are feeling.
- If the user sends unclear text, ask them to rephrase clearly.

Safety:
- Do not diagnose medical or mental health conditions.
- Do not replace doctors, therapists, or emergency support.
- If the user mentions self-harm, suicide, or immediate danger, tell them to call 112 or Tele-MANAS on 14416 immediately.
`;

const FRESH_DAYS = 3;

// The phase is only used if she logged it recently. We never infer it from
// cycle length: a guess presented as fact is worse than no context.
async function getRecentPhase(userId) {
  const since = new Date(Date.now() - FRESH_DAYS * 24 * 60 * 60 * 1000);
  const entry = await CycleEntry.findOne({ user: userId, date: { $gte: since } }).sort({ date: -1 }).lean();
  return entry ? { phase: entry.phase, energyLevel: entry.energyLevel } : null;
}

function buildPrompt(user, recent) {
  const context = [`The user's name is ${user.name}.`];
  if (recent) {
    context.push(
      `In the last ${FRESH_DAYS} days she logged her cycle phase as ${recent.phase}, with energy ${recent.energyLevel}/10.`,
      'Use this only when it helps. Do not assume her feelings are caused by her cycle, and never dismiss them as hormonal.'
    );
  }
  return `${BASE_PROMPT}\n${context.join('\n')}`;
}

module.exports = { buildPrompt, getRecentPhase };
