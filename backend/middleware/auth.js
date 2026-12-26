const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { getJwtSecret } = require('../config');

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        message: 'Not authorized, no token',
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const userId = decoded.id || decoded._id || decoded.userId;

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(401).json({
        message: 'Not authorized, user not found',
      });
    }

    req.user = user;

    next();
  } catch (err) {
    console.error('Auth middleware error:', err.message);

    return res.status(401).json({
      message: 'Not authorized, token failed',
    });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admins only' });
  }
  return next();
};

module.exports = { protect, adminOnly };