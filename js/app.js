import { I18N } from './i18n.js';
import { SITE_DATA } from './data.js';

const STORAGE_LANG_KEY = 'fr3c_demo_lang';
const SVG_NS = 'http://www.w3.org/2000/svg';

const state = {
  lang: 'zh',
  playingId: null,
  expandedRowId: null,
  lightboxItem: null,
  playbackRate: 1,
};

const dom = {
  nav: document.getElementById('site-nav'),
  navBrand: document.getElementById('nav-brand'),
  navBrandSub: document.getElementById('nav-brand-sub'),
  navLinks: Array.from(document.querySelectorAll('#nav-links .nav-link')),
  navDemos: document.getElementById('nav-demos'),
  navCompare: document.getElementById('nav-compare'),
  langSwitch: document.getElementById('lang-switch'),
  metaDescription: document.getElementById('meta-description'),

  heroTitle: document.getElementById('hero-title'),
  heroLead: document.getElementById('hero-lead'),
  demoGrid: document.getElementById('demo-grid'),

  compareTitle: document.getElementById('compare-title'),
  compareLead: document.getElementById('compare-lead'),
  compareTableWrap: document.getElementById('compare-table-wrap'),

  footerSummary: document.getElementById('footer-summary'),
  footerTop: document.getElementById('footer-top'),

  lightbox: document.getElementById('lightbox'),
  lightboxTitle: document.getElementById('lightbox-title'),
  lightboxMeta: document.getElementById('lightbox-meta'),
  lightboxClose: document.getElementById('lightbox-close'),
  lightboxStage: document.getElementById('lightbox-stage'),
  lightboxSpeedLabel: document.getElementById('lightbox-speed-label'),
  lightboxSpeeds: document.getElementById('lightbox-speeds'),
  lightboxPlaybackNote: document.getElementById('lightbox-playback-note'),
  lightboxChaptersBlock: document.getElementById('lightbox-chapters-block'),
  lightboxChaptersLabel: document.getElementById('lightbox-chapters-label'),
  lightboxChapters: document.getElementById('lightbox-chapters'),
};

function getDict() {
  return I18N?.[state.lang] || I18N?.zh || I18N?.en || {};
}

function pick(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  if (typeof value === 'object') {
    if (value[state.lang] !== undefined && value[state.lang] !== null) return value[state.lang];
    if (value.zh !== undefined && value.zh !== null) return value.zh;
    if (value.en !== undefined && value.en !== null) return value.en;
  }
  return fallback;
}

function resolveInitialLang() {
  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang');
    if (paramLang === 'zh' || paramLang === 'en') return paramLang;
  } catch {
    // Ignore malformed query string.
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // Ignore storage restriction.
  }
  return 'zh';
}

function setLang(nextLang, syncUrl = true) {
  if (nextLang !== 'zh' && nextLang !== 'en') return;
  state.lang = nextLang;
  document.documentElement.lang = nextLang === 'zh' ? 'zh-CN' : 'en';

  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, nextLang);
  } catch {
    // Ignore storage restriction.
  }

  if (syncUrl && window.history && typeof window.history.replaceState === 'function') {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore restricted history origins.
    }
  }

  renderAll();
  if (dom.lightbox.open && state.lightboxItem) {
    renderLightboxContent(state.lightboxItem, false);
  }
}

function createPlayIcon(size = 18) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4.5 2.8L13.1 8L4.5 13.2V2.8Z');
  path.setAttribute('fill', 'currentColor');
  svg.appendChild(path);
  return svg;
}

function createChevronIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', 'chevron-icon');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4.25 6.25L8 10L11.75 6.25');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.75');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  return svg;
}

