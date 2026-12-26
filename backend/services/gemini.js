const fetch = require('node-fetch');

const TIMEOUT_MS = 20000;

const isConfigured = () => Boolean(process.env.GEMINI_API_KEY);

// Returns the reply text, or null if Gemini is unavailable or returned nothing.
async function generateReply(systemPrompt, history) {
  if (!isConfigured()) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      // Key goes in a header so it never lands in URL logs.
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: history.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        generationConfig: { temperature: 0.75, maxOutputTokens: 350, topP: 0.9 },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error('Gemini API error: status', response.status);
      return null;
    }

    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  } catch (err) {
    console.error('Gemini request failed:', err.name);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { generateReply, isConfigured };
