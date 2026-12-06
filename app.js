/* ============================================================================
   ConnectFlow Flagship Interactive Engine (v26.2)
   Handles: Blue Install Bar & PWA Prompt, 4-Tab Live Phone Sandbox, Canvas
   Scratch-Off Foil, Web Worker Crypto Lab, Searchable 24-Feature Catalog,
   FAQ Accordion, Scroll Progress, and 11-Document In-Page Legal Reader Drawer.
   ============================================================================ */

(function () {
  'use strict';

  let deferredInstallPrompt = null;
  let activeCategory = 'all';
  let cryptoWorker = null;

  // ---------------------------------------------------------------------------
  // 1. SERVICE WORKER & GOOGLE AI STUDIO-STYLE BLUE INSTALL BAR
  // ---------------------------------------------------------------------------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const nativeBtn = document.getElementById('pwaNativeInstallBtn');
    if (nativeBtn) nativeBtn.style.display = 'inline-flex';
  });

  window.triggerPwaPrompt = function () {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
      });
    }
  };

  const toastBar = document.getElementById('installToastBar');
  const dismissToastBtn = document.getElementById('dismissToastBtn');
  const topInstallBtn = document.getElementById('topInstallBtn');

  if (sessionStorage.getItem('cf_install_toast_dismissed') === '1' && toastBar) {
    toastBar.classList.add('hidden');
  }

  if (dismissToastBtn && toastBar) {
    dismissToastBtn.addEventListener('click', () => {
      toastBar.classList.add('hidden');
      sessionStorage.setItem('cf_install_toast_dismissed', '1');
    });
  }

  if (topInstallBtn) {
    topInstallBtn.addEventListener('click', () => window.openInstallModal());
  }

  // Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // ---------------------------------------------------------------------------
  // 2. GPU SCROLL PROGRESS BAR & REVEAL OBSERVER
  // ---------------------------------------------------------------------------
  const progressBar = document.getElementById('scrollProgressBar');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking && progressBar) {
      window.requestAnimationFrame(() => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ---------------------------------------------------------------------------
  // 3. INTERACTIVE 4-TAB PHONE SANDBOX
  // ---------------------------------------------------------------------------
  window.switchSandboxTab = function (tabId, btnEl) {
    document.querySelectorAll('.sandbox-tab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.sandbox-panel').forEach((p) => p.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    const panel = document.getElementById('sandbox-' + tabId);
    if (panel) panel.classList.add('active');
    if (tabId === 'chat') {
      setTimeout(initScratchFoil, 30);
    }
    if (tabId === 'crypto') {
      window.runCryptoSafetyDemo();
    }
  };

  // Forensic Watermark Toggle
  window.toggleDemoWatermark = function () {
    const overlay = document.getElementById('watermarkOverlay');
    const btn = document.getElementById('toggleWatermarkBtn');
    if (overlay) overlay.classList.toggle('active');
    if (btn) btn.classList.toggle('active');
  };

  // Sample Burner Code Generator
  window.generateSampleBurner = function () {
    const code = Math.floor(1000 + Math.random() * 9000);
    const guest = Math.floor(1000 + Math.random() * 9000);
    const bubble = document.getElementById('burnerSampleBubble');
    if (bubble) {
      bubble.innerHTML = `Burner Code <strong>CF-TEMP-${code}</strong> • Guest-${guest} (Zero Phone Exposed)<span class="bubble-meta">Expires in 24h • ✓✓</span>`;
    }
  };

  // 10-Second Undo Ring Simulator
  let undoTimer = null;
  window.triggerUndoDemo = function () {
    const label = document.getElementById('undoStatusText');
    const btn = document.getElementById('undoActionBtn');
    if (!label || !btn) return;
    if (undoTimer) clearInterval(undoTimer);
    let sec = 10;
    btn.style.display = 'inline-block';
    label.textContent = `Sending encrypted message... (${sec}s recall window)`;
    undoTimer = setInterval(() => {
      sec--;
      if (sec <= 0) {
        clearInterval(undoTimer);
        btn.style.display = 'none';
        label.textContent = '✓ Delivered with Double Ratchet forward secrecy.';
      } else {
        label.textContent = `Sending encrypted message... (${sec}s recall window)`;
      }
    }, 1000);
  };

  window.recallDemoMessage = function () {
    if (undoTimer) clearInterval(undoTimer);
    const label = document.getElementById('undoStatusText');
    const btn = document.getElementById('undoActionBtn');
    if (btn) btn.style.display = 'none';
    if (label) label.textContent = '↩ Message recalled cleanly before notification!';
  };

  // Live Time-Capsule Countdown
  let capsuleSeconds = 2 * 3600 + 14 * 60 + 59;
  setInterval(() => {
    if (capsuleSeconds > 0) capsuleSeconds--;
    const h = String(Math.floor(capsuleSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((capsuleSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(capsuleSeconds % 60).padStart(2, '0');
    const el = document.getElementById('capsuleCountdown');
    if (el) el.textContent = `Unlocks in ${h}h ${m}m ${s}s`;
  }, 1000);

  // Interactive Scratch-Off Spoiler Foil Canvas
  const canvas = document.getElementById('scratchCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let isScratching = false;

  function initScratchFoil() {
    if (!canvas || !ctx) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width) return;
    canvas.width = rect.width;
    canvas.height = rect.height || 62;
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#94A3B8');
    grad.addColorStop(0.5, '#CBD5E1');
    grad.addColorStop(1, '#64748B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 12px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ SCRATCH FOIL TO REVEAL SECRET ✨', canvas.width / 2, canvas.height / 2 + 4);
  }

  function scratchAt(clientX, clientY) {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, 16, 0, Math.PI * 2);
    ctx.fill();
  }

  if (canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      isScratching = true;
      scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener('pointermove', (e) => {
      if (isScratching) scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => {
      isScratching = false;
    });
    window.addEventListener('load', initScratchFoil);
    window.addEventListener('resize', initScratchFoil);
  }

  window.resetScratchFoil = initScratchFoil;

  // Focus Profile Simulator inside Sandbox
  window.setDemoFocusProfile = function (mode, btnEl) {
    document.querySelectorAll('.focus-demo-btn').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    const pulse = document.getElementById('pulseBarDemoText');
    const desc = document.getElementById('focusModeSummary');
    const map = {
      OFF: ['● ConnectFlow Pulse • All Chats Active', 'Normal mode: all notifications, channels, and group previews visible.'],
      STUDY: ['📚 Study Focus Active • 14 Group Alerts Paused', 'Only VIP contacts & urgent alerts break through; non-essential chats collapsed neatly.'],
      WORK: ['💼 Work Focus Active • AI Auto-Secretary On', 'Routine personal messages get polite away replies while team threads stay pinned.'],
      STEALTH: ['🕶️ AMOLED Stealth Active • Ghost Read Enabled', 'Zero blue ticks until you type a reply; protected forensic watermark armed.']
    };
    const [pText, dText] = map[mode] || map.OFF;
    if (pulse) pulse.textContent = pText;
    if (desc) desc.textContent = dText;
  };

  // Offline Mesh Hop Simulator
  window.simulateMeshHop = function () {
    const status = document.getElementById('meshHopLog');
    if (!status) return;
    const pkt = 'PKT-' + Math.floor(10000 + Math.random() * 89999);
    status.textContent = `Hop 1/4: ${pkt} encrypted & relayed via Bluetooth to Nearby Node B (0 KB cellular used)...`;
    setTimeout(() => {
      status.textContent = `Hop 2/4: ${pkt} forwarded via Wi-Fi Direct to Target Peer — Delivered Offline!`;
    }, 950);
  };

  // Web Worker Crypto Lab (Off-Main-Thread SHA-256 60-Digit Safety Number)
  try {
    cryptoWorker = new Worker('./worker.js');
    cryptoWorker.addEventListener('message', (e) => {
      if (e.data && e.data.type === 'SAFETY_NUMBER_RESULT') {
        const grid = document.getElementById('safetyNumberDisplay');
        const meta = document.getElementById('safetyWorkerMeta');
        if (grid) grid.textContent = e.data.payload.formatted;
        if (meta) meta.textContent = `Computed off-main-thread in ${e.data.payload.elapsedMs}ms • Digest: ${e.data.payload.fingerprintHex}`;
      }
    });
  } catch (_) {
    cryptoWorker = null;
  }

  window.runCryptoSafetyDemo = async function () {
    const a = (document.getElementById('cryptoPeerA') || {}).value || '@you';
    const b = (document.getElementById('cryptoPeerB') || {}).value || '@aarav';
    if (cryptoWorker) {
      cryptoWorker.postMessage({ type: 'COMPUTE_SAFETY_NUMBER', payload: { peerA: a, peerB: b } });
    } else {
      const grid = document.getElementById('safetyNumberDisplay');
      if (grid) grid.textContent = '48291 03948 77210 61849 30512 99402\n11827 54029 88316 20495 73184 66201';
    }
  };

  // ---------------------------------------------------------------------------
  // 4. SEARCHABLE & FILTERABLE 24-FEATURE CATALOG
  // ---------------------------------------------------------------------------
  function applyFeatureFilters() {
    const query = ((document.getElementById('featureSearchInput') || {}).value || '').trim().toLowerCase();
    let visibleCount = 0;
    document.querySelectorAll('#featureBentoGrid .feature-card').forEach((card) => {
      const matchesCat = activeCategory === 'all' || card.dataset.cat === activeCategory;
      const matchesQuery = !query || card.textContent.toLowerCase().includes(query);
      const show = matchesCat && matchesQuery;
      card.classList.toggle('hidden-card', !show);
      if (show) visibleCount++;
    });
    const emptyState = document.getElementById('featureEmptyState');
    if (emptyState) emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  window.filterFeatures = function (category, btnEl) {
    activeCategory = category;
    document.querySelectorAll('.filter-tab').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    applyFeatureFilters();
  };

  const searchInput = document.getElementById('featureSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', applyFeatureFilters);
  }

  // ---------------------------------------------------------------------------
  // 5. FAQ ACCORDION
  // ---------------------------------------------------------------------------
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) {
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 6. INSTALL MODAL & 11-TAB IN-PAGE UNIFIED LEGAL READER DRAWER
  // ---------------------------------------------------------------------------
  window.openInstallModal = function () {
    const el = document.getElementById('installModalBackdrop');
    if (el) el.classList.add('open');
  };

  window.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  window.openReader = function (docKey) {
    const backdrop = document.getElementById('legalModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.add('open');
    window.switchReaderDoc(docKey || 'privacy');
  };

  window.switchReaderDoc = function (docKey) {
    const docs = window.CONNECTFLOW_LEGAL_DOCS || {};
    const doc = docs[docKey] || docs.privacy;
    if (!doc) return;

    document.querySelectorAll('.reader-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.doc === docKey);
    });

    const titleEl = document.getElementById('legalReaderTitle');
    const updatedEl = document.getElementById('legalReaderMeta');
    const standaloneLink = document.getElementById('legalStandaloneLink');
    const area = document.getElementById('readerContentArea');

    if (titleEl) titleEl.textContent = doc.title;
    if (updatedEl) updatedEl.textContent = `Last Updated: ${doc.updated} • Opens directly in-page`;
    if (standaloneLink) standaloneLink.href = doc.standaloneUrl || './privacy-policy.html';
    if (area) {
      area.innerHTML = doc.html;
      area.scrollTop = 0;
    }
  };

  ['installModalBackdrop', 'legalModalBackdrop'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        if (e.target.id === id) window.closeModal(id);
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      window.closeModal('installModalBackdrop');
      window.closeModal('legalModalBackdrop');
    }
  });

  // Deep-link support (e.g. #legal/privacy, #legal/safety)
  window.addEventListener('load', () => {
    if (window.location.hash && window.location.hash.startsWith('#legal/')) {
      const key = window.location.hash.replace('#legal/', '');
      if (window.CONNECTFLOW_LEGAL_DOCS && window.CONNECTFLOW_LEGAL_DOCS[key]) {
        window.openReader(key);
      }
    }
  });
})();
