const router = require('express').Router()
const jwt = require('jsonwebtoken')

router.post('/login', (req, res) => {
  const { username, password } = req.body
  const validUser = username === (process.env.ADMIN_USERNAME || 'admin')
  const validPass = password === (process.env.ADMIN_PASSWORD || 'crispnco2024')

  if (!validUser || !validPass) {
    return res.status(401).json({ error: 'Invalid username or password' })
  }

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET || 'crispnco-secret',
    { expiresIn: '7d' }
  )
  res.json({ token, username })
})

module.exports = router
