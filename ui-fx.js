/* =========================================================
   EXPENSE TRACKER // INTERACTIVE THEME, CURSOR, ICONS & TILE FX
   Shared between login.html and index.html
   ========================================================= */

(() => {
  const isLocalNonBackend = window.location.protocol === 'file:' ||
    ((window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
      window.location.port !== '3000');

  const API = isLocalNonBackend ? 'http://localhost:3000' : '';
  const PAGE_BASE = window.location.protocol === 'file:' ? '' : '/';

  function svg(paths, cls = 'ico') {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  }

  const ICONS = {
    dashboard: svg('<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>'),
    transactions: svg('<rect x="2" y="5" width="20" height="14" rx="3"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="15" x2="10" y2="15"/>'),
    analytics: svg('<path d="M3 3v18h18"/><path d="M7 15l4-4 4 3 5-6"/><circle cx="20" cy="8" r="1.5" fill="currentColor"/>'),
    profile: svg('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-3.6 5-5 8-5s6.2 1.4 8 5"/>'),
    logout: svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'),
    plus: svg('<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'),
    download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
    eye: svg('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    eyeOff: svg('<path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.9 10.9 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"/><line x1="2" y1="2" x2="22" y2="22"/>'),
    sparkles: svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>'),
    check: svg('<polyline points="20 6 9 17 4 12"/>'),
    // Cursor icons
    curSpotlight: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"/>', 'ico ico-sm'),
    curOrb: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>', 'ico ico-sm'),
    curPrecision: svg('<rect x="5" y="5" width="14" height="14" rx="4"/><circle cx="12" cy="12" r="2"/>', 'ico ico-sm'),
    curTrail: svg('<path d="M4 17l6-6M8 20l9-9M15 4l5 5-7 7"/>', 'ico ico-sm'),
    curSystem: svg('<path d="M5 3l14 9-7 1.5L9 20z"/>', 'ico ico-sm'),
    // Category icons
    catFood: svg('<path d="M3 2v7c0 1.1.9 2 2 2h2v11"/><path d="M7 2v9"/><path d="M17 2v20"/><path d="M17 2c2.5 2 3 5 3 8h-3"/>'),
    catTravel: svg('<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>'),
    catShopping: svg('<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>'),
    catBills: svg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    catEntertainment: svg('<rect x="2" y="5" width="20" height="14" rx="3"/><polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none"/>'),
    catHealth: svg('<path d="M3 12h4l2.5-5 4 10 2.5-5H21"/>'),
    catEducation: svg('<path d="M22 10l-10-5-10 5 10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>'),
    catSalary: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
    catOther: svg('<polygon points="12 2 15 8.5 22 9.3 17 14 18.2 21 12 17.7 5.8 21 7 14 2 9.3 9 8.5 12 2"/>')
  };

  const THEMES = [
    { id: 'slate', name: 'Executive Slate', swatch: 'linear-gradient(135deg,#1e3a8a,#3b82f6)' },
    { id: 'boardroom', name: 'Boardroom Light', swatch: 'linear-gradient(135deg,#f8fafc,#cbd5e1)' },
    { id: 'banking', name: 'Private Banking', swatch: 'linear-gradient(135deg,#0f766e,#14b8a6)' },
    { id: 'navy', name: 'Corporate Navy', swatch: 'linear-gradient(135deg,#312e81,#4f46e5)' },
    { id: 'graphite', name: 'Graphite Gold', swatch: 'linear-gradient(135deg,#27272a,#b45309)' }
  ];

  const CURSORS = [
    { id: 'spotlight', name: 'Spotlight', icon: ICONS.curSpotlight },
    { id: 'orb', name: 'Liquid Orb', icon: ICONS.curOrb },
    { id: 'precision', name: 'Precision', icon: ICONS.curPrecision },
    { id: 'trail', name: 'Comet Trail', icon: ICONS.curTrail },
    { id: 'system', name: 'System', icon: ICONS.curSystem }
  ];

  const STORAGE_THEME = 'et_theme_v2';
  const STORAGE_CURSOR = 'et_cursor';

  function getTheme() {
    return localStorage.getItem(STORAGE_THEME) || 'slate';
  }

  function getCursor() {
    return localStorage.getItem(STORAGE_CURSOR) || 'spotlight';
  }

  function applyTheme(id) {
    const valid = THEMES.some(t => t.id === id) ? id : 'slate';
    document.documentElement.setAttribute('data-theme', valid);
    localStorage.setItem(STORAGE_THEME, valid);
    document.querySelectorAll('[data-theme-opt]').forEach(el => {
      el.classList.toggle('active', el.dataset.themeOpt === valid);
    });
    const activeTheme = THEMES.find(t => t.id === valid);
    document.querySelectorAll('[data-current-theme-label]').forEach(el => {
      el.textContent = activeTheme.name;
    });
    window.dispatchEvent(new CustomEvent('et:themechange', { detail: { theme: valid } }));
  }

  function applyCursor(id) {
    const valid = CURSORS.some(c => c.id === id) ? id : 'spotlight';
    localStorage.setItem(STORAGE_CURSOR, valid);
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const enableCustom = finePointer && valid !== 'system';

    document.body.setAttribute('data-cursor', valid);
    document.body.classList.toggle('has-custom-cursor', enableCustom);

    document.querySelectorAll('[data-cursor-opt]').forEach(el => {
      el.classList.toggle('active', el.dataset.cursorOpt === valid);
    });
    const activeCursor = CURSORS.find(c => c.id === valid);
    document.querySelectorAll('[data-current-cursor-label]').forEach(el => {
      el.textContent = activeCursor.name;
    });
  }

  document.documentElement.setAttribute('data-theme', getTheme());

  function initAmbientOrbs() {
    if (document.querySelector('.ambient-canvas')) return;
    const canvas = document.createElement('div');
    canvas.className = 'ambient-canvas';
    canvas.innerHTML = '<div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div>';
    document.body.prepend(canvas);
  }

  function initInteractiveEngine() {
    if (document.querySelector('.cursor-layer')) return;
    const layer = document.createElement('div');
    layer.className = 'cursor-layer';
    layer.innerHTML = `
      <canvas class="c-trail-canvas"></canvas>
      <div class="c-spotlight"></div>
      <div class="c-ring"></div>
      <div class="c-dot"></div>
    `;
    document.body.appendChild(layer);

    const dot = layer.querySelector('.c-dot');
    const ring = layer.querySelector('.c-ring');
    const spotlight = layer.querySelector('.c-spotlight');
    const trailCanvas = layer.querySelector('.c-trail-canvas');
    const ctx = trailCanvas.getContext('2d');

    let mx = -200, my = -200;
    let rx = -200, ry = -200;
    const particles = [];

    function resizeCanvas() {
      trailCanvas.width = window.innerWidth;
      trailCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const interactiveSel = 'a, button, input, select, textarea, label, [role="button"], .chip, .tx-item';

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.body.classList.add('cursor-visible');

      const tile = e.target.closest('.glass-interactive');
      if (tile) {
        const rect = tile.getBoundingClientRect();
        tile.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        tile.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      }

      if (document.body.getAttribute('data-cursor') === 'trail') {
        const color = getComputedStyle(document.documentElement).getPropertyValue('--cursor-color').trim() || '#60a5fa';
        for (let i = 0; i < 2; i++) {
          particles.push({
            x: mx + (Math.random() - 0.5) * 4,
            y: my + (Math.random() - 0.5) * 4,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            r: Math.random() * 4 + 2.5,
            alpha: 0.85,
            color
          });
        }
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-visible');
    });

    document.addEventListener('mousedown', () => document.body.classList.add('cursor-down'));
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor-down'));

    document.addEventListener('mouseover', (e) => {
      document.body.classList.toggle('cursor-hover', Boolean(e.target.closest(interactiveSel)));
    }, { passive: true });

    function tick() {
      const mode = document.body.getAttribute('data-cursor');
      const ease = mode === 'orb' ? 0.14 : 0.24;
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;

      if (document.body.classList.contains('has-custom-cursor')) {
        dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        spotlight.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;

        if (mode === 'trail') {
          ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.r *= 0.94;
            p.alpha -= 0.035;
            if (p.alpha <= 0 || p.r < 0.4) {
              particles.splice(i, 1);
              continue;
            }
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function mountStudioControls(container) {
    if (!container) return;
    container.innerHTML = `
      <div class="fx-controls">
        <button type="button" class="fx-pill" id="fxTrigger" aria-expanded="false" aria-label="Customize Theme & Cursor">
          <span class="swatch-dot"></span>
          <span class="fx-theme-label" data-current-theme-label>Executive Slate</span>
          <span class="fx-sep" style="opacity:0.45">·</span>
          <span class="fx-cursor-label" data-current-cursor-label>Spotlight</span>
        </button>
        <div class="fx-popover" id="fxPopover">
          <div class="fx-section-title">Glass Theme</div>
          <div class="fx-grid">
            ${THEMES.map(t => `
              <button type="button" class="fx-option" data-theme-opt="${t.id}">
                <span class="fx-swatch" style="background:${t.swatch}"></span>
                <span>${t.name}</span>
              </button>
            `).join('')}
          </div>
          <div class="fx-cursor-section">
            <div class="fx-section-title">Interactive Cursor</div>
            <div class="fx-grid">
              ${CURSORS.map(c => `
                <button type="button" class="fx-option" data-cursor-opt="${c.id}">
                  ${c.icon}
                  <span>${c.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    const trigger = container.querySelector('#fxTrigger');
    const popover = container.querySelector('#fxPopover');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = popover.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!container.contains(e.target)) {
        popover.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    container.querySelectorAll('[data-theme-opt]').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themeOpt));
    });
    container.querySelectorAll('[data-cursor-opt]').forEach(btn => {
      btn.addEventListener('click', () => applyCursor(btn.dataset.cursorOpt));
    });
  }

  function hydrateIcons() {
    document.querySelectorAll('[data-ico]').forEach(el => {
      const key = el.dataset.ico;
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
  }

  function init() {
    localStorage.removeItem('et_tile_order_v1');
    initAmbientOrbs();
    initInteractiveEngine();
    hydrateIcons();
    mountStudioControls(document.getElementById('fxMount'));
    applyTheme(getTheme());
    applyCursor(getCursor());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.ET = {
    API,
    PAGE_BASE,
    ICONS,
    THEMES,
    CURSORS,
    getTheme,
    getCursor,
    applyTheme,
    applyCursor,
    hydrateIcons
  };
})();
