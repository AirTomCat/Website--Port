(function () {
  'use strict';

  // Set this to your deployed backend URL (e.g. 'https://api.kevinjeromedavy.dev')
  // Leave empty ('') when hosting statically on GitHub Pages without a backend.
  const API_BASE = '';

  const BADGE_ICONS = {
    pythonista: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    'web-crafter': `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18"/></svg>`,
    'ml-explorer': `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8 7.5L11 15.5M16 7.5L13 15.5M8.5 6h7"/></svg>`,
    'tokyo-owl': `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
    'github-shipper': `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19V5m0 0l-5 5m5-5l5 5M5 19h14"/></svg>`,
    'ui-animator': `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`
  };

  function renderCardVisual(visualType) {
    if (visualType === 'certifications') {
      return `
        <div class="flex items-center justify-between text-xs font-mono-code text-emerald-300/90">
          <span>CERTS.JSON</span><span>LIVE</span>
        </div>
        <div class="my-auto space-y-3 py-4">
          <div class="rounded-2xl p-3.5 border border-emerald-400/30 bg-emerald-500/10 transform -rotate-1 transition-transform hover:rotate-0">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[11px] font-mono-code text-emerald-300">CERT #01</span>
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            </div>
            <div class="font-display font-bold text-base text-white">Responsive Web Design</div>
            <div class="text-xs text-slate-300 mt-0.5">freeCodeCamp · PDF Verified</div>
          </div>
          <div class="rounded-2xl p-3.5 border border-white/10 bg-white/5 transform rotate-1 transition-transform hover:rotate-0">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[11px] font-mono-code text-sky-300">CERT #02</span>
              <span class="w-2 h-2 rounded-full bg-sky-400"></span>
            </div>
            <div class="font-display font-bold text-base text-white">Python &amp; ML Foundations</div>
            <div class="text-xs text-slate-300 mt-0.5">Structured Metadata Catalog</div>
          </div>
          <div class="rounded-xl px-3 py-2 bg-black/40 border border-white/10 font-mono-code text-[11px] text-emerald-300 flex items-center justify-between">
            <span>certs/certificates.json</span><span>200 OK</span>
          </div>
        </div>
        <div class="text-xs text-slate-400 font-medium">Built locally in VS Code · Shipped on GitHub</div>
      `;
    }
    if (visualType === 'digit-recognizer') {
      const grid = [
        0,1,1,1,1,1,0,
        0,0,0,0,0,1,0,
        0,0,0,0,1,0,0,
        0,0,0,1,0,0,0,
        0,0,1,0,0,0,0,
        0,0,1,0,0,0,0,
        0,0,1,0,0,0,0
      ];
      const cells = grid.map((v, idx) =>
        `<div class="aspect-square rounded-[4px] ${v ? 'bg-emerald-400 px-on' : 'bg-white/10'}" style="animation-delay:${(idx % 7) * 0.14}s"></div>`
      ).join('');
      return `
        <div class="flex items-center justify-between text-xs font-mono-code text-emerald-300/90">
          <span>MNIST INFERENCE</span><span>PYTHON</span>
        </div>
        <div class="my-auto py-3 flex flex-col items-center gap-4">
          <div class="grid grid-cols-7 gap-1.5 w-40 p-3 rounded-2xl bg-black/50 border border-emerald-400/25">${cells}</div>
          <div class="w-full rounded-2xl p-3 bg-white/5 border border-white/10 flex items-center justify-between">
            <div>
              <div class="text-[11px] font-mono-code text-slate-400">PREDICTED CLASS</div>
              <div class="font-display font-bold text-xl text-white">Digit "7"</div>
            </div>
            <div class="text-right">
              <div class="text-[11px] font-mono-code text-emerald-300">SOFTMAX</div>
              <div class="font-mono-code font-bold text-lg text-emerald-400">98.4%</div>
            </div>
          </div>
        </div>
        <div class="text-xs text-slate-400 font-medium">Pixel tensor → Hidden layers → Classification</div>
      `;
    }
    if (visualType === 'web-labs') {
      return `
        <div class="flex items-center justify-between text-xs font-mono-code text-purple-300/90">
          <span>CSS LABS</span><span>TOKYO NIGHT</span>
        </div>
        <div class="my-auto py-4 flex items-center justify-center relative h-56">
          <div class="w-28 h-40 rounded-2xl border border-indigo-400/40 bg-[#24283b] p-3 flex flex-col justify-between shadow-xl transform -rotate-12 -mr-6 transition-transform hover:-rotate-6">
            <span class="font-display font-bold text-indigo-300 text-lg">A♠</span>
            <span class="text-center text-3xl text-indigo-300">♠</span>
            <span class="font-display font-bold text-indigo-300 text-lg self-end rotate-180">A♠</span>
          </div>
          <div class="w-28 h-40 rounded-2xl border border-emerald-400/50 bg-[#1a1b26] p-3 flex flex-col justify-between shadow-2xl z-10 transform -translate-y-2 transition-transform hover:-translate-y-4">
            <span class="font-display font-bold text-emerald-400 text-lg">K♥</span>
            <span class="text-center text-3xl text-emerald-400">♥</span>
            <span class="font-display font-bold text-emerald-400 text-lg self-end rotate-180">K♥</span>
          </div>
          <div class="w-28 h-40 rounded-2xl border border-purple-400/40 bg-[#24283b] p-3 flex flex-col justify-between shadow-xl transform rotate-12 -ml-6 transition-transform hover:rotate-6">
            <span class="font-display font-bold text-purple-300 text-lg">Q♦</span>
            <span class="text-center text-3xl text-purple-300">♦</span>
            <span class="font-display font-bold text-purple-300 text-lg self-end rotate-180">Q♦</span>
          </div>
        </div>
        <div class="text-xs text-slate-400 font-medium">Page of Playing Cards · Survey Form · Pure CSS</div>
      `;
    }
    return `
      <div class="flex items-center justify-between text-xs font-mono-code text-emerald-300/90">
        <span>NODE PIPELINE</span><span>LOCAL</span>
      </div>
      <div class="my-auto py-4 space-y-3">
        <div class="flex items-center gap-2">
          <div class="flex-1 rounded-xl p-2.5 bg-white/5 border border-white/15 text-xs">
            <div class="font-mono-code text-[10px] text-emerald-300">INPUT</div>
            <div class="font-semibold text-white">CLIP Prompt</div>
          </div>
          <span class="text-emerald-400 font-bold">→</span>
          <div class="flex-1 rounded-xl p-2.5 bg-emerald-500/15 border border-emerald-400/40 text-xs">
            <div class="font-mono-code text-[10px] text-emerald-300">SAMPLER</div>
            <div class="font-semibold text-white">KSampler</div>
          </div>
        </div>
        <div class="flex justify-center text-emerald-400 text-sm">↓</div>
        <div class="rounded-2xl p-3.5 bg-black/50 border border-white/10 flex items-center justify-between">
          <div>
            <div class="font-mono-code text-[10px] text-slate-400">OUTPUT NODE</div>
            <div class="font-display font-bold text-sm text-white">VAE Decode → Preview</div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-mono-code bg-emerald-500/20 text-emerald-300">LOCAL GPU</span>
        </div>
      </div>
      <div class="text-xs text-slate-400 font-medium">Custom Python environments · Modular graphs</div>
    `;
  }

  // Fallback dataset used when hosted purely on GitHub Pages without a live backend
  const FALLBACK_DATA = {
  "owner": {
    "name": "Kevin Jerome Davy",
    "handle": "AirTomCat",
    "domain": "kevinjeromedavy.dev",
    "githubUrl": "https://github.com/AirTomCat",
    "certificationsUrl": "https://airtomcat.github.io/certifications",
    "location": "Pune, India"
  },
  "cards": [
    {
      "num": "01",
      "visualType": "certifications",
      "kicker": "Featured Live Site",
      "title": "Certifications Hub",
      "desc": "A sleek GitHub Pages portfolio built in VS Code to organize PDF certificates, structured JSON metadata, and verified course links \u2014 designed with Tokyo Night clarity.",
      "tags": [
        "GitHub Pages",
        "HTML / CSS",
        "JSON",
        "Tokyo Night"
      ],
      "link": "https://airtomcat.github.io/certifications",
      "linkLabel": "Visit airtomcat.github.io/certifications"
    },
    {
      "num": "02",
      "visualType": "digit-recognizer",
      "kicker": "Machine Learning",
      "title": "Handwritten Digit Recognizer",
      "desc": "Exploring Machine Learning from the ground up with Python \u2014 classifying handwritten digits from pixel grids and inspecting model predictions in real time.",
      "tags": [
        "Python",
        "Machine Learning",
        "Neural Nets",
        "Computer Vision"
      ],
      "link": "https://github.com/AirTomCat",
      "linkLabel": "Explore ML Repos on GitHub"
    },
    {
      "num": "03",
      "visualType": "web-labs",
      "kicker": "Frontend Craft",
      "title": "freeCodeCamp Web Labs",
      "desc": "Hands-on responsive HTML and CSS builds \u2014 including custom Survey Forms and a Page of Playing Cards \u2014 styled with crisp typography and dark-mode contrast.",
      "tags": [
        "HTML5",
        "CSS3",
        "Flexbox & Grid",
        "Responsive UI"
      ],
      "link": "https://github.com/AirTomCat",
      "linkLabel": "Browse Web Labs on GitHub"
    },
    {
      "num": "04",
      "visualType": "comfyui",
      "kicker": "Local AI & Tooling",
      "title": "ComfyUI & Python Workflows",
      "desc": "Building and tuning local Python environments and node-based generative AI pipelines \u2014 keeping creative experimentation fast, modular, and completely local.",
      "tags": [
        "Python",
        "ComfyUI",
        "Local AI",
        "Automation"
      ],
      "link": "https://github.com/AirTomCat",
      "linkLabel": "Follow @AirTomCat on GitHub"
    }
  ],
  "badges": [
    {
      "id": "pythonista",
      "name": "Pythonista",
      "subtitle": "Scripting & ML Core",
      "desc": "Writes clean Python for machine learning models, automation scripts, and local AI environments.",
      "pills": [
        "Python 3",
        "NumPy",
        "ML Models",
        "Automation"
      ],
      "color": "#22c55e"
    },
    {
      "id": "web-crafter",
      "name": "Web Crafter",
      "subtitle": "Modern Frontend",
      "desc": "Builds responsive, fast-loading static sites with semantic HTML5, modern CSS Grid/Flexbox, and vanilla JS.",
      "pills": [
        "HTML5",
        "CSS3",
        "JavaScript",
        "Tailwind CSS"
      ],
      "color": "#38bdf8"
    },
    {
      "id": "ml-explorer",
      "name": "ML Explorer",
      "subtitle": "Neural Networks",
      "desc": "Hands-on exploration of supervised learning and image classification, including the Handwritten Digit Recognizer.",
      "pills": [
        "Digit Recognition",
        "Model Training",
        "Data Prep"
      ],
      "color": "#a855f7"
    },
    {
      "id": "tokyo-owl",
      "name": "Tokyo Night Owl",
      "subtitle": "Signature Aesthetic",
      "desc": "Loves crisp dark-mode palettes (#1a1b26, #7aa2f7, #bb9af7, #9ece6a) across GitHub READMEs and web projects. Try the theme toggle in the top bar!",
      "pills": [
        "Tokyo Night",
        "Dark UI",
        "Color Systems"
      ],
      "color": "#7aa2f7"
    },
    {
      "id": "github-shipper",
      "name": "GitHub Shipper",
      "subtitle": "Open Source Flow",
      "desc": "Ships live portfolios and coursework directly through GitHub Pages under @AirTomCat and kevinjeromedavy.dev.",
      "pills": [
        "Git",
        "GitHub Pages",
        "Custom Domains",
        "VS Code"
      ],
      "color": "#10b981"
    },
    {
      "id": "ui-animator",
      "name": "UI Animator",
      "subtitle": "Kinetic Motion",
      "desc": "Crafts tactile hover physics, scroll-triggered reveals, interactive card decks, and playful SVG micro-interactions.",
      "pills": [
        "CSS Keyframes",
        "Canvas API",
        "3D Tilt",
        "60fps UX"
      ],
      "color": "#f59e0b"
    }
  ],
  "faqs": [
    {
      "q": "How do I deploy this site to kevinjeromedavy.dev on GitHub?",
      "a": "Push the frontend/ folder contents (index.html, styles.css, app.js, CNAME) to your GitHub repository, enable GitHub Pages in Settings \u2192 Pages, and point your kevinjeromedavy.dev DNS records to GitHub Pages."
    },
    {
      "q": "What technologies does Kevin focus on?",
      "a": "Kevin is a Computer Science undergraduate focused on Python development, modern web technologies (HTML, CSS, JavaScript), Machine Learning, and local AI workflows."
    },
    {
      "q": "Where can I view Kevin\u2019s certifications and projects?",
      "a": "You can browse verified coursework and PDF certificates at airtomcat.github.io/certifications, and explore all source repositories at github.com/AirTomCat."
    },
    {
      "q": "Does this portfolio support the Tokyo Night palette too?",
      "a": "Yes! Click the theme toggle pill in the top navigation bar to switch smoothly between the signature Ente Rewind emerald aesthetic and Tokyo Night."
    },
    {
      "q": "Do I need the backend running for GitHub Pages?",
      "a": "No. GitHub Pages hosts static sites only, so the frontend works standalone with built-in fallback data. Deploy backend/ to Render, Railway, or Fly.io whenever you want live API-backed content and contact form submissions."
    }
  ]
};

  let cardsData = FALLBACK_DATA.cards;
  let badgesData = FALLBACK_DATA.badges;
  let faqsData = FALLBACK_DATA.faqs;

  let activeCard = 0;
  let autoPlay = true;
  let autoTimer = null;
  let progressVal = 0;
  let selectedBadgeId = badgesData[0].id;
  let openFaqIndex = 0;

  // ---------- TOAST & COPY ----------
  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }
  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Copy unavailable');
    }
    document.body.removeChild(ta);
  }

  // ---------- THEME TOGGLE ----------
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeLabel.textContent = theme === 'tokyo' ? 'Tokyo Night' : 'Ente Green';
    try { localStorage.setItem('kjd_theme', theme); } catch (e) {}
  }
  try {
    const saved = localStorage.getItem('kjd_theme');
    if (saved === 'tokyo' || saved === 'ente') applyTheme(saved);
  } catch (e) {}

  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'ente' ? 'tokyo' : 'ente';
    applyTheme(next);
    showToast(next === 'tokyo' ? 'Switched to Tokyo Night theme' : 'Switched to Ente Green theme');
  });

  // ---------- CARD DECK ----------
  const phoneScreen = document.getElementById('phone-screen');
  const cardCopy = document.getElementById('card-copy');
  const cardCounter = document.getElementById('card-counter');
  const cardKicker = document.getElementById('card-kicker');
  const cardTitle = document.getElementById('card-title');
  const cardDesc = document.getElementById('card-desc');
  const cardTags = document.getElementById('card-tags');
  const cardLinkWrap = document.getElementById('card-link-wrap');
  const cardDots = document.getElementById('card-dots');

  function renderCardDots() {
    cardDots.innerHTML = cardsData.map((c, idx) => `
      <button type="button" data-idx="${idx}" aria-label="Show card ${c.num}"
        class="h-2.5 rounded-full transition-all duration-300 ${idx === activeCard ? 'w-8' : 'w-2.5 opacity-40 hover:opacity-80'}"
        style="background: ${idx === activeCard ? 'var(--accent)' : 'var(--text-muted)'};"></button>
    `).join('');
    cardDots.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => goToCard(Number(btn.dataset.idx)));
    });
  }

  function updateStoryBars() {
    document.querySelectorAll('.story-bar-fill').forEach((bar) => {
      const i = Number(bar.dataset.bar);
      if (i < activeCard) bar.style.width = '100%';
      else if (i > activeCard) bar.style.width = '0%';
      else bar.style.width = autoPlay ? `${progressVal}%` : '100%';
    });
  }

  function renderCard(animate = true) {
    const item = cardsData[activeCard];
    if (!item) return;
    if (animate) {
      phoneScreen.classList.add('switching');
      cardCopy.classList.add('switching');
    }
    setTimeout(() => {
      cardCounter.textContent = item.num;
      cardKicker.textContent = item.kicker;
      cardTitle.textContent = item.title;
      cardDesc.textContent = item.desc;
      cardTags.innerHTML = item.tags.map((t) =>
        `<span class="px-3 py-1 rounded-full text-xs font-mono-code border" style="background: var(--bg-card); border-color: var(--border); color: var(--text);">${t}</span>`
      ).join('');
      cardLinkWrap.innerHTML = `
        <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm font-semibold hover:underline" style="color: var(--accent-bright);">
          <span>${item.linkLabel}</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H7M17 7v10"/></svg>
        </a>
      `;
      phoneScreen.innerHTML = renderCardVisual(item.visualType);
      renderCardDots();
      updateStoryBars();
      phoneScreen.classList.remove('switching');
      cardCopy.classList.remove('switching');
    }, animate ? 180 : 0);
  }

  function goToCard(index) {
    activeCard = (index + cardsData.length) % cardsData.length;
    progressVal = 0;
    renderCard(true);
  }

  document.getElementById('prev-card').addEventListener('click', () => goToCard(activeCard - 1));
  document.getElementById('next-card').addEventListener('click', () => goToCard(activeCard + 1));

  const autoplayBtn = document.getElementById('autoplay-btn');
  const autoplayText = document.getElementById('autoplay-text');
  const autoplayDot = document.getElementById('autoplay-dot');

  function startAutoTimer() {
    clearInterval(autoTimer);
    if (!autoPlay) return;
    autoTimer = setInterval(() => {
      progressVal += 2;
      if (progressVal >= 100) {
        progressVal = 0;
        activeCard = (activeCard + 1) % cardsData.length;
        renderCard(true);
      } else {
        updateStoryBars();
      }
    }, 100);
  }

  autoplayBtn.addEventListener('click', () => {
    autoPlay = !autoPlay;
    autoplayText.textContent = autoPlay ? 'Auto-play: On' : 'Auto-play: Paused';
    autoplayDot.style.opacity = autoPlay ? '1' : '0.3';
    if (autoPlay) {
      progressVal = 0;
      startAutoTimer();
    } else {
      clearInterval(autoTimer);
      updateStoryBars();
    }
  });

  let touchStartX = 0;
  const swipeZone = document.getElementById('phone-swipe-zone');
  swipeZone.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  swipeZone.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) goToCard(dx < 0 ? activeCard + 1 : activeCard - 1);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight') goToCard(activeCard + 1);
    if (e.key === 'ArrowLeft') goToCard(activeCard - 1);
    if (e.key === 'Escape') closeModal();
  });

  // ---------- BADGE CLUB ----------
  const badgeGrid = document.getElementById('badge-grid');
  const inspectorIcon = document.getElementById('inspector-icon');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorPills = document.getElementById('inspector-pills');

  function selectBadge(id) {
    selectedBadgeId = id;
    const b = badgesData.find((x) => x.id === id) || badgesData[0];
    if (!b) return;
    document.querySelectorAll('.badge-card').forEach((el) => {
      el.classList.toggle('active-badge', el.dataset.badgeId === b.id);
    });
    inspectorIcon.innerHTML = BADGE_ICONS[b.id] || BADGE_ICONS.pythonista;
    inspectorIcon.style.color = b.color;
    inspectorTitle.textContent = b.name;
    inspectorDesc.textContent = b.desc;
    inspectorPills.innerHTML = b.pills.map((p) =>
      `<span class="px-3 py-1.5 rounded-full text-xs font-mono-code border" style="background: var(--bg-elevated); border-color: var(--border); color: var(--text);">${p}</span>`
    ).join('');
  }

  function renderBadges() {
    badgeGrid.innerHTML = badgesData.map((b) => `
      <button type="button" data-badge-id="${b.id}" class="badge-card text-left p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div class="badge-sheen"></div>
        <div class="w-12 h-12 rounded-2xl flex items-center justify-center" style="background: ${b.color}22; color: ${b.color};">
          ${BADGE_ICONS[b.id] || BADGE_ICONS.pythonista}
        </div>
        <div>
          <div class="font-display font-bold text-lg sm:text-xl">${b.name}</div>
          <div class="text-xs sm:text-sm mt-0.5" style="color: var(--text-muted);">${b.subtitle}</div>
        </div>
      </button>
    `).join('');

    badgeGrid.querySelectorAll('.badge-card').forEach((card) => {
      card.addEventListener('click', () => selectBadge(card.dataset.badgeId));
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -10;
        const ry = ((x / rect.width) - 0.5) * 10;
        card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
    selectBadge(selectedBadgeId);
  }

  let spinning = false;
  document.getElementById('spin-badge-btn').addEventListener('click', () => {
    if (spinning) return;
    spinning = true;
    const els = Array.from(document.querySelectorAll('.badge-card'));
    let step = 0;
    const totalSteps = 12 + Math.floor(Math.random() * 6);
    const interval = setInterval(() => {
      els.forEach((el) => el.classList.remove('spin-highlight'));
      const pick = els[step % els.length];
      pick.classList.add('spin-highlight');
      step++;
      if (step >= totalSteps) {
        clearInterval(interval);
        const chosenId = pick.dataset.badgeId;
        setTimeout(() => {
          pick.classList.remove('spin-highlight');
          selectBadge(chosenId);
          showToast(`Pinned badge: ${badgesData.find(b => b.id === chosenId).name}`);
          spinning = false;
        }, 220);
      }
    }, 85);
  });

  // ---------- FAQ ACCORDION ----------
  const faqList = document.getElementById('faq-list');
  function renderFaqs() {
    faqList.innerHTML = faqsData.map((item, idx) => `
      <div class="faq-item py-5" data-open="${idx === openFaqIndex}">
        <button type="button" data-faq="${idx}" class="w-full flex items-center justify-between gap-4 text-left group">
          <span class="font-display font-semibold text-lg sm:text-xl group-hover:opacity-85 transition-opacity">${item.q}</span>
          <span class="faq-plus w-8 h-8 rounded-full border flex items-center justify-center shrink-0 text-lg leading-none" style="border-color: var(--border); color: var(--accent);">+</span>
        </button>
        <div class="faq-body"><div class="faq-inner"><p class="pt-3 text-sm sm:text-base leading-relaxed" style="color: var(--text-muted);">${item.a}</p></div></div>
      </div>
    `).join('');

    faqList.querySelectorAll('button[data-faq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.faq);
        openFaqIndex = openFaqIndex === idx ? -1 : idx;
        faqList.querySelectorAll('.faq-item').forEach((el, i) => el.setAttribute('data-open', String(i === openFaqIndex)));
      });
    });
  }

  // ---------- PEEKING MASCOT EYE TRACKING ----------
  const pupils = document.querySelectorAll('.duck-pupil');
  window.addEventListener('mousemove', (e) => {
    pupils.forEach((pupil) => {
      const svg = pupil.closest('svg');
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const angle = Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2));
      const dist = 2.4;
      pupil.setAttribute('cx', (parseFloat(pupil.dataset.cx) + Math.cos(angle) * dist).toFixed(2));
      pupil.setAttribute('cy', (parseFloat(pupil.dataset.cy) + Math.sin(angle) * dist).toFixed(2));
    });
  });

  // ---------- SCROLL PROGRESS & REVEALS ----------
  const scrollBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = `${docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0}%`;
  }, { passive: true });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.14 });
  document.querySelectorAll('.scroll-reveal').forEach((el) => revealObserver.observe(el));

  // ---------- CONFETTI & MODAL ----------
  document.getElementById('confetti-btn').addEventListener('click', () => {
    const colors = document.documentElement.getAttribute('data-theme') === 'tokyo'
      ? ['#7aa2f7', '#bb9af7', '#9ece6a', '#e0af68']
      : ['#18c964', '#34f585', '#fbbf24', '#ffffff'];
    if (typeof window.confetti === 'function') window.confetti({ particleCount: 95, spread: 75, origin: { y: 0.72 }, colors });
    showToast('See you in 2027! kevinjeromedavy.dev');
  });

  document.getElementById('copy-domain-btn').addEventListener('click', () => {
    copyText('https://kevinjeromedavy.dev', 'Copied https://kevinjeromedavy.dev');
  });

  const modal = document.getElementById('contact-modal');
  function openModal() { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); }
  function closeModal() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); }

  document.getElementById('hero-contact-btn').addEventListener('click', openModal);
  document.getElementById('footer-contact-btn').addEventListener('click', openModal);
  document.getElementById('close-modal-btn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const message = document.getElementById('sender-msg').value.trim();
    if (!name || !message) return;

    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, message })
        });
        if (!res.ok) throw new Error('Request failed');
        showToast('Message sent to Kevin!');
        e.target.reset();
        closeModal();
        return;
      } catch (err) {
        // Fallback to clipboard copy if backend is offline
      }
    }
    copyText(`Hi Kevin,\n\n${message}\n\n— ${name} (via kevinjeromedavy.dev)`, 'Message copied to clipboard!');
    e.target.reset();
    closeModal();
  });

  // ---------- PARTICLE CANVAS ----------
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(48, Math.floor((canvas.width * canvas.height) / 28000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#18c964';
    particles.forEach((p) => {
      p.x = (p.x + p.vx + canvas.width) % canvas.width;
      p.y = (p.y + p.vy + canvas.height) % canvas.height;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    rafId = requestAnimationFrame(drawParticles);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('load', () => {
    resizeCanvas();
    if (rafId) cancelAnimationFrame(rafId);
    drawParticles();
  });

  // ---------- HYDRATE FROM BACKEND (OPTIONAL) ----------
  async function init() {
    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/portfolio`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.cards) && data.cards.length) cardsData = data.cards;
          if (Array.isArray(data.badges) && data.badges.length) {
            badgesData = data.badges;
            selectedBadgeId = badgesData[0].id;
          }
          if (Array.isArray(data.faqs) && data.faqs.length) faqsData = data.faqs;
        }
      } catch (err) {
        // Silently keep static fallback data
      }
    }
    renderCard(false);
    startAutoTimer();
    renderBadges();
    renderFaqs();
  }

  init();
})();
