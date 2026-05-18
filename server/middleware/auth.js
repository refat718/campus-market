const jwt = require('jsonwebtoken');
const { jwt: jwtConfig } = require('../config');

function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ code: 401, msg: '请先登录' });
  }
  try {
    req.user = jwt.verify(header.split(' ')[1], jwtConfig.secret);
    next();
  } catch {
    return res.status(401).json({ code: 401, msg: '登录已过期' });
  }
}

function authOptional(req, res, next) {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(header.split(' ')[1], jwtConfig.secret);
    } catch { /* ignore */ }
  }
  next();
}

module.exports = { authRequired, authOptional };
