const assert = require('node:assert/strict');
const { suite } = require('../test-helper');
const jwt = require('jsonwebtoken');
const request = require('supertest');
const Journal = require('../models/Journal');
const Mood = require('../models/Mood');
const ChatMessage = require('../models/ChatMessage');
const { getJwtSecret } = require('../config');

suite('accounts and privacy', async ({ t, server, signup }) => {
  await t.test('login works, and wrong or malformed credentials are refused', async () => {
    const { email } = await signup();
    const login = (body) => request(server).post('/api/auth/login').send(body);
    assert.equal((await login({ email, password: 'password1' })).status, 200);
    assert.equal((await login({ email, password: 'nope-nope' })).status, 401);
    assert.equal((await login({ email: { $gt: '' }, password: 'password1' })).status, 400);
  });

  await t.test('a token signed with the old public default secret is rejected', async () => {
    const { id } = await signup();
    const forged = jwt.sign({ id }, 'luna_super_secret_jwt_key_change_me_in_production');
    const res = await request(server).get('/api/auth/me').set('Authorization', `Bearer ${forged}`);
    assert.equal(res.status, 401);
  });

  await t.test('the server refuses a missing or short JWT secret', () => {
    const good = process.env.JWT_SECRET;
    try {
      delete process.env.JWT_SECRET;
      assert.throws(getJwtSecret);
      process.env.JWT_SECRET = 'short';
      assert.throws(getJwtSecret);
    } finally {
      process.env.JWT_SECRET = good;
    }
  });

  await t.test('one user cannot read, edit or delete another user\'s journal', async () => {
    const [a, b] = [await signup(), await signup()];
    const { body } = await a.as('post', '/api/journal').send({ title: 'Mine', content: 'Private' });
    const url = `/api/journal/${body.entry._id}`;
    assert.equal((await b.as('get', url)).status, 404);
    assert.equal((await b.as('put', url).send({ title: 'x' })).status, 404);
    assert.equal((await b.as('delete', url)).status, 404);
    assert.equal((await a.as('get', url)).status, 200);
  });

  await t.test('cycle insights work for a new user with no entries', async () => {
    const { as } = await signup();
    const res = await as('get', '/api/cycle/stats/insights');
    assert.equal(res.body.averageEnergyLevel, null);
  });

  await t.test('deleting an account deletes journals, moods and chat history', async () => {
    const { id, as } = await signup();
    await as('post', '/api/journal').send({ title: 'T', content: 'C' });
    await as('post', '/api/mood').send({ mood: 'calm', score: 6 });
    await as('post', '/api/chat/message').send({ message: 'I feel stressed today' });
    assert.equal((await as('delete', '/api/user/account')).status, 200);
    for (const model of [Journal, Mood, ChatMessage]) assert.equal(await model.countDocuments({ user: id }), 0);
  });

  await t.test('nobody can make themselves an admin through the API', async () => {
    const { as } = await signup({ role: 'admin' });
    await as('put', '/api/user/profile').send({ role: 'admin' });
    assert.equal((await as('get', '/api/growth')).status, 403);
  });
});