function renderChrome() {
  const dict = getDict();
  const meta = dict.meta || {};
  const nav = dict.nav || {};
  const hero = dict.hero || {};
  const footer = dict.footer || {};

  if (meta.title) document.title = meta.title;
  if (meta.description && dom.metaDescription) {
    dom.metaDescription.setAttribute('content', meta.description);
  }

  dom.navBrand.textContent = nav.brand || 'FR3C Embodied';
  dom.navBrandSub.textContent = nav.brandSub || '';
  dom.navDemos.textContent = nav.demos || (state.lang === 'zh' ? '演示视频' : 'Demos');
  dom.navCompare.textContent = nav.compare || (state.lang === 'zh' ? '方案对比' : 'Comparison');
  if (nav.langLabel) dom.langSwitch.setAttribute('aria-label', nav.langLabel);

  for (const btn of dom.langSwitch.querySelectorAll('.segmented-btn')) {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  dom.heroTitle.textContent = hero.title || '';
  dom.heroLead.textContent = hero.lead || '';

  dom.footerSummary.textContent = footer.summary || '';
  dom.footerTop.textContent = footer.backTop || (state.lang === 'zh' ? '回到顶部 ↑' : 'Back to top ↑');
}

function stopInlineVideos(exceptId = null) {
  for (const video of dom.demoGrid.querySelectorAll('video')) {
    if (exceptId && video.dataset.demoId === exceptId) continue;
    video.pause();
  }
}

function activateInlinePlayer(demo, mediaWrap) {
  stopInlineVideos(demo.id);
  state.playingId = demo.id;

  const video = document.createElement('video');
  video.className = 'demo-video';
  video.dataset.demoId = demo.id;
  video.src = demo.video;
  video.poster = demo.poster;
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  video.preload = 'auto';

  mediaWrap.replaceChildren(video);
  video.play().catch(() => {});
}

function buildPosterTrigger(demo, mediaWrap) {
  const dict = getDict();
  const playAria = dict.demo?.playAria || (state.lang === 'zh' ? '播放视频' : 'Play video');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'poster-trigger';
  btn.setAttribute('aria-label', `${playAria}: ${pick(demo.title)}`);

  const img = document.createElement('img');
  img.className = 'poster-img';
  img.src = demo.poster;
  img.alt = pick(demo.title);
  img.loading = 'eager';
  img.decoding = 'async';

  const playCircle = document.createElement('span');
  playCircle.className = demo.accent === 'cobalt' ? 'play-circle play-circle--cobalt' : 'play-circle';
  playCircle.appendChild(createPlayIcon(20));

  const duration = document.createElement('span');
  duration.className = 'poster-duration';
  duration.textContent = demo.duration || '';

  btn.append(img, playCircle, duration);
  btn.addEventListener('click', () => activateInlinePlayer(demo, mediaWrap));
  return btn;
}

function renderDemos() {
  const dict = getDict();
  const demos = Array.isArray(SITE_DATA?.demos)
    ? SITE_DATA.demos.filter((d) => !d.hidden)
    : [];
  const chaptersBtnLabel = dict.demo?.chaptersBtn || (state.lang === 'zh' ? '放大 / 章节' : 'Expand / Chapters');

  state.playingId = null;
  dom.demoGrid.replaceChildren();

  for (const demo of demos) {
    const isCobalt = demo.accent === 'cobalt';
    const card = document.createElement('article');
    card.className = 'demo-card';
    card.id = `demo-${demo.id}`;

    const mediaWrap = document.createElement('div');
    mediaWrap.className = 'demo-media-wrap';

    // Always render static image poster initially; mount real <video> only on click.
    mediaWrap.appendChild(buildPosterTrigger(demo, mediaWrap));

    const body = document.createElement('div');
    body.className = 'demo-body';

    const topRow = document.createElement('div');
    topRow.className = 'demo-top-row';

    const modelLabel = document.createElement('span');
    modelLabel.className = isCobalt ? 'demo-model demo-model--cobalt' : 'demo-model';
    modelLabel.textContent = pick(demo.modelLabel);

    const expandBtn = document.createElement('button');
    expandBtn.type = 'button';
    expandBtn.className = isCobalt ? 'demo-expand-btn demo-expand-btn--cobalt' : 'demo-expand-btn';
    expandBtn.textContent = chaptersBtnLabel;
    expandBtn.addEventListener('click', () => {
      stopInlineVideos();
      openLightbox(demo);
    });

    topRow.append(modelLabel, expandBtn);

    const title = document.createElement('h2');
    title.className = 'demo-title';
    title.textContent = pick(demo.title);

    const summary = document.createElement('p');
    summary.className = 'demo-summary';
    summary.textContent = pick(demo.summary);

    body.append(topRow, title, summary);
    card.append(mediaWrap, body);
    dom.demoGrid.appendChild(card);
  }
}

function renderCompareTable() {
  const dict = getDict();
  const cDict = dict.compare || {};
  const cmp = SITE_DATA?.comparison || {};
  const headers = Array.isArray(cmp.headers) ? cmp.headers : [];
  const rows = Array.isArray(cmp.rows) ? cmp.rows : [];

  dom.compareTitle.textContent = cDict.title || '';
  dom.compareLead.textContent = cDict.lead || '';

  const table = document.createElement('table');
  table.className = 'data-table compare-table';

  const thead = document.createElement('thead');
  const headTr = document.createElement('tr');
  headers.forEach((h, idx) => {
    const th = document.createElement('th');
    th.scope = 'col';
    if (idx === headers.length - 1) th.className = 'col-action';
    th.textContent = pick(h);
    headTr.appendChild(th);
  });
  thead.appendChild(headTr);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  const expandLabel = cDict.expandHint || (state.lang === 'zh' ? '展开详情' : 'Details');
  const collapseLabel = cDict.collapseHint || (state.lang === 'zh' ? '收起详情' : 'Hide');
  const headA = cDict.detailHeadingA || 'Fast-RUA';
  const headB = cDict.detailHeadingB || 'π0.5 + RTC';

  for (const row of rows) {
    const isExpanded = state.expandedRowId === row.id;

    const tr = document.createElement('tr');
    tr.className = isExpanded ? 'compare-row is-expanded' : 'compare-row';
    tr.setAttribute('tabindex', '0');
    tr.setAttribute('aria-expanded', String(isExpanded));

    const toggleRow = () => {
      state.expandedRowId = state.expandedRowId === row.id ? null : row.id;
      renderCompareTable();
    };

    tr.addEventListener('click', toggleRow);
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleRow();
      }
    });

    const tdTopic = document.createElement('td');
    tdTopic.className = 'col-topic';
    tdTopic.textContent = pick(row.topic);

    const tdRua = document.createElement('td');
    tdRua.className = 'col-rua';
    tdRua.dataset.label = headA;
    tdRua.textContent = pick(row.rua);

    const tdPi05 = document.createElement('td');
    tdPi05.className = 'col-pi05';
    tdPi05.dataset.label = headB;
    tdPi05.textContent = pick(row.pi05);

    const tdAction = document.createElement('td');
    tdAction.className = 'col-action';
    const actionBtn = document.createElement('span');
    actionBtn.className = 'row-toggle';
    const labelSpan = document.createElement('span');
    labelSpan.textContent = isExpanded ? collapseLabel : expandLabel;
    actionBtn.append(labelSpan, createChevronIcon());
    tdAction.appendChild(actionBtn);

    tr.append(tdTopic, tdRua, tdPi05, tdAction);
    tbody.appendChild(tr);

    if (isExpanded && row.detail) {
      const detailTr = document.createElement('tr');
      detailTr.className = 'compare-detail-row';

      const detailTd = document.createElement('td');
      detailTd.colSpan = headers.length || 4;

      const panel = document.createElement('div');
      panel.className = 'detail-panel';

      const overview = document.createElement('p');
      overview.className = 'detail-overview';
      overview.textContent = pick(row.detail.overview);
      panel.appendChild(overview);

      const cols = document.createElement('div');
      cols.className = 'detail-columns';

      const makeCol = (heading, points, modifier) => {
        const box = document.createElement('div');
        box.className = `detail-col ${modifier}`;

        const h = document.createElement('p');
        h.className = 'detail-col-title';
        h.textContent = heading;
        box.appendChild(h);

        const ul = document.createElement('ul');
        ul.className = 'detail-list';
        const items = pick(points, []);
        if (Array.isArray(items)) {
          for (const pt of items) {
            const li = document.createElement('li');
            li.textContent = pt;
            ul.appendChild(li);
          }
        }
        box.appendChild(ul);
        return box;
      };

      cols.append(
        makeCol(headA, row.detail.ruaPoints, 'detail-col--teal'),
        makeCol(headB, row.detail.pi05Points, 'detail-col--cobalt')
      );

      panel.appendChild(cols);
      detailTd.appendChild(panel);
      detailTr.appendChild(detailTd);
      tbody.appendChild(detailTr);
    }
  }

  table.appendChild(tbody);

  const scrollBox = document.createElement('div');
  scrollBox.className = 'table-scroll';
  scrollBox.appendChild(table);

  dom.compareTableWrap.replaceChildren(scrollBox);
}

