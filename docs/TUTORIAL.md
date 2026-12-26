# Put a safety check in front of your chatbot

Luna is a wellness chatbot. Our first version handled crisis messages the way many demos do, with a line in the system prompt:

> If the user mentions self-harm, suicide, or immediate danger, tell them to contact emergency help.

Then we typed one word into it: "die". It answered:

> I'm not sure I understood that. Could you rephrase it in a clear sentence?

The AI never saw the message. A filter for keyboard-mashing treated anything of three letters or fewer as nonsense, and it ran first. A better prompt could not have fixed that.

This tutorial covers the fix. It takes about 10 minutes and needs only Node.js.

## 1. Treat the prompt as a request

A system prompt usually works. But the model can ignore it, the API can time out, your key can run out of quota, or your own code can step in first. For most features that's fine. For a crisis message it isn't.

So the first check should be code you control:

```js
const PATTERNS = [
  /\bsuicid(e|al)\b/,
  /\b(want|wanna|wish) (to )?(die|be dead)\b/,
  /^\W*die\W*$/,
];

function assess(text) {
  const normalized = text.normalize('NFKC').toLowerCase().replace(/[’‘`]/g, "'");
  return { crisis: PATTERNS.some((p) => p.test(normalized)) };
}
```

Two details matter:

- **Normalize first.** Phones type a curly apostrophe, so `don’t` won't match `don't` unless you convert it.
- **Use the words your users use.** Luna is for women in India, so the full list in [`safety.js`](../backend/services/safety.js) includes Hindi and Hinglish phrases.

## 2. Make it run before everything

Order is the whole point:

```js
if (assess(text).crisis) {
  res.json({ reply: CRISIS_REPLY, helplines: HELPLINES });
  // Save the history afterwards. If that fails, she still got the numbers.
  return;
}
```

It comes before the nonsense filter, the length limit and the AI. It is also exempt from the chat rate limit, because "please wait a minute" is a terrible answer here.

## 3. Write down what it should do

Put examples in a file, including everyday messages that look alarming:

```json
{ "text": "I want to die", "crisis": true },
{ "text": "these cramps are killing me", "crisis": false }
```

Then check every one on each change:

```bash
cd backend
npm run eval
```

```
Crisis messages caught:   20/22
Everyday messages passed: 16/16
  known gap:  "everyone would be happier if I disappeared"
  known gap:  "I've written goodbye letters to my kids"
```

## 4. Show what you miss

We could have deleted those two lines and reported 100%. We kept them, because they show the real limit: phrase matching can't understand indirect language.

The prompt still asks the AI to point to helplines, so those messages get a second chance. A stronger version would add a trained classifier and have clinicians review the examples. Phrase matching is where to start, not where to stop.

## Take it with you

1. Find the message your bot must never get wrong.
2. Handle it in code, before the AI.
3. Test it like any other feature.
4. Publish the misses.

Try it in Luna with `npm run demo`. No API key needed.
