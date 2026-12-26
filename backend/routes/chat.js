// routes/chat.js
// Order matters: crisis check -> unclear-text check -> Gemini -> fallback.

const express = require('express');
const rateLimit = require('express-rate-limit');

const router = express.Router();

const ChatMessage = require('../models/ChatMessage');
const { protect } = require('../middleware/auth');
const { assess, CRISIS_REPLY, HELPLINES } = require('../services/safety');
const { buildPrompt, getRecentPhase } = require('../services/prompt');
const { generateReply, isConfigured } = require('../services/gemini');
const { isGibberish, getFallbackResponse } = require('../services/fallback');

const MAX_LENGTH = 5000;

router.use(protect);

// Per user, and only for ordinary messages: a crisis message is never refused.
const messageLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user._id),
  skip: (req) => process.env.NODE_ENV === 'test' || assess(req.body?.message || '').crisis,
  message: { message: 'You are sending messages quickly. Please wait a minute.' },
});

async function answer(user, sessionId, text) {
  if (isGibberish(text)) {
    return { reply: 'I’m not sure I understood that. Could you rephrase it in a clear sentence?', kind: 'unclear' };
  }

  if (isConfigured()) {
    const [history, recent] = await Promise.all([
      ChatMessage.find({ user: user._id, sessionId }).sort({ createdAt: -1 }).limit(10).lean(),
      getRecentPhase(user._id),
    ]);
    const reply = await generateReply(buildPrompt(user, recent), history.reverse());
    if (reply) return { reply: reply.slice(0, MAX_LENGTH), kind: 'ai' };
  }

  return { reply: getFallbackResponse(text), kind: 'fallback' };
}

// ===========================
// POST /api/chat/message
// ===========================
router.post('/message', messageLimit, async (req, res) => {
  const { message, sessionId: givenSession } = req.body;

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ message: 'Message cannot be empty.' });
  }

  const text = message.trim();
  const crisis = assess(text).crisis;
  const sessionId = typeof givenSession === 'string' && givenSession ? givenSession : `session_${Date.now()}_${req.user._id}`;
  const save = (role, content) => ChatMessage.create({ user: req.user._id, role, content, sessionId });

  if (crisis) {
    // Reply first. Saving history must never block or break this answer.
    res.json({ reply: CRISIS_REPLY, helplines: HELPLINES, sessionId, isAI: false, kind: 'crisis' });
    try {
      await save('user', text.slice(0, MAX_LENGTH));
      await save('assistant', CRISIS_REPLY);
    } catch (err) {
      console.error('Could not save chat history:', err.name);
    }
    return undefined;
  }

  if (text.length > MAX_LENGTH) {
    return res.status(400).json({ message: `Message cannot exceed ${MAX_LENGTH} characters.` });
  }

  try {
    await save('user', text);
    const { reply, kind } = await answer(req.user, sessionId, text);
    await save('assistant', reply);
    return res.json({ reply, sessionId, isAI: kind === 'ai', kind });
  } catch (err) {
    console.error('Chat error:', err.name);
    return res.status(500).json({ message: 'Error processing your message. Please try again.' });
  }
});

// ===========================
// GET /api/chat/history
// ===========================
router.get('/history', async (req, res) => {
  try {
    const { sessionId, limit = 50 } = req.query;

    const query = {
      user: req.user._id,
    };

    if (sessionId) {
      query.sessionId = sessionId;
    }

    const messages = await ChatMessage.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    return res.json({
      // Put the numbers back on past crisis replies, so a page reload never loses them.
      messages: messages.reverse().map((m) => (
        m.role === 'assistant' && m.content === CRISIS_REPLY ? { ...m.toObject(), helplines: HELPLINES } : m
      )),
    });
  } catch (err) {
    console.error('History error:', err);

    return res.status(500).json({
      message: 'Error fetching chat history.',
    });
  }
});

// ===========================
// GET /api/chat/sessions
// ===========================
router.get('/sessions', async (req, res) => {
  try {
    const sessions = await ChatMessage.aggregate([
      {
        $match: {
          user: req.user._id,
        },
      },
      {
        $sort: {
          createdAt: 1,
        },
      },
      {
        $group: {
          _id: '$sessionId',
          lastMessage: { $last: '$content' },
          lastDate: { $last: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          lastDate: -1,
        },
      },
      {
        $limit: 20,
      },
    ]);

    return res.json({
      sessions,
    });
  } catch (err) {
    console.error('Sessions error:', err);

    return res.status(500).json({
      message: 'Error fetching sessions.',
    });
  }
});

module.exports = router;
