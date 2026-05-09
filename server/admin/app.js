// ── Config ──────────────────────────────────────────────────────────────────
const API           = ''   // same origin as the admin
const FRONTEND_BASE = 'http://localhost:5173'  // for /public images

// ── State ───────────────────────────────────────────────────────────────────
let token        = localStorage.getItem('cc_token')
let currentTab   = 'products'
let products     = []
let settings     = {}
let editingSlug  = null   // null = new product
let pendingDeleteSlug = null

// ── Boot ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (token) { showDashboard(); loadAll() }
  else       { showLogin() }

  document.getElementById('loginPassword')
    .addEventListener('keydown', e => { if (e.key === 'Enter') login() })
})

// ── Auth ────────────────────────────────────────────────────────────────────
async function login() {
  const username = document.getElementById('loginUsername').value.trim()
  const password = document.getElementById('loginPassword').value
  const errEl    = document.getElementById('loginError')
  errEl.style.display = 'none'

  try {
    const res  = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Login failed')

    token = data.token
    localStorage.setItem('cc_token', token)
    document.getElementById('adminName').textContent = `Signed in as ${data.username}`
    showDashboard()
    loadAll()
  } catch (err) {
    errEl.textContent    = err.message
    errEl.style.display  = 'block'
  }
}

function logout() {
  token = null
  localStorage.removeItem('cc_token')
  showLogin()
}

function showLogin() {
  document.getElementById('loginPage').style.display = 'flex'
  document.getElementById('app').style.display       = 'none'
}

function showDashboard() {
  document.getElementById('loginPage').style.display = 'none'
  document.getElementById('app').style.display       = 'flex'
  const decoded = parseJwt(token)
  if (decoded) document.getElementById('adminName').textContent = `Signed in as ${decoded.username}`
}

function parseJwt(t) {
  try { return JSON.parse(atob(t.split('.')[1])) } catch { return null }
}

// ── Load data ────────────────────────────────────────────────────────────────
async function loadAll() {
  await Promise.all([loadProducts(), loadSettings()])
}

async function loadProducts() {
  document.getElementById('productsLoading').style.display = 'flex'
  document.getElementById('productsGrid').style.display    = 'none'
  try {
    const res = await authFetch(`${API}/api/products/all`)
    if (res.status === 401) { logout(); return }
    products = await res.json()
    renderProducts()
  } catch {
    toast('Could not load products', 'error')
  } finally {
    document.getElementById('productsLoading').style.display = 'none'
    document.getElementById('productsGrid').style.display    = 'grid'
  }
}

async function loadSettings() {
  document.getElementById('settingsLoading').style.display  = 'flex'
  document.getElementById('settingsContent').style.display  = 'none'
  try {
    const res = await fetch(`${API}/api/settings`)
    settings  = await res.json()
    populateSettings()
  } catch {
    toast('Could not load settings', 'error')
  } finally {
    document.getElementById('settingsLoading').style.display = 'none'
    document.getElementById('settingsContent').style.display = 'block'
  }
}

// ── Tabs ─────────────────────────────────────────────────────────────────────
function showTab(tab) {
  currentTab = tab
  document.getElementById('productsTab').style.display = tab === 'products' ? 'block' : 'none'
  document.getElementById('settingsTab').style.display = tab === 'settings' ? 'block' : 'none'
  document.getElementById('navProducts').classList.toggle('active', tab === 'products')
  document.getElementById('navSettings').classList.toggle('active', tab === 'settings')
}

// ── Render products ──────────────────────────────────────────────────────────
function getImgSrc(image) {
  if (!image) return ''
  if (image.startsWith('http'))     return image
  if (image.startsWith('/uploads/')) return image
  return FRONTEND_BASE + image
}

function renderProducts() {
  const grid = document.getElementById('productsGrid')
  if (!products.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="icon">🌶️</div>
        <h3>No flavors yet</h3>
        <p>Click "Add New Flavor" to create your first Snikks flavor.</p>
      </div>`
    return
  }
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-card-img"
        style="background:linear-gradient(135deg,${p.bgFrom},${p.bgTo})">
        ${p.image
          ? `<img src="${getImgSrc(p.image)}" alt="${p.name}" onerror="this.style.display='none'">`
          : `<div style="font-size:36px">🍌</div>`}
        <div style="position:absolute;top:10px;right:10px">
          <span class="badge ${p.active ? 'badge-active' : 'badge-hidden'}">
            ${p.active ? 'Active' : 'Hidden'}
          </span>
        </div>
      </div>
      <div class="product-card-body">
        <div class="product-card-name">${p.name}</div>
        <div class="product-card-meta">₹${p.price} · Order #${p.orderRank}</div>
        <div class="product-card-actions">
          <button class="btn btn-edit"   onclick="openEditModal('${p.slug}')">✏️ Edit</button>
          <button class="btn btn-danger" onclick="confirmDelete('${p.slug}','${p.name}')">🗑️</button>
        </div>
      </div>
    </div>
  `).join('')
}

