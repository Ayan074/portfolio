/* ============================
   CONFIGURATION
   ============================ */
// To activate instant direct-message delivery to your inbox (no email app popup,
// no redirect): get a free access key at https://web3forms.com using your email
// and paste it between the quotes below.
const WEB3FORMS_ACCESS_KEY = 'd751b6aa-7d93-4cf7-815e-291087eeca53';
const PORTFOLIO_OWNER_EMAIL = 'batabyalayan1@gmail.com';
const CHAT_STORAGE_KEY = 'ayan_portfolio_chat_v2';
const IDENTITY_STORAGE_KEY = 'ayan_portfolio_sender_v2';

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTypewriter();
  initScrollReveal();
  initNavigation();
  initScrollProgress();
  initThemeToggle();
  initScrollToTop();
  initTiltCards();
  initCounters();
  initProjectFilters();
  initChatWidget();
});

/* ============================
   PARTICLE SYSTEM
   ============================ */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null };
  const PARTICLE_COUNT = window.innerWidth < 768 ? 32 : 56;
  const CONNECTION_DISTANCE = 135;
  const MOUSE_RADIUS = 140;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 1.8 + 0.8;
      this.baseAlpha = Math.random() * 0.4 + 0.16;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

      if (mouse.x !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
          this.x += dx * force * 0.015;
          this.y += dy * force * 0.015;
        }
      }
    }

    draw(color) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${this.baseAlpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const theme = document.documentElement.getAttribute('data-theme');
    const color = theme === 'light' ? '79, 70, 229' : '129, 140, 248';

    particles.forEach((p) => {
      p.update();
      p.draw(color);
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DISTANCE) {
          const alpha = (1 - dist / CONNECTION_DISTANCE) * 0.13;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${color}, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    animate();
  }
}

/* ============================
   TYPEWRITER EFFECT
   ============================ */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = [
    'LLM Fine-Tuning Pipelines',
    'Agentic AI Systems (A2A & MCP)',
    'Distributed Data Platforms',
    'NLP & Econometric Research',
    'Computer Vision Models'
  ];
  let wordIdx = 0;

  function typeWord() {
    const word = words[wordIdx];
    let charIdx = 0;
    let isDeleting = false;

    function step() {
      el.textContent = word.substring(0, charIdx);
      if (!isDeleting) {
        charIdx++;
        if (charIdx > word.length) {
          isDeleting = true;
          setTimeout(step, 1900);
          return;
        }
      } else {
        charIdx--;
        if (charIdx === 0) {
          wordIdx = (wordIdx + 1) % words.length;
          setTimeout(typeWord, 350);
          return;
        }
      }
      setTimeout(step, isDeleting ? 48 : 95);
    }
    step();
  }

  typeWord();
}

/* ============================
   SCROLL REVEAL
   ============================ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ============================
   NAVIGATION
   ============================ */
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const overlay = document.getElementById('mobile-overlay');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 130) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  if (hamburger && mobileNav && overlay) {
    const toggleMobileNav = (forceClose = false) => {
      const open = forceClose ? false : !mobileNav.classList.contains('open');
      hamburger.classList.toggle('active', open);
      hamburger.setAttribute('aria-expanded', String(open));
      mobileNav.classList.toggle('open', open);
      overlay.classList.toggle('visible', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => toggleMobileNav());
    overlay.addEventListener('click', () => toggleMobileNav(true));
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMobileNav(true));
    });
  }
}

/* ============================
   SCROLL PROGRESS BAR
   ============================ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  });
}

/* ============================
   THEME TOGGLE (DARK / LIGHT)
   ============================ */
function initThemeToggle() {
  const buttons = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-mobile')
  ].filter(Boolean);
  if (!buttons.length) return;

  const saved = localStorage.getItem('theme') || 'dark';
  applyTheme(saved, buttons);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, buttons);
      localStorage.setItem('theme', next);
    });
  });
}

function applyTheme(theme, buttons) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  buttons.forEach((btn) => { btn.innerHTML = icon; });
}

/* ============================
   SCROLL TO TOP
   ============================ */
function initScrollToTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 450);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================
   SUBTLE TILT ON CARDS
   ============================ */
function initTiltCards() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.skill-card, .edu-card, .about-stat, .cred-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / rect.height) * 5;
      const rotateY = ((rect.width / 2 - x) / rect.width) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ============================
   ANIMATED COUNTERS
   ============================ */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.45 });

  counters.forEach((el) => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-count'));
  const suffix = el.getAttribute('data-suffix') || '';
  const explicitDecimals = el.getAttribute('data-decimals');
  const decimals = explicitDecimals !== null ? parseInt(explicitDecimals, 10) : (target % 1 !== 0 ? 2 : 0);
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target * eased).toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ============================
   PROJECT CATEGORY FILTERS
   ============================ */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projects = document.querySelectorAll('.featured-project');
  if (!filterBtns.length || !projects.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projects.forEach((card) => {
        const match = category === 'all' || card.getAttribute('data-category') === category;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('active');
      });
    });
  });
}

/* ============================
   MESSENGER-STYLE DIRECT MESSAGE
   ============================ */
