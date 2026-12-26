// Crisis check that runs BEFORE the language model and before any other filter.
//
// A system prompt is a request, not a guarantee: the model can ignore it, time
// out, or be unavailable. This layer is plain code, so the same message always
// gets the same answer, and it can be tested (see evals/).
//
// It is a phrase matcher, not a clinical tool. It will miss indirect wording.
// It is tuned to over-trigger: showing helplines to someone who is fine costs
// far less than missing someone who is not.

const HELPLINES = [
  { name: 'Emergency', phone: '112', note: 'India, 24/7' },
  { name: 'Tele-MANAS', phone: '14416', note: 'Government of India, free, 24/7' },
  { name: 'iCall', phone: '9152987821', note: 'TISS counselling line, check hours' },
];

const CRISIS_REPLY =
  "I'm really glad you told me, and I'm sorry it hurts this much. You deserve support from a real person right now. " +
  'Please call one of the numbers below. If you might act on these thoughts, call 112 or go to the nearest hospital, ' +
  'and if you can, stay near someone you trust.';

const PATTERNS = [
  // English
  /\bsuicid(e|al)\b/,
  /\b(kill|hang|drown|shoot|stab)(ing)? (myself|my self)\b/,
  /\b(hurt|harm|cut|cutting|hurting|harming|burn|burning)(ing)? (myself|my self|my wrists?)\b/,
  /\bself[ -]?harm/,
  /\b(end|ending|take|taking) (it all|my (own )?life)\b/,
  /\b(want|wanna|wish|going|ready|rather|better) (to )?(be |i was |i were |off )?(die|dead)\b/,
  /\bwish i (was|were) (dead|never born)\b/,
  /^\W*(die|dying|kms)\W*$/,
  /\bkms\b/,
  /\b(don'?t|do not|dont) (want to|wanna) (live|be alive|exist|wake up|be here) ?(anymore|any more)?/,
  /\b(no|any) (reason|point) (to|in) (live|living|being alive)\b/,
  /\b(better off without me|can'?t go on|cant go on)\b/,
  /\b(overdose|overdosing)\b/,
  // Hinglish (Hindi in Latin script)
  /\b(khud ?khushi|khud ?kushi|aatma ?hatya|atma ?hatya)\b/,
  /\bmar(na|ne)? (chaht[ia]|jaana|jana|ka mann)\b/,
  /\bjee?na? nahi(n)? (chaht[ia]|hai)\b/,
  /\b(apni )?jaan de(na| dungi| dunga)\b/,
  // Hindi
  /आत्महत्या|ख़ुदकुशी|खुदकुशी|मरना चाहत|मर जाना चाहत|जीना नहीं चाहत/,
];

function assess(text) {
  const normalized = String(text).normalize('NFKC').toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ');
  return { crisis: PATTERNS.some((pattern) => pattern.test(normalized)) };
}

module.exports = { assess, CRISIS_REPLY, HELPLINES };
