const jwt = require('jsonwebtoken')

module.exports = function requireAuth(req, res, next) {
  const auth = req.headers.authorization
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }
  try {
    req.admin = jwt.verify(auth.slice(7), process.env.JWT_SECRET || 'crispnco-secret')
    next()
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}
