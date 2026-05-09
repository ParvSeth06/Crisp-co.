const router = require('express').Router()
const fs = require('fs')
const path = require('path')
const requireAuth = require('../middleware/auth')

const DB = path.join(__dirname, '../data/settings.json')
const read  = () => JSON.parse(fs.readFileSync(DB, 'utf8'))
const write = (d) => fs.writeFileSync(DB, JSON.stringify(d, null, 2))

router.get('/', (req, res) => res.json(read()))

router.put('/', requireAuth, (req, res) => {
  const updated = { ...read(), ...req.body }
  write(updated)
  res.json(updated)
})

module.exports = router