// ── Modal: open / close ──────────────────────────────────────────────────────
function openAddModal() {
  editingSlug = null
  document.getElementById('modalTitle').textContent = 'Add New Flavor'
  document.getElementById('saveBtn').textContent    = 'Create Flavor'
  resetForm()
  document.getElementById('modalBackdrop').classList.add('open')
}

function openEditModal(slug) {
  const p = products.find(x => x.slug === slug)
  if (!p) return
  editingSlug = slug
  document.getElementById('modalTitle').textContent = `Edit — ${p.name}`
  document.getElementById('saveBtn').textContent    = 'Save Changes'
  fillForm(p)
  document.getElementById('modalBackdrop').classList.add('open')
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open')
}

// ── Form helpers ─────────────────────────────────────────────────────────────
function resetForm() {
  ['name','slug','tagline','image','tastingNotes','pairings'].forEach(k => val(k, ''))
  val('price', 50); val('orderRank', 99)
  val('bgFrom', '#333333'); val('bgTo', '#111111'); val('accent', '#888888')
  document.getElementById('f_active').checked = true
  setSwatches()
  clearImagePreview()
}

function fillForm(p) {
  val('name', p.name); val('slug', p.slug); val('tagline', p.tagline || '')
  val('price', p.price || 50); val('orderRank', p.orderRank || 99)
  val('bgFrom', p.bgFrom || '#333'); val('bgTo', p.bgTo || '#111'); val('accent', p.accent || '#888')
  val('tastingNotes', p.tastingNotes || ''); val('pairings', p.pairings || '')
  val('image', p.image || '')
  document.getElementById('f_active').checked = p.active !== false
  setSwatches()
  if (p.image) showImagePreview(getImgSrc(p.image))
  else         clearImagePreview()
}

function formData() {
  return {
    name:        document.getElementById('f_name').value.trim(),
    slug:        document.getElementById('f_slug').value.trim(),
    tagline:     document.getElementById('f_tagline').value.trim(),
    price:       Number(document.getElementById('f_price').value),
    orderRank:   Number(document.getElementById('f_orderRank').value),
    bgFrom:      document.getElementById('f_bgFrom').value.trim(),
    bgTo:        document.getElementById('f_bgTo').value.trim(),
    accent:      document.getElementById('f_accent').value.trim(),
    image:       document.getElementById('f_image').value.trim(),
    tastingNotes:document.getElementById('f_tastingNotes').value.trim(),
    pairings:    document.getElementById('f_pairings').value.trim(),
    active:      document.getElementById('f_active').checked,
  }
}

function val(id, v) {
  const el = document.getElementById('f_' + id)
  if (el) el.value = v
}

// Auto-generate slug from name (only when creating)
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('f_name')?.addEventListener('input', () => {
    if (editingSlug) return
    const slugified = document.getElementById('f_name').value
      .toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    document.getElementById('f_slug').value = slugified
  })
})

