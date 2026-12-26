const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const isTest = () => process.env.NODE_ENV === 'test';

const limiter = (windowMs, limit, message) =>
  rateLimit({ windowMs, limit, standardHeaders: true, legacyHeaders: false, skip: isTest, message: { message } });

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(express.json({ limit: '100kb' }));

if (!isTest()) {
  app.use((req, res, next) => {
    // Path only: query strings can carry personal data.
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });
}

const credentialLimit = limiter(15 * 60 * 1000, 30, 'Too many attempts. Please try again in 15 minutes.');
app.use(['/api/auth/login', '/api/auth/register'], credentialLimit);

app.use('/api/auth', require('./routes/auth'));
app.use('/api/journal', require('./routes/journal'));
app.use('/api/cycle', require('./routes/cycle'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/mood', require('./routes/mood'));
app.use('/api/user', require('./routes/user'));
app.use('/api/growth', require('./routes/growth'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'Luna API is running 🌙', timestamp: new Date() });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((err, req, res, next) => {
  if (err.status && err.status < 500) {
    return res.status(err.status).json({ message: 'Invalid request' });
  }
  console.error('Server Error:', err.stack);
  return res.status(500).json({ message: 'Internal server error' });
});

module.exports = app;
