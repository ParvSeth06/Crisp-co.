/* ============================================================
   CRISP&CO. × SNIKKS — script.js
   ============================================================ */

/* ---- 1. NAV SCROLL BEHAVIOR ---- */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (!nav) return;
  if (window.scrollY > 60) {
    nav.style.background = '#FBF3E4';
    nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
    nav.style.padding = '12px 0';
    nav.classList.add('nav-scrolled');
  } else {
    nav.style.background = 'transparent';
    nav.style.boxShadow = 'none';
    nav.style.padding = '24px 0';
    nav.classList.remove('nav-scrolled');
  }
});

/* ---- 2. MOBILE MENU ---- */
function initMobileMenu() {
  const btn = document.querySelector('.mobile-menu-btn');
  const menu = document.querySelector('.mobile-menu');
  const closeBtn = document.querySelector('.mobile-menu-close');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeFn = () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeFn);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeFn));
}

/* ---- 3. HERO ENTRANCE ANIMATIONS ---- */
function initHeroAnimations() {
  const delays = {
    '.eyebrow':      0,
    '.hero-line-1': 100,
    '.hero-line-2': 200,
    '.hero-line-3': 300,
    '.hero-body':   450,
    '.hero-ctas':   600,
    '.trust-badges':750,
    '.hero-right':  500,
  };
  Object.entries(delays).forEach(([selector, delay]) => {
    const el = document.querySelector(selector);
    if (el) {
      setTimeout(() => el.classList.add('revealed'), delay + 100);
    }
  });
}

/* ---- 4. SNIKKS PRODUCT DATA & CARD GENERATION ---- */
const products = [
  {
    slug: 'salt-pepper',
    name: 'Salt & Pepper',
    tagline: 'Classic done better.',
    bgFrom: '#4A5C38',
    bgTo:   '#2E3A22',
    accent: '#8A9E6C',
    image: 'https://via.placeholder.com/200x280/8A9E6C/FFFFFF?text=S%26P',
    heat: 1,
    claims: ['No Palm Oil', 'GF', '0g Trans Fat'],
    tastingNotes: 'Clean, savoury, with a gentle heat finish. The benchmark crunch.',
    pairings: 'Perfect with chaas, masala chai, or as a standalone snack.',
  },
  {
    slug: 'peri-peri',
    name: 'Peri Peri',
    tagline: 'African heat. Indian soul.',
    bgFrom: '#6A1808',
    bgTo:   '#3A0A04',
    accent: '#CC3010',
    image: 'https://via.placeholder.com/200x280/CC3010/FFFFFF?text=Peri+Peri',
    heat: 5,
    claims: ['No Palm Oil', 'GF', '0g Trans Fat'],
    tastingNotes: 'Bold, fiery, with smoky undertones. Built for heat seekers.',
    pairings: 'Pairs with cold beer, raita dip, or a daring snack bowl.',
  },
  {
    slug: 'tomato-rasila',
    name: 'Tomato Rasila',
    tagline: 'Tangy enough to finish the bag.',
    bgFrom: '#6A0808',
    bgTo:   '#3A0404',
    accent: '#C81010',
    image: 'https://via.placeholder.com/200x280/C81010/FFFFFF?text=Tomato+Rasila',
    heat: 3,
    claims: ['No Palm Oil', 'GF', '0g Trans Fat'],
    tastingNotes: 'Sun-ripened tomato tang with a masala backbone. Bright and addictive.',
    pairings: 'Great with lemonade, served at parties, or after-school snacking.',
  },
  {
    slug: 'cream-onion',
    name: 'Cream N Onion',
    tagline: 'The crowd-pleaser. Every time.',
    bgFrom: '#4A1A6A',
    bgTo:   '#2A0A40',
    accent: '#7030A0',
    image: 'https://via.placeholder.com/200x280/7030A0/FFFFFF?text=Cream+N+Onion',
    heat: 1,
    claims: ['No Palm Oil', 'GF', '0g Trans Fat'],
    tastingNotes: 'Mellow, creamy, with sweet onion notes and a satisfying crunch.',
    pairings: 'Pairs with milkshake, chilled juice, or as a lunchbox favourite.',
  },
  {
    slug: 'mint-masala',
    name: 'Mint Masala',
    tagline: 'Cool entry. Complex finish.',
    bgFrom: '#0A4A10',
    bgTo:   '#052808',
    accent: '#2A8A28',
    image: 'https://via.placeholder.com/200x280/2A8A28/FFFFFF?text=Mint+Masala',
    heat: 2,
    claims: ['No Palm Oil', 'GF', '0g Trans Fat'],
    tastingNotes: 'Fresh mint upfront, warming masala in the finish. Surprisingly balanced.',
    pairings: 'Enjoy with sparkling water, as a palate cleanser, or on trail.',
  },
  {
    slug: 'cocktail-masala',
    name: 'Cocktail Masala',
    tagline: 'Every note. One chip.',
    bgFrom: '#0A2A5A',
    bgTo:   '#051530',
    accent: '#1060A0',
    image: 'https://via.placeholder.com/200x280/1060A0/FFFFFF?text=Cocktail+Masala',
    heat: 3,
    claims: ['No Palm Oil', 'GF', '0g Trans Fat'],
    tastingNotes: 'A layered blend of cumin, coriander, tangy amchur, and warming spices.',
    pairings: 'Made for hosting — serves well with mocktails, sundowners, or evening snacks.',
  },
];