// ── Color pickers ────────────────────────────────────────────────────────────
function setSwatches() {
  ['bgFrom','bgTo','accent'].forEach(k => {
    const hex = document.getElementById('f_' + k).value
    const sw  = document.getElementById('swatch_' + k)
    if (sw) sw.style.background = hex
    const cp  = document.getElementById('cp_' + k)
    if (cp && /^#[0-9a-fA-F]{6}$/.test(hex)) cp.value = hex
  })
}

function syncColor(key) {
  const hex = document.getElementById('cp_' + key).value
  document.getElementById('f_' + key).value = hex
  document.getElementById('swatch_' + key).style.background = hex
}

function syncSwatch(key) {
  const hex = document.getElementById('f_' + key).value
  document.getElementById('swatch_' + key).style.background = hex
  if (/^#[0-9a-fA-F]{6}$/.test(hex)) document.getElementById('cp_' + key).value = hex
}

// ── Image upload / preview ────────────────────────────────────────────────────
async function handleImageFile(e) {
  const file = e.target.files[0]
  if (!file) return
  const fd = new FormData()
  fd.append('image', file)
  try {
    const res  = await authFetch('/api/upload', { method: 'POST', body: fd })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    document.getElementById('f_image').value = data.url
    showImagePreview(data.url)
    toast('Image uploaded ✓', 'success')
  } catch (err) {
    toast('Upload failed: ' + err.message, 'error')
  }
}

function previewFromUrl() {
  const src = document.getElementById('f_image').value.trim()
  if (src) showImagePreview(getImgSrc(src))
  else     clearImagePreview()
}

function showImagePreview(src) {
  const img    = document.getElementById('f_imagePreview')
  const prompt = document.getElementById('uploadPrompt')
  img.src      = src
  img.style.display    = 'block'
  prompt.style.display = 'none'
}

function clearImagePreview() {
  const img    = document.getElementById('f_imagePreview')
  const prompt = document.getElementById('uploadPrompt')
  img.style.display    = 'none'
  prompt.style.display = 'block'
}

// ── Save product ─────────────────────────────────────────────────────────────
async function saveProduct() {
  const data = formData()
  if (!data.name) { toast('Flavor name is required', 'error'); return }
  if (!data.slug) { toast('Slug is required', 'error'); return }

  const saveBtn = document.getElementById('saveBtn')
  saveBtn.disabled    = true
  saveBtn.textContent = 'Saving…'

  try {
    const isNew = !editingSlug
    const url    = isNew ? '/api/products' : `/api/products/${editingSlug}`
    const method = isNew ? 'POST' : 'PUT'
    const res    = await authFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const result = await res.json()
    if (!res.ok) throw new Error(result.error || 'Save failed')

    closeModal()
    await loadProducts()
    toast(`${data.name} ${isNew ? 'created' : 'updated'} ✓`, 'success')
  } catch (err) {
    toast('Error: ' + err.message, 'error')
  } finally {
    saveBtn.disabled    = false
    saveBtn.textContent = editingSlug ? 'Save Changes' : 'Create Flavor'
  }
}

// ── Delete product ───────────────────────────────────────────────────────────
function confirmDelete(slug, name) {
  pendingDeleteSlug = slug
  document.getElementById('confirmMsg').textContent =
    `"${name}" will be permanently deleted. This cannot be undone.`
  document.getElementById('confirmBackdrop').classList.add('open')
  document.getElementById('confirmYesBtn').onclick = doDelete
}

function closeConfirm() {
  pendingDeleteSlug = null
  document.getElementById('confirmBackdrop').classList.remove('open')
}

async function doDelete() {
  if (!pendingDeleteSlug) return
  closeConfirm()
  try {
    const res = await authFetch(`/api/products/${pendingDeleteSlug}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Delete failed')
    await loadProducts()
    toast('Flavor deleted', 'success')
  } catch (err) {
    toast('Error: ' + err.message, 'error')
  }
}

// ── Settings ─────────────────────────────────────────────────────────────────
function populateSettings() {
  const keys = ['contactEmail','b2bEmail','contactPhone','whatsappNumber',
                'contactAddress','fssaiNumber','heroHeadline','heroSubtext','whyBananaIntro']
  keys.forEach(k => {
    const el = document.getElementById('s_' + k)
    if (el) el.value = settings[k] || ''
  })
}

async function saveSettings() {
  const keys = ['contactEmail','b2bEmail','contactPhone','whatsappNumber',
                'contactAddress','fssaiNumber','heroHeadline','heroSubtext','whyBananaIntro']
  const body = {}
  keys.forEach(k => {
    const el = document.getElementById('s_' + k)
    if (el) body[k] = el.value.trim()
  })
  try {
    const res = await authFetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!res.ok) throw new Error('Save failed')
    settings = await res.json()
    toast('Settings saved ✓', 'success')
  } catch (err) {
    toast('Error: ' + err.message, 'error')
  }
}

// ── Utilities ────────────────────────────────────────────────────────────────
function authFetch(url, opts = {}) {
  return fetch(url, {
    ...opts,
    headers: { ...opts.headers, Authorization: `Bearer ${token}` },
  })
}

let toastTimer
function toast(msg, type = 'success') {
  const el    = document.getElementById('toast')
  el.textContent   = msg
  el.className     = type
  el.style.display = 'block'
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { el.style.display = 'none' }, 3200)
}

// Close modal / confirm on backdrop click
document.getElementById('modalBackdrop')?.addEventListener('click', function(e) {
  if (e.target === this) closeModal()
})
document.getElementById('confirmBackdrop')?.addEventListener('click', function(e) {
  if (e.target === this) closeConfirm()
})