function initChatWidget() {
  const toggle = document.getElementById('connectToggle');
  const chatWindow = document.getElementById('connectWindow');
  const closeBtn = document.getElementById('connectClose');
  const resetBtn = document.getElementById('chatResetBtn');
  const messagesEl = document.getElementById('chatMessages');
  const quickChips = document.querySelectorAll('.quick-chip');
  const form = document.getElementById('connectForm');
  const nameInput = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const messageInput = document.getElementById('formMessage');
  const sendBtn = document.getElementById('chatSendBtn');
  const identityRow = document.getElementById('chatIdentityRow');
  const identitySaved = document.getElementById('chatIdentitySaved');
  const savedLabel = document.getElementById('chatSavedLabel');
  const editIdentityBtn = document.getElementById('chatEditIdentity');
  const statusNote = document.getElementById('chatStatusNote');

  if (!toggle || !chatWindow || !messagesEl || !form) return;

  let history = loadHistory();
  let sender = loadSender();

  function formatTime(ts) {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function loadHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY));
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch (_) {}
    return [{
      role: 'bot',
      text: "Hi! 👋 Drop a message here about roles, research collaborations, or projects — it goes straight to Ayan's inbox.",
      ts: Date.now()
    }];
  }

  function saveHistory() {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(history.slice(-30)));
    } catch (_) {}
  }

  function loadSender() {
    try {
      return JSON.parse(localStorage.getItem(IDENTITY_STORAGE_KEY)) || null;
    } catch (_) {
      return null;
    }
  }

  function syncIdentityUI() {
    if (sender && sender.name && sender.email) {
      nameInput.value = sender.name;
      emailInput.value = sender.email;
      identityRow.hidden = true;
      identitySaved.hidden = false;
      savedLabel.textContent = `Sending as ${sender.name} (${sender.email})`;
    } else {
      identityRow.hidden = false;
      identitySaved.hidden = true;
    }
  }

  function renderMessages() {
    messagesEl.innerHTML = '';
    history.forEach((item) => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${item.role}`;
      bubble.textContent = item.text;

      if (item.includeCopy) {
        const copyWrap = document.createElement('div');
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'chat-copy-btn';
        copyBtn.textContent = 'Copy Email Address';
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_OWNER_EMAIL);
            copyBtn.textContent = 'Copied! ✓';
          } catch (_) {
            copyBtn.textContent = PORTFOLIO_OWNER_EMAIL;
          }
        });
        copyWrap.appendChild(copyBtn);
        bubble.appendChild(copyWrap);
      }

      if (item.ts && item.role !== 'system') {
        const meta = document.createElement('div');
        meta.className = 'chat-meta';
        meta.textContent = item.status === 'sent'
          ? `${formatTime(item.ts)} ✓✓`
          : formatTime(item.ts);
        bubble.appendChild(meta);
      }

      messagesEl.appendChild(bubble);
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function setOpen(open) {
    chatWindow.classList.toggle('open', open);
    chatWindow.setAttribute('aria-hidden', String(!open));
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
      setTimeout(() => {
        if (!identityRow.hidden && !nameInput.value) nameInput.focus();
        else messageInput.focus();
      }, 220);
    }
  }

  toggle.addEventListener('click', () => setOpen(!chatWindow.classList.contains('open')));
  closeBtn.addEventListener('click', () => setOpen(false));
  document.querySelectorAll('.js-open-chat').forEach((btn) => {
    btn.addEventListener('click', () => setOpen(true));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatWindow.classList.contains('open')) setOpen(false);
  });

  resetBtn.addEventListener('click', () => {
    history = [{
      role: 'bot',
      text: "Conversation cleared. Feel free to send a new message!",
      ts: Date.now()
    }];
    saveHistory();
    renderMessages();
    statusNote.textContent = '';
  });

  editIdentityBtn.addEventListener('click', () => {
    identityRow.hidden = false;
    identitySaved.hidden = true;
    nameInput.focus();
  });

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      messageInput.value = chip.getAttribute('data-text') || '';
      messageInput.focus();
    });
  });

  messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = `${Math.min(messageInput.scrollHeight, 92)}px`;
  });

  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusNote.textContent = '';

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !email.includes('@')) {
      identityRow.hidden = false;
      identitySaved.hidden = true;
      statusNote.textContent = 'Please enter your name and a valid email address.';
      return;
    }
    if (!message) {
      statusNote.textContent = 'Please type a message before sending.';
      return;
    }

    sender = { name, email };
    try { localStorage.setItem(IDENTITY_STORAGE_KEY, JSON.stringify(sender)); } catch (_) {}
    syncIdentityUI();

    const userMsg = { role: 'user', text: message, ts: Date.now(), status: 'sending' };
    history.push(userMsg);
    saveHistory();
    renderMessages();
    messageInput.value = '';
    messageInput.style.height = 'auto';

    // Show honest setup state if no Web3Forms access key is configured yet
    if (!WEB3FORMS_ACCESS_KEY) {
      history.push({
        role: 'system',
        text: 'Instant delivery is not activated yet (missing Web3Forms key in script.js). Until then, please copy my email below to reach me directly.',
        includeCopy: true,
        ts: Date.now()
      });
      saveHistory();
      renderMessages();
      return;
    }

    sendBtn.disabled = true;
    const typingEl = document.createElement('div');
    typingEl.className = 'chat-typing';
    typingEl.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(typingEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio Message from ${name}`,
          from_name: name,
          email: email,
          replyto: email,
          message: message
        })
      });
      const result = await response.json();
      typingEl.remove();

      if (response.ok && result.success) {
        userMsg.status = 'sent';
        history.push({
          role: 'bot',
          text: `Thanks ${name}! Your message has been delivered directly to Ayan's inbox. He'll reply to ${email} soon.`,
          ts: Date.now()
        });
      } else {
        throw new Error(result.message || 'Delivery failed.');
      }
    } catch (err) {
      typingEl.remove();
      history.push({
        role: 'error',
        text: 'Could not send right now. Please try again or copy my email below.',
        includeCopy: true,
        ts: Date.now()
      });
    } finally {
      sendBtn.disabled = false;
      saveHistory();
      renderMessages();
    }
  });

  syncIdentityUI();
  renderMessages();
}