function getHeatHTML(heat) {
  let html = '';
  for (let i = 0; i < heat; i++) html += '🔥';
  for (let i = heat; i < 5; i++) html += '<span class="heat-empty">○</span>';
  return html;
}

function createProductCard(product) {
  return `
    <div class="product-card" data-slug="${product.slug}"
         style="background: linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo});">
      <div class="card-top-bar" style="background: ${product.accent};"></div>
      <div class="card-inner">
        <div class="heat-indicator">${getHeatHTML(product.heat)}</div>
        <div class="card-image-wrap">
          <img src="${product.image}" alt="Snikks ${product.name} banana chips" class="packet-img" />
        </div>
      </div>
      <div class="card-meta">
        <h3 class="card-name">${product.name}</h3>
        <p class="card-tagline">${product.tagline}</p>
        <div class="card-footer">
          <div class="claims">${product.claims.map(c => `<span class="claim-tag">${c}</span>`).join('')}</div>
          <button class="card-cta" style="background: ${product.accent};" aria-label="View ${product.name}">+</button>
        </div>
      </div>
      <div class="card-hover-overlay" style="background: ${product.accent}dd;">
        <a href="products.html#${product.slug}" class="view-flavor-btn">View Flavor →</a>
      </div>
    </div>
  `;
}

function initProductGrid() {
  const grid = document.querySelector('.products-grid');
  if (!grid) return;
  grid.innerHTML = products.map(createProductCard).join('');
}

/* Products page detail cards */
function createProductDetailCard(product) {
  return `
    <div class="product-detail-card" id="${product.slug}"
         style="background: linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo});">
      <div class="product-detail-visual">
        <img src="${product.image}" alt="Snikks ${product.name} banana chips" />
      </div>
      <div class="product-detail-info">
        <div class="heat-indicator" style="margin-bottom:12px;">${getHeatHTML(product.heat)}</div>
        <h2>${product.name}</h2>
        <p class="tagline">${product.tagline}</p>
        <div class="detail-claims">${product.claims.map(c => `<span class="claim-tag">${c}</span>`).join('')}</div>
        <div class="tasting-notes"><h4>Tasting Notes</h4><p>${product.tastingNotes}</p></div>
        <div class="pairings"><h4>Pairs With</h4><p>${product.pairings}</p></div>
        <a href="partner.html" class="btn btn-ghost-white" style="display:inline-flex; margin-top:8px;">Request B2B Sample →</a>
      </div>
    </div>
  `;
}

function initProductDetailGrid() {
  const grid = document.querySelector('.products-detail-grid');
  if (!grid) return;
  grid.innerHTML = products.map(createProductDetailCard).join('');
}

