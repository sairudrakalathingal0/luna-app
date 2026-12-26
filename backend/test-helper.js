// Gives each test file its own database and server, so files can run in parallel.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-only-secret-test-only-secret-test';
process.env.GEMINI_API_KEY = '';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const mongoose = require('mongoose');
const request = require('supertest');
const { startMemoryDb } = require('./scripts/memory-db');
const app = require('./app');
const User = require('./models/User');

let n = 0;

function suite(name, run) {
  test(name, async (t) => {
    const db = await startMemoryDb();
    let server;
    try {
      await mongoose.connect(db.getUri('luna_test'));
      await User.init();
      server = http.createServer(app);
      await new Promise((resolve) => { server.listen(0, resolve); });

      const signup = async (extra = {}) => {
        n += 1;
        const email = `t${n}@luna.test`;
        const res = await request(server).post('/api/auth/register')
          .send({ name: 'Test', email, password: 'password1', ...extra });
        assert.equal(res.status, 201);
        const as = (method, url) => request(server)[method](url).set('Authorization', `Bearer ${res.body.token}`);
        return { id: res.body.user.id, email, as };
      };
      await run({ t, server, signup });
    } finally {
      if (server) server.close();
      await mongoose.disconnect();
      await db.stop();
    }
  });
}

module.exports = { suite };
