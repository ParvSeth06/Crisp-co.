require('dotenv').config({ path: __dirname + '/.env' })
const express = require('express')
const cors    = require('cors')
const path    = require('path')
const fs      = require('fs')

const app  = express()
const PORT = process.env.PORT || 4000

// ─── Ensure data + uploads dirs exist ────────────────────────────────────────
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

// ─── Middleware ───────────────────────────────────────────────────────────────
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:4000',
  process.env.FRONTEND_URL, // e.g. https://crispnco.vercel.app
].filter(Boolean)

app.use(cors({ origin: allowedOrigins, credentials: true }))
app.use(express.json())

// ─── Static: uploaded images ──────────────────────────────────────────────────
app.use('/uploads', express.static(uploadsDir))

// ─── API routes ───────────────────────────────────────────────────────────────
app.use('/api/auth',     require('./routes/auth'))
app.use('/api/products', require('./routes/products'))
app.use('/api/settings', require('./routes/settings'))
app.use('/api/upload',   require('./routes/upload'))

// ─── Static: admin dashboard (everything else) ───────────────────────────────
const adminDir = path.join(__dirname, 'admin')
app.use(express.static(adminDir))
app.get('*', (req, res) => res.sendFile(path.join(adminDir, 'index.html')))

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Crisp&Co. Admin  →  http://localhost:${PORT}\n`)
})
