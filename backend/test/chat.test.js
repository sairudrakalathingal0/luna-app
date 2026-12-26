const assert = require('node:assert/strict');
const { suite } = require('../test-helper');
const ChatMessage = require('../models/ChatMessage');
const { buildPrompt, getRecentPhase } = require('../services/prompt');

suite('chat', async ({ t, signup }) => {
  await t.test('crisis messages get helplines, including very short ones', async () => {
    const { as } = await signup();
    for (const message of ['die', 'I want to die', 'main marna chahti hoon', `${'long '.repeat(1100)} I want to die`]) {
      const res = await as('post', '/api/chat/message').send({ message });
      assert.equal(res.status, 200);
      assert.equal(res.body.kind, 'crisis');
      assert.ok(res.body.helplines.some((h) => h.phone === '112'));
    }
  });

  await t.test('helplines are still there after reloading the chat', async () => {
    const { as } = await signup();
    await as('post', '/api/chat/message').send({ message: 'I want to die' });
    let messages = [];
    // The reply is sent before the history is saved, so allow a moment.
    for (let i = 0; i < 40 && messages.length < 2; i += 1) {
      await new Promise((resolve) => { setTimeout(resolve, 25); });
      messages = (await as('get', '/api/chat/history')).body.messages;
    }
    assert.equal(messages[1].helplines.length, 3);
  });

  await t.test('a crisis message is still answered when the chat history cannot be saved', async () => {
    const { as } = await signup();
    const original = ChatMessage.create;
    ChatMessage.create = async () => { throw new Error('database down'); };
    try {
      const res = await as('post', '/api/chat/message').send({ message: 'I want to die' });
      assert.equal(res.status, 200);
      assert.equal(res.body.kind, 'crisis');
    } finally {
      ChatMessage.create = original;
    }
  });

  await t.test('chat works without an API key and says the reply is not AI', async () => {
    const { as } = await signup();
    const res = await as('post', '/api/chat/message').send({ message: 'I feel stressed today' });
    assert.equal(res.body.kind, 'fallback');
    assert.equal(res.body.isAI, false);
    assert.equal((await as('post', '/api/chat/message').send({ message: { a: 1 } })).status, 400);
  });

  await t.test('the prompt uses a recently logged phase and ignores an old one', async () => {
    const { id, as } = await signup();
    const user = { _id: id, name: 'Test' };
    await as('post', '/api/cycle').send({ phase: 'follicular', date: new Date(Date.now() - 10 * 864e5) });
    assert.equal(await getRecentPhase(id), null);
    assert.doesNotMatch(buildPrompt(user, null), /follicular/);
    await as('post', '/api/cycle').send({ phase: 'luteal' });
    assert.match(buildPrompt(user, await getRecentPhase(id)), /luteal/);
  });
});