/* ---- 5. TIMELINE ANIMATION ---- */
function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const dot = entry.target.querySelector('.timeline-dot');
        const content = entry.target.querySelector('.timeline-content');
        if (dot) { dot.style.background = '#F4C430'; dot.style.transform = 'scale(1.3)'; }
        if (content) { content.style.opacity = '1'; content.style.transform = 'translateX(0)'; }
      }
    });
  }, { threshold: 0.4 });
  items.forEach(item => observer.observe(item));
}

/* ---- 6. STAT COUNTER ANIMATION ---- */
function animateCounter(el, target, suffix, prefix) {
  prefix = prefix || '';
  let start = 0;
  const duration = 1500;
  const startTime = performance.now();
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = prefix + Math.round(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initStatCounters() {
  const statsSection = document.querySelector('.stats-grid');
  if (!statsSection) return;
  let triggered = false;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      const cards = statsSection.querySelectorAll('.stat-card');
      cards.forEach(card => {
        const numEl = card.querySelector('.stat-number');
        if (!numEl) return;
        const target = parseInt(numEl.dataset.target, 10);
        const suffix = numEl.dataset.suffix || '';
        const prefix = numEl.dataset.prefix || '';
        animateCounter(numEl, target, suffix, prefix);
      });
    }
  }, { threshold: 0.3 });
  observer.observe(statsSection);
}

/* ---- 7. CERTIFICATIONS STRIP ANIMATION ---- */
function initCertsAnimation() {
  const badges = document.querySelectorAll('.cert-badge');
  if (!badges.length) return;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      badges.forEach((badge, i) => {
        setTimeout(() => badge.classList.add('revealed'), i * 100);
      });
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  const strip = document.querySelector('.certs-section');
  if (strip) observer.observe(strip);
}

/* ---- 8. GLOBAL SCROLL REVEAL ---- */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;
  elements.forEach(el => {
    const dir = el.dataset.reveal;
    const delay = el.dataset.delay || '0';
    el.style.opacity = '0';
    el.style.transition = `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`;
    if (dir === 'up')    el.style.transform = 'translateY(40px)';
    if (dir === 'left')  el.style.transform = 'translateX(-40px)';
    if (dir === 'right') el.style.transform = 'translateX(40px)';
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) translateX(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(el => observer.observe(el));
}

/* ---- 9. SMOOTH SCROLL ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ---- 10. ACTIVE NAV HIGHLIGHT ---- */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => observer.observe(s));
}

