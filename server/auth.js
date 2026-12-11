const jwt = require('jsonwebtoken');
function createToken(user) {
  return jwt.sign({ userId: user._id.toString(), email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
}
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  try {
    if (!token) return res.status(401).json({ error: 'Please sign in to continue.' });
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch { return res.status(401).json({ error: 'Your session expired. Please sign in again.' }); }
}
module.exports = { createToken, requireAuth };
