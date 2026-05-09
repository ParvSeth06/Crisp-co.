const router = require('express').Router()
const fs = require('fs')
const path = require('path')
const requireAuth = require('../middleware/auth')

const DB = path.join(__dirname, '../data/products.json')

const read  = () => JSON.parse(fs.readFileSync(DB, 'utf8'))
const write = (d) => fs.writeFileSync(DB, JSON.stringify(d, null, 2))
const sort  = (arr) => [...arr].sort((a, b) => (a.orderRank ?? 99) - (b.orderRank ?? 99))

// Public — active products only
router.get('/', (req, res) => {
  const { products } = read()
  res.json(sort(products.filter(p => p.active !== false)))
})

// Admin — all products
router.get('/all', requireAuth, (req, res) => {
  res.json(sort(read().products))
})

// Admin — create
router.post('/', requireAuth, (req, res) => {
  const db = read()
  if (db.products.find(p => p.slug === req.body.slug)) {
    return res.status(409).json({ error: 'Slug already exists' })
  }
  const product = {
    id:          `prod_${Date.now()}`,
    slug:        req.body.slug,
    name:        req.body.name        || 'New Flavor',
    tagline:     req.body.tagline     || '',
    bgFrom:      req.body.bgFrom      || '#333',
    bgTo:        req.body.bgTo        || '#111',
    accent:      req.body.accent      || '#888',
    image:       req.body.image       || '',
    price:       Number(req.body.price) || 50,
    tastingNotes:req.body.tastingNotes|| '',
    pairings:    req.body.pairings    || '',
    orderRank:   Number(req.body.orderRank) || 99,
    active:      req.body.active !== false,
  }
  db.products.push(product)
  write(db)
  res.status(201).json(product)
})

// Admin — update
router.put('/:slug', requireAuth, (req, res) => {
  const db = read()
  const idx = db.products.findIndex(p => p.slug === req.params.slug)
  if (idx === -1) return res.status(404).json({ error: 'Product not found' })
  db.products[idx] = { ...db.products[idx], ...req.body }
  write(db)
  res.json(db.products[idx])
})

// Admin — delete
router.delete('/:slug', requireAuth, (req, res) => {
  const db = read()
  const idx = db.products.findIndex(p => p.slug === req.params.slug)
  if (idx === -1) return res.status(404).json({ error: 'Product not found' })
  db.products.splice(idx, 1)
  write(db)
  res.json({ ok: true })
})

module.exports = router
