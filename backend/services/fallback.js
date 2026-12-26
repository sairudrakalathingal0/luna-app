// Used when Gemini is not configured or not reachable. Crisis messages never
// get this far: services/safety.js handles them first.

// ===========================
// Detect random text / keyboard smashing
// ===========================
function isGibberish(text) {
  const msg = text.toLowerCase().trim();

  const allowedShort = [
    'hi',
    'hey',
    'hello',
    'ok',
    'okay',
    'yes',
    'no',
    'fine',
    'good',
    'sad',
    'bad',
  ];

  if (allowedShort.includes(msg)) {
    return false;
  }

  if (msg.length <= 3) {
    return true;
  }

  // If it has spaces, it is probably a sentence.
  // Example: "i feel sad" should not be treated as gibberish.
  if (msg.includes(' ')) {
    return false;
  }

  // If it contains numbers or symbols randomly
  if (/^[^a-zA-Z]+$/.test(msg)) {
    return true;
  }

  if (msg.length >= 5) {
    const vowels = msg.match(/[aeiou]/g) || [];
    const consonants = msg.match(/[bcdfghjklmnpqrstvwxyz]/g) || [];
    const vowelRatio = vowels.length / msg.length;

    // Too few vowels usually means random typing
    if (vowelRatio < 0.2) {
      return true;
    }

    // Repeated same letter
    if (/(.)\1{2,}/.test(msg)) {
      return true;
    }

    // Too many consonants together
    if (/[bcdfghjklmnpqrstvwxyz]{5,}/.test(msg)) {
      return true;
    }

    // Looks like keyboard smashing
    if (consonants.length >= 6 && vowels.length <= 2) {
      return true;
    }
  }

  return false;
}

// ===========================
// Fallback replies if Gemini fails
// ===========================
function getFallbackResponse(message) {
  const lowerMsg = message.toLowerCase().trim();

  if (isGibberish(lowerMsg)) {
    return "I’m not sure I understood that. Could you rephrase it in a clear sentence?";
  }

  if (
    lowerMsg === 'hi' ||
    lowerMsg === 'hello' ||
    lowerMsg === 'hey'
  ) {
    return 'Hi, I’m here with you. How are you feeling today?';
  }

  if (
    lowerMsg.includes('bloating') ||
    lowerMsg.includes('bloated') ||
    lowerMsg.includes('period bloating')
  ) {
    return 'Bloating during periods is common and can feel uncomfortable. Warm water, light walking, reducing very salty foods, potassium-rich foods like banana, and drinking enough water may help. Some people also feel better with ginger tea, fennel tea, or a warm compress on the abdomen. If bloating is severe, very painful, or unusual for you, it is better to check with a doctor.';
  }

  if (
    lowerMsg.includes('cramp') ||
    lowerMsg.includes('period pain') ||
    lowerMsg.includes('stomach pain')
  ) {
    return 'Period cramps can sometimes be eased with a warm compress, warm fluids, gentle stretching, light walking, and rest. Ginger tea or fennel tea may help some people. If the pain is very severe, suddenly worse, or stops you from doing normal activities, please consider speaking with a healthcare professional.';
  }

  if (
    lowerMsg.includes('anxious') ||
    lowerMsg.includes('anxiety') ||
    lowerMsg.includes('panic')
  ) {
    return 'That sounds really uncomfortable. Try taking one slow breath in, holding it for a moment, and breathing out gently. What do you think triggered this anxiety today?';
  }

  if (
    lowerMsg.includes('sad') ||
    lowerMsg.includes('cry') ||
    lowerMsg.includes('depressed')
  ) {
    return 'I’m sorry you’re feeling this way. Your feelings are valid, and you do not have to explain everything perfectly. Do you want to talk about what made you feel sad?';
  }

  if (
    lowerMsg.includes('stress') ||
    lowerMsg.includes('overwhelm') ||
    lowerMsg.includes('tired')
  ) {
    return 'It sounds like you have been carrying a lot. Take a small pause and let yourself breathe for a moment. What is the biggest thing stressing you right now?';
  }

  const fallbackReplies = [
    'I’m not sure I understood that clearly. Could you explain it in another way?',
    'Could you rephrase that a little? I want to understand you properly.',
    'I didn’t quite catch what you meant. Can you tell me in a full sentence?',
    'Can you share a bit more context so I can respond better?',
  ];

  return fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
}

module.exports = { isGibberish, getFallbackResponse };