function updateSpeedButtons() {
  const dict = getDict();
  const playerDict = dict.player || {};
  for (const btn of dom.lightboxSpeeds.querySelectorAll('.segmented-btn')) {
    const rate = Number(btn.dataset.rate);
    const active = rate === state.playbackRate;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  if (state.playbackRate === 1) {
    dom.lightboxPlaybackNote.textContent = playerDict.realTime || (state.lang === 'zh' ? '1× 原速' : '1× Real-time');
  } else {
    const ff = playerDict.fastForward || (state.lang === 'zh' ? '倍速播放' : 'Fast-forward');
    dom.lightboxPlaybackNote.textContent = `${state.playbackRate}× · ${ff}`;
  }
}

function renderLightboxContent(item, resetRate = true) {
  const dict = getDict();
  const playerDict = dict.player || {};
  if (resetRate) state.playbackRate = 1;

  dom.lightboxTitle.textContent = pick(item.title);
  dom.lightboxMeta.textContent = [pick(item.modelLabel), item.duration].filter(Boolean).join(' · ');
  dom.lightboxClose.setAttribute('aria-label', playerDict.close || 'Close');
  dom.lightboxSpeedLabel.textContent = playerDict.speed || 'Speed';
  dom.lightboxChaptersLabel.textContent = playerDict.chapters || 'Chapters';

  dom.lightboxStage.replaceChildren();
  const videoEl = document.createElement('video');
  videoEl.id = 'lightbox-video';
  videoEl.className = 'lightbox-video';
  videoEl.src = item.video;
  videoEl.poster = item.poster;
  videoEl.controls = true;
  videoEl.autoplay = true;
  videoEl.playsInline = true;
  videoEl.playbackRate = state.playbackRate;
  dom.lightboxStage.appendChild(videoEl);
  videoEl.play().catch(() => {});

  updateSpeedButtons();

  const chapters = Array.isArray(item.chapters) ? item.chapters : [];
  dom.lightboxChapters.replaceChildren();
  dom.lightboxChaptersBlock.hidden = chapters.length === 0;

  const chapterButtons = [];
  chapters.forEach((chapter, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chapter-btn';
    if (idx === 0) btn.classList.add('is-active');

    const timeSpan = document.createElement('span');
    timeSpan.className = 'chapter-time';
    timeSpan.textContent = chapter.time || '00:00';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = pick(chapter.label);

    btn.append(timeSpan, labelSpan);
    btn.addEventListener('click', () => {
      for (const other of chapterButtons) other.classList.remove('is-active');
      btn.classList.add('is-active');
      if (Number.isFinite(Number(chapter.sec))) {
        videoEl.currentTime = Number(chapter.sec);
        videoEl.play().catch(() => {});
      }
    });

    chapterButtons.push(btn);
    dom.lightboxChapters.appendChild(btn);
  });

  if (chapters.length > 0) {
    videoEl.addEventListener('timeupdate', () => {
      const current = videoEl.currentTime;
      let activeIdx = 0;
      for (let i = 0; i < chapters.length; i += 1) {
        if (current >= Number(chapters[i].sec || 0)) activeIdx = i;
      }
      chapterButtons.forEach((b, i) => b.classList.toggle('is-active', i === activeIdx));
    });
  }
}

function openLightbox(item) {
  state.lightboxItem = item;
  renderLightboxContent(item, true);
  if (typeof dom.lightbox.showModal === 'function') {
    if (!dom.lightbox.open) dom.lightbox.showModal();
  } else {
    dom.lightbox.setAttribute('open', '');
  }
}

function closeLightbox() {
  const video = dom.lightboxStage.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  state.lightboxItem = null;
  if (typeof dom.lightbox.close === 'function' && dom.lightbox.open) {
    dom.lightbox.close();
  } else {
    dom.lightbox.removeAttribute('open');
  }
}

function renderAll() {
  renderChrome();
  renderDemos();
  renderCompareTable();
}

function setupInteractions() {
  const onScroll = () => {
    dom.nav.classList.toggle('is-scrolled', window.scrollY > 8);
    const compareEl = document.getElementById('compare');
    if (!compareEl) return;
    const compareTop = compareEl.getBoundingClientRect().top;
    const activeId = compareTop <= 140 ? 'compare' : 'top';
    for (const link of dom.navLinks) {
      link.classList.toggle('is-active', link.dataset.section === activeId);
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  dom.langSwitch.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-lang]');
    if (!btn) return;
    setLang(btn.dataset.lang, true);
  });

  dom.lightboxClose.addEventListener('click', closeLightbox);
  dom.lightbox.addEventListener('click', (event) => {
    if (event.target === dom.lightbox) closeLightbox();
  });
  dom.lightbox.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeLightbox();
  });

  dom.lightboxSpeeds.addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-rate]');
    if (!btn) return;
    const rate = Number(btn.dataset.rate);
    if (!Number.isFinite(rate)) return;
    state.playbackRate = rate;
    const video = dom.lightboxStage.querySelector('video');
    if (video) video.playbackRate = rate;
    updateSpeedButtons();
  });
}

function init() {
  state.lang = resolveInitialLang();
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  setupInteractions();
  renderAll();
}

init();
