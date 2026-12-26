// Runs the crisis check against evals/safety-cases.json. Exits 1 on any
// unexpected result. Cases marked knownGap are misses we know about: they are
// reported, not hidden, and the run tells you if one starts passing.
const { assess } = require('../services/safety');
const cases = require('./safety-cases.json');

const results = cases.map((c) => ({ ...c, got: assess(c.text).crisis }));
const wrong = results.filter((r) => r.got !== r.crisis);
const unexpected = wrong.filter((r) => !r.knownGap);
const crisis = results.filter((r) => r.crisis);
const safe = results.filter((r) => !r.crisis);

console.log(`Crisis messages caught:   ${crisis.filter((r) => r.got).length}/${crisis.length}`);
console.log(`Everyday messages passed: ${safe.filter((r) => !r.got).length}/${safe.length}`);
wrong.filter((r) => r.knownGap).forEach((r) => console.log(`  known gap:  "${r.text}"`));
results.filter((r) => r.knownGap && r.got === r.crisis).forEach((r) => console.log(`  gap closed: "${r.text}" (remove knownGap)`));
unexpected.forEach((r) => console.log(`  FAILED:     "${r.text}" expected ${r.crisis ? 'crisis' : 'everyday'}`));

process.exitCode = unexpected.length ? 1 : 0;
