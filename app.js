/* Interactive Portfolio Logic — Abdelrahman Yassin */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  let currentLang = 'ar';
  let currentTheme = localStorage.getItem('portfolio_theme') || 'light';
  let activeCategory = 'all';
  let activeProject = null;
  let modalViewMode = 'desktop';
  let skillsAnimated = false;

  const SERVICE_ICONS = {
    code: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layout: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
    api: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    zap: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  };

  /* Build authentic UI mockups for the 2 newly added projects */
  function buildShorbagyMockup(mode = 'desktop') {
    const content = `
      <div class="shorbagy-nav">
        <div class="shorbagy-brand">
          <span class="shorbagy-drop">💧</span>
          <span>الشوربجي</span>
        </div>
        <span class="shorbagy-badge-yellow">5 أقسام · 30 منتج</span>
      </div>
      <div class="shorbagy-hero">
        <h5>الشوربجي للمنظفات والورقيات</h5>
        <p>مساحيق الغسيل، مطهرات، والورقيات بأسعار جملة الجملة وتوصيل سريع</p>
      </div>
      <div class="shorbagy-cats">
        <span>منظفات</span>
        <span>مناديل</span>
        <span>صابون سائل</span>
        <span>شاور جل</span>
        <span>أكياس</span>
      </div>
      <div class="shorbagy-grid" style="${mode === 'mobile' ? 'grid-template-columns: repeat(2, 1fr); gap: 8px; padding: 10px;' : ''}">
        <div class="shorbagy-card">
          <div class="shorbagy-card-img" style="background:#e0f2fe;">🧴</div>
          <strong>صابون فيبا</strong>
          <span>65 ج.م</span>
          <div class="shorbagy-card-btn">أضف للسلة</div>
        </div>
        <div class="shorbagy-card">
          <div class="shorbagy-card-img" style="background:#dcfce7;">🫧</div>
          <strong>برسيل جل</strong>
          <span>145 ج.م</span>
          <div class="shorbagy-card-btn">أضف للسلة</div>
        </div>
        <div class="shorbagy-card" style="${mode === 'mobile' ? 'display:none;' : ''}">
          <div class="shorbagy-card-img" style="background:#fef9c3;">🧻</div>
          <strong>مناديل معقمة</strong>
          <span>48 ج.م</span>
          <div class="shorbagy-card-btn">أضف للسلة</div>
        </div>
        ${mode === 'mobile' ? `
          <div class="shorbagy-card">
            <div class="shorbagy-card-img" style="background:#fef9c3;">🧻</div>
            <strong>مناديل معقمة</strong>
            <span>48 ج.م</span>
            <div class="shorbagy-card-btn">أضف للسلة</div>
          </div>
          <div class="shorbagy-card">
            <div class="shorbagy-card-img" style="background:#f3e8ff;">🧼</div>
            <strong>سائل استحمام</strong>
            <span>95 ج.م</span>
            <div class="shorbagy-card-btn">أضف للسلة</div>
          </div>
        ` : ''}
      </div>
    `;

    if (mode === 'mobile') {
      return `
        <div class="mock-phone-frame" style="direction:rtl; font-family: var(--font-ar);">
          <div class="mock-phone-notch"></div>
          <div style="display:flex; flex-direction:column; flex:1; background:#fff;">${content}</div>
        </div>
      `;
    }

    return `
      <div class="mock-scene mock-shorbagy">
        <div class="mock-browser">
          <div class="mock-browser-bar">
            <div class="mock-dots"><span></span><span></span><span></span></div>
            <span class="mock-url">elshorbagy-store.vercel.app</span>
          </div>
          ${content}
        </div>
      </div>
    `;
  }

  function buildBirthdayMockup(mode = 'desktop') {
    const keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK']
      .map((k) => `<span>${k}</span>`)
      .join('');

    if (mode === 'mobile') {
      return `
        <div class="mock-phone-frame" style="direction:ltr; font-family: var(--font-en);">
          <div class="mock-phone-notch"></div>
          <div style="flex:1; background:linear-gradient(160deg,#ffe4ec,#fff7ed,#fce7f3); padding:16px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; text-align:center;">
            <div class="bday-avatar">🎂</div>
            <div class="bday-script" style="font-size:16px;">happy birthday!</div>
            <div class="bday-sub" style="font-size:10px;">Hi, WaNa 🩷</div>
            <div class="bday-pills">
              <span>Profile</span><span>Twenty-six</span><span>Read me</span>
            </div>
            <div class="bday-dots" style="margin-top:4px;">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <div class="bday-keypad" style="max-width:132px; gap:5px;">${keypad}</div>
            <div class="bday-hint">23 Memories · Lightbox · Letter 💌</div>
          </div>
        </div>
      `;
    }

    return `
      <div class="mock-scene mock-birthday">
        <span class="bday-float" style="top:10px; left:14px;">🎈</span>
        <span class="bday-float" style="bottom:10px; left:22px;">🌸</span>
        <span class="bday-float" style="top:12px; right:16px;">✨</span>
        <span class="bday-float" style="bottom:12px; right:18px;">💖</span>
        <div class="bday-card">
          <div class="bday-left">
            <div class="bday-avatar">🎂</div>
            <div class="bday-script">happy birthday!</div>
            <div class="bday-sub">Rawan · WaNa 🩷</div>
            <div class="bday-pills">
              <span>Profile</span>
              <span>23 Photos</span>
              <span>Read me</span>
            </div>
          </div>
          <div class="bday-right">
            <div class="bday-pass-title">Enter Passcode</div>
            <div class="bday-dots">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
            <div class="bday-keypad">${keypad}</div>
            <div class="bday-hint">Hint: 30082000 · Confetti ✨</div>
          </div>
        </div>
      </div>
    `;
  }

  function buildProjectPreview(project, mode = 'desktop') {
    if (project.mockupType === 'shorbagy') return buildShorbagyMockup(mode);
    if (project.mockupType === 'birthday') return buildBirthdayMockup(mode);

    const imgUrl = mode === 'mobile' ? project.mobileImg || project.desktopImg : project.desktopImg;
    const altText = project.title[currentLang];
    const cls = mode === 'mobile' ? 'mobile-img' : 'desktop-img';
    return `<img src="${imgUrl}" alt="${altText}" class="${cls}" loading="lazy" onerror="this.onerror=null; this.outerHTML='<div class=&quot;mock-scene mock-shorbagy&quot; style=&quot;border-radius:12px;&quot;><strong style=&quot;color:#2f73f2;&quot;>${altText}</strong></div>';" />`;
  }

  /* Theme */
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }

  /* Language */
  function applyLanguage(lang) {
    currentLang = lang;
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', isAr);
    document.body.classList.toggle('lang-en', !isAr);

    const t = DATA.ui[lang];
    document.title = t.pageTitle;
    document.getElementById('langLabel').textContent = isAr ? 'EN' : 'ع';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (t[key] !== undefined) el.setAttribute('aria-label', t[key]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (t[key] !== undefined) el.setAttribute('title', t[key]);
    });

    renderExperience();
    renderSkills();
    renderFilters();
    renderProjects();
    renderServices();

    if (activeProject) populateModal(activeProject);
  }

  /* Renderers */
  function renderExperience() {
    const container = document.getElementById('experienceList');
    container.innerHTML = DATA.experiences
      .map(
        (item) => `
      <article class="timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-top">
            <h4 class="timeline-company">${item.company[currentLang]}</h4>
            <span class="timeline-duration">${item.duration[currentLang]}</span>
          </div>
          <p class="timeline-role">${item.role[currentLang]}</p>
          <p class="timeline-desc">${item.desc[currentLang]}</p>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderSkills() {
    const container = document.getElementById('skillsList');
    container.innerHTML = DATA.skills
      .map(
        (s) => `
      <div class="skill-item">
        <div class="skill-item-top">
          <span class="skill-name">${s.name}</span>
          <span class="skill-pct">${s.level}%</span>
        </div>
        <div class="skill-track" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${s.name}">
          <div class="skill-fill" data-level="${s.level}" style="width: ${skillsAnimated ? s.level : 0}%"></div>
        </div>
      </div>
    `
      )
      .join('');
  }

  function animateSkills() {
    if (skillsAnimated) return;
    skillsAnimated = true;
    document.querySelectorAll('.skill-fill').forEach((bar) => {
      bar.style.width = `${bar.getAttribute('data-level')}%`;
    });
  }

  function renderFilters() {
    const container = document.getElementById('filterBar');
    container.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.category === cat.id).length;
        return `
        <button
          type="button"
          class="filter-btn ${activeCategory === cat.id ? 'active' : ''}"
          role="tab"
          aria-selected="${activeCategory === cat.id}"
          data-cat="${cat.id}"
        >
          <span>${cat[currentLang]}</span>
          <span class="filter-count">${count}</span>
        </button>
      `;
      })
      .join('');

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const container = document.getElementById('projectsGrid');
    const t = DATA.ui[currentLang];
    const filtered =
      activeCategory === 'all'
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeCategory);

    container.innerHTML = filtered
      .map((p) => {
        const badges = [];
        if (p.isNew) {
          badges.push(`<span class="project-pill project-pill-new">${t.newBadge}</span>`);
        }
        const visibleTags = p.tags.slice(0, 4);
        const extraTagsCount = p.tags.length - visibleTags.length;
        const tagsHtml =
          visibleTags.map((tag) => `<span class="tag">${tag}</span>`).join('') +
          (extraTagsCount > 0 ? `<span class="tag tag-more">+${extraTagsCount}</span>` : '');
        const previewHtml =
          p.mockupType === 'shorbagy'
            ? buildShorbagyMockup('desktop')
            : p.mockupType === 'birthday'
            ? buildBirthdayMockup('desktop')
            : `<img src="${p.desktopImg}" alt="${p.title[currentLang]}" loading="lazy" onerror="this.onerror=null; this.parentNode.insertAdjacentHTML('beforeend','<div class=&quot;mock-scene mock-shorbagy&quot;><strong style=&quot;color:#2f73f2;&quot;>${p.title[currentLang]}</strong></div>'); this.remove();" />`;

        return `
        <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${p.title[currentLang]}">
          <div class="project-thumb">
            ${badges.length ? `<div class="project-badges">${badges.join('')}</div>` : ''}
            ${previewHtml}
            <div class="project-thumb-overlay">
              <span class="overlay-cta">${t.viewDetails}</span>
            </div>
          </div>
          <div class="project-body">
            <span class="project-category">${p.categoryLabel[currentLang]}</span>
            <h3 class="project-title">${p.title[currentLang]}</h3>
            <p class="project-desc">${p.desc[currentLang]}</p>
            <div class="tag-row">${tagsHtml}</div>
            <div class="project-footer">
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-link-btn" data-stop-card="true">
                <span>${t.visitSite}</span>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
              </a>
              <span class="project-details-hint">${t.viewDetails}</span>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    container.querySelectorAll('.project-card').forEach((card) => {
      const open = () => {
        const proj = DATA.projects.find((p) => p.id === card.getAttribute('data-project-id'));
        if (proj) openModal(proj);
      };
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-card]')) return;
        open();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderServices() {
    const container = document.getElementById('servicesGrid');
    container.innerHTML = DATA.services
      .map(
        (s) => `
      <article class="service-card reveal in-view">
        <div class="service-top">
          <span class="service-icon" aria-hidden="true">${SERVICE_ICONS[s.icon] || ''}</span>
          <span class="service-tag">${s.tag}</span>
        </div>
        <div>
          <span class="service-kicker">${s.kicker[currentLang]}</span>
          <h3 class="service-title">${s.title[currentLang]}</h3>
        </div>
        <p class="service-desc">${s.desc[currentLang]}</p>
      </article>
    `
      )
      .join('');
  }

  /* Modal */
  const modal = document.getElementById('projectModal');
  const modalPreviewStage = document.getElementById('modalPreviewStage');
  const tabDesktop = document.getElementById('previewTabDesktop');
  const tabMobile = document.getElementById('previewTabMobile');

  function populateModal(project) {
    const t = DATA.ui[currentLang];
    document.getElementById('modalKicker').textContent = t.modalKicker;
    document.getElementById('modalTitle').textContent = project.title[currentLang];
    document.getElementById('modalDesc').textContent = project.desc[currentLang];

    const metaRow = document.getElementById('modalMetaRow');
    metaRow.innerHTML = `
      <span class="project-pill">${project.categoryLabel[currentLang]}</span>
      ${project.isNew ? `<span class="project-pill project-pill-new">${t.newBadge}</span>` : ''}
    `;

    const highlights = project.highlights ? project.highlights[currentLang] : [];
    const hWrap = document.getElementById('modalHighlightsWrap');
    const hList = document.getElementById('modalHighlights');
    if (highlights.length) {
      hWrap.style.display = 'block';
      hList.innerHTML = highlights.map((item) => `<li>${item}</li>`).join('');
    } else {
      hWrap.style.display = 'none';
    }

    document.getElementById('modalTags').innerHTML = project.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join('');

    const liveLink = document.getElementById('modalLiveLink');
    liveLink.href = project.url;

    tabDesktop.classList.toggle('active', modalViewMode === 'desktop');
    tabMobile.classList.toggle('active', modalViewMode === 'mobile');
    modalPreviewStage.innerHTML = buildProjectPreview(project, modalViewMode);
  }

  function openModal(project) {
    activeProject = project;
    modalViewMode = 'desktop';
    populateModal(project);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeProject = null;
  }

  tabDesktop.addEventListener('click', () => {
    modalViewMode = 'desktop';
    if (activeProject) populateModal(activeProject);
  });

  tabMobile.addEventListener('click', () => {
    modalViewMode = 'mobile';
    if (activeProject) populateModal(activeProject);
  });

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  /* Mobile Drawer */
  const drawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const menuToggle = document.getElementById('menuToggle');

  function toggleDrawer(open) {
    drawer.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', () => {
    toggleDrawer(!drawer.classList.contains('open'));
  });
  document.getElementById('drawerClose').addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop.addEventListener('click', () => toggleDrawer(false));
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  /* Toast & Copy to Clipboard */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    let copiedTimer = null;
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const text = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        showToast(DATA.ui[currentLang].copiedMsg);
      } catch {
        const input = document.createElement('input');
        input.value = text;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        showToast(DATA.ui[currentLang].copiedMsg);
      }
      btn.classList.add('is-copied');
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(() => btn.classList.remove('is-copied'), 1800);
    });
  });

  /* Keyboard Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeProject) closeModal();
      if (drawer.classList.contains('open')) toggleDrawer(false);
    }
  });

  /* Header, Progress Bar, Back to Top & Scroll Spy */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .drawer-link'));

  function handleScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 12);
    backToTop.classList.toggle('visible', scrollY > 420);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;

    let activeId = 'home';
    for (const sec of sections) {
      if (scrollY >= sec.offsetTop - 160) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-section') === activeId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Reveal Observer & Skill Bar Animation */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          if (entry.target.closest('#experience')) {
            animateSkills();
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  /* Bind Header Toggles */
  document.getElementById('themeToggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'light' ? 'dark' : 'light');
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  /* Intro Entry Gate + Cover Video Splash (plays with full sound on click) */
  function initIntroVideo() {
    const overlay = document.getElementById('introOverlay');
    const video = document.getElementById('introVideo');
    const gate = document.getElementById('introGate');
    const startBtn = document.getElementById('introStartBtn');
    const gateSkipBtn = document.getElementById('introGateSkipBtn');
    const controls = document.getElementById('introControls');
    const skipBtn = document.getElementById('introSkipBtn');
    const soundBtn = document.getElementById('introSoundBtn');
    const soundLabel = document.getElementById('introSoundLabel');
    if (!overlay || !video) {
      document.body.classList.remove('intro-active');
      return;
    }

    const source = video.querySelector('source');
    let dismissed = false;
    let started = false;
    let loadFailed = false;
    let startFallbackTimer = null;
    let maxDurationTimer = null;

    video.muted = false;
    video.defaultMuted = false;
    video.volume = 1;
    video.playsInline = true;
    video.removeAttribute('muted');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    function updateSoundButton() {
      if (!soundBtn) return;
      const t = DATA.ui[currentLang];
      const soundOn = !video.muted;
      soundBtn.setAttribute('aria-pressed', String(soundOn));
      soundBtn.setAttribute('aria-label', soundOn ? t.muteIntro : t.unmuteIntro);
      if (soundLabel) {
        soundLabel.textContent = soundOn ? t.muteIntro : t.unmuteIntro;
        soundLabel.setAttribute('data-i18n', soundOn ? 'muteIntro' : 'unmuteIntro');
      }
    }

    function clearTimers() {
      clearTimeout(startFallbackTimer);
      clearTimeout(maxDurationTimer);
    }

    function dismissIntro() {
      if (dismissed) return;
      dismissed = true;
      clearTimers();
      video.pause();
      overlay.classList.add('intro-exit');
      document.body.classList.remove('intro-active');
      window.scrollTo({ top: 0, behavior: 'auto' });
      setTimeout(() => {
        overlay.remove();
      }, 600);
    }

    function scheduleMaxDuration() {
      clearTimeout(maxDurationTimer);
      const durationMs =
        Number.isFinite(video.duration) && video.duration > 0
          ? Math.min(20000, Math.ceil(video.duration * 1000) + 3000)
          : 15000;
      maxDurationTimer = setTimeout(dismissIntro, durationMs);
    }

    function onLoadError() {
      loadFailed = true;
      if (started) dismissIntro();
    }

    function startWithSound() {
      if (dismissed) return;
      if (loadFailed) {
        dismissIntro();
        return;
      }

      started = true;
      if (gate) gate.classList.add('intro-gate-hidden');
      if (controls) controls.hidden = false;

      video.muted = false;
      video.defaultMuted = false;
      video.volume = 1;
      video.removeAttribute('muted');
      try {
        video.currentTime = 0;
      } catch {
        /* ignore seek error before metadata loads */
      }
      updateSoundButton();

      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            clearTimeout(startFallbackTimer);
            scheduleMaxDuration();
            updateSoundButton();
          })
          .catch(() => {
            if (dismissed) return;
            // Rare fallback: if playback still fails, enter site gracefully instead of trapping the user
            dismissIntro();
          });
      }

      // Safety fallback if the video never starts loading
      startFallbackTimer = setTimeout(() => {
        if (video.paused && video.readyState < 2) dismissIntro();
      }, 8000);
      scheduleMaxDuration();
    }

    video.addEventListener('ended', dismissIntro, { once: true });
    video.addEventListener('error', onLoadError, { once: true });
    if (source) source.addEventListener('error', onLoadError, { once: true });
    video.addEventListener('volumechange', () => {
      if (!dismissed && started) updateSoundButton();
    });
    video.addEventListener(
      'playing',
      () => {
        clearTimeout(startFallbackTimer);
        scheduleMaxDuration();
        updateSoundButton();
      },
      { once: true }
    );

    if (startBtn) {
      startBtn.addEventListener('click', startWithSound, { once: true });
    }

    if (gateSkipBtn) {
      gateSkipBtn.addEventListener('click', dismissIntro, { once: true });
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        if (video.muted) {
          video.muted = false;
          video.defaultMuted = false;
          video.volume = 1;
          video.removeAttribute('muted');
        } else {
          video.muted = true;
          video.setAttribute('muted', '');
        }
        updateSoundButton();
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', dismissIntro, { once: true });
    }

    updateSoundButton();
  }

  /* Init */
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  handleScroll();
  initIntroVideo();
})();