/* ---- 11. CONTACT FORM TABS ---- */
function initFormTabs() {
  const tabs = document.querySelectorAll('.tab');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      document.querySelectorAll('.form-panel').forEach(p => p.classList.remove('active'));
      const panel = document.querySelector(`.form-panel[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });
}

/* ---- 12. FORM VALIDATION & SUBMISSION ---- */
function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    const errorEl = field.parentElement.querySelector('.field-error');
    if (!field.value.trim()) {
      field.style.borderColor = '#CC3010';
      if (errorEl) errorEl.style.display = 'block';
      valid = false;
    } else {
      field.style.borderColor = '#2A8A28';
      if (errorEl) errorEl.style.display = 'none';
    }
  });
  const emailField = form.querySelector('[type="email"]');
  if (emailField && emailField.value.trim()) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
      emailField.style.borderColor = '#CC3010';
      valid = false;
    }
  }
  return valid;
}

function initForms() {
  document.querySelectorAll('.contact-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (validateForm(form)) {
        const activeTab = document.querySelector('.tab.active');
        const tabName = activeTab ? activeTab.dataset.tab : 'consumer';
        const hours = tabName === 'b2b' ? '48 hours' : '24 hours';
        form.closest('.form-panel').innerHTML = `
          <div class="success-message">
            <div style="font-size:48px">🍌</div>
            <h3>Message received!</h3>
            <p>We'll crunch through your inquiry and get back to you within ${hours}.</p>
          </div>
        `;
      }
    });
  });
}

/* ---- 13. FLAVOUR FINDER QUIZ ---- */
const quizData = {
  steps: [
    { q: 'How much heat do you like?', options: ['None — Keep it easy', 'Some — just a kick', 'Turn it up'], key: 'heat' },
    { q: 'Your snacking mood?', options: ['Classic & familiar', 'Tangy & fun', 'Bold & complex'], key: 'mood' },
    { q: 'Pick your vibe:', options: ['Everyday snack', 'Party bowl', 'Late-night craving'], key: 'vibe' },
  ],
  results: {
    '000': { name: 'Salt & Pepper', slug: 'salt-pepper', reason: 'Pure, clean, and satisfying — the classic you keep reaching for.' },
    '001': { name: 'Cream N Onion', slug: 'cream-onion', reason: 'Mellow and crowd-friendly. The one everyone loves.' },
    '010': { name: 'Tomato Rasila', slug: 'tomato-rasila', reason: 'Bright tangy kick with a fun energy — perfect for lively moods.' },
    '011': { name: 'Cocktail Masala', slug: 'cocktail-masala', reason: 'Complex, layered, and made for party bowls.' },
    '100': { name: 'Mint Masala', slug: 'mint-masala', reason: 'Cool mint upfront, warming masala to finish.' },
    '101': { name: 'Peri Peri', slug: 'peri-peri', reason: 'All heat, all flavour. Built for late-night cravings.' },
    '110': { name: 'Cocktail Masala', slug: 'cocktail-masala', reason: 'Every note. One chip. The complex choice for bold palates.' },
    '111': { name: 'Peri Peri', slug: 'peri-peri', reason: 'Maximum heat, maximum flavour. You asked for it.' },
  }
};

function initFlavourFinder() {
  const finder = document.querySelector('.flavour-finder');
  if (!finder) return;
  const stepsContainer = finder.querySelector('.quiz-steps-container');
  const resultContainer = finder.querySelector('.quiz-result');
  if (!stepsContainer) return;

  let answers = [];
  let currentStep = 0;

  function renderStep() {
    stepsContainer.innerHTML = '';
    const stepData = quizData.steps[currentStep];
    const div = document.createElement('div');
    div.className = 'quiz-step active';
    div.innerHTML = `
      <p class="quiz-question">${stepData.q}</p>
      <div class="quiz-options">
        ${stepData.options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}">${opt}</button>
        `).join('')}
      </div>
    `;
    stepsContainer.appendChild(div);
    div.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        answers[currentStep] = parseInt(btn.dataset.index);
        if (answers[0] !== undefined) answers[0] = Math.min(answers[0], 1);
        currentStep++;
        if (currentStep < quizData.steps.length) {
          renderStep();
        } else {
          showResult();
        }
      });
    });
  }

  function showResult() {
    const key = answers.map(a => Math.min(a, 1)).join('').slice(0, 3).padEnd(3, '0');
    const result = quizData.results[key] || quizData.results['000'];
    const product = products.find(p => p.slug === result.slug) || products[0];
    stepsContainer.innerHTML = '';
    if (resultContainer) {
      resultContainer.classList.add('show');
      resultContainer.innerHTML = `
        <h3>Your Flavor: ${result.name}</h3>
        <p>${result.reason}</p>
        <a href="products.html#${result.slug}" class="btn btn-primary">Explore ${result.name} →</a>
        <button onclick="resetQuiz()" style="margin-left:12px; background:transparent; border:1.5px solid rgba(255,255,255,0.3); color:white; padding:12px 24px; border-radius:100px; font-family:var(--font-ui); font-size:13px; cursor:pointer;">Try Again</button>
      `;
    }
  }

  window.resetQuiz = function() {
    answers = [];
    currentStep = 0;
    if (resultContainer) { resultContainer.classList.remove('show'); resultContainer.innerHTML = ''; }
    renderStep();
  };

  renderStep();
}

/* ---- 14. INIT ALL ON DOM READY ---- */
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeroAnimations();
  initProductGrid();
  initProductDetailGrid();
  initTimeline();
  initStatCounters();
  initCertsAnimation();
  initScrollReveal();
  initSmoothScroll();
  initActiveNav();
  initFormTabs();
  initForms();
  initFlavourFinder();
});
