import { I18N } from './i18n.js?v=p1-rtc-4';
import { SITE_DATA } from './data.js?v=p1-rtc-4';

const STORAGE_LANG_KEY = 'fr3c_demo_lang';
const SVG_NS = 'http://www.w3.org/2000/svg';

const state = {
  lang: 'zh',
  playingId: null,
  lightboxItem: null,
  playbackRate: 1,
};

const dom = {
  nav: document.getElementById('site-nav'),
  navBrand: document.getElementById('nav-brand'),
  navBrandSub: document.getElementById('nav-brand-sub'),
  navLinks: Array.from(document.querySelectorAll('#nav-links .nav-link')),
  navDemos: document.getElementById('nav-demos'),
  navSim: document.getElementById('nav-sim'),
  langSwitch: document.getElementById('lang-switch'),
  metaDescription: document.getElementById('meta-description'),

  heroTitle: document.getElementById('hero-title'),
  heroLead: document.getElementById('hero-lead'),
  stageStrip: document.getElementById('stage-strip'),
  demoGrid: document.getElementById('demo-grid'),

  simTitle: document.getElementById('sim-title'),
  simLead: document.getElementById('sim-lead'),
  simGrid: document.getElementById('sim-grid'),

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

function renderChrome() {
  const dict = getDict();
  const meta = dict.meta || {};
  const nav = dict.nav || {};
  const hero = dict.hero || {};
  const simSection = dict.simSection || {};
  const footer = dict.footer || {};

  if (meta.title) document.title = meta.title;
  if (meta.description && dom.metaDescription) {
    dom.metaDescription.setAttribute('content', meta.description);
  }

  dom.navBrand.textContent = nav.brand || 'FR3C Embodied';
  dom.navBrandSub.textContent = nav.brandSub || '';
  dom.navDemos.textContent = nav.demos || (state.lang === 'zh' ? '真机与仿真' : 'Real vs. Sim');
  if (dom.navSim) {
    dom.navSim.textContent = nav.sim || (state.lang === 'zh' ? '更多仿真' : 'More Simulation');
  }
  if (nav.langLabel) dom.langSwitch.setAttribute('aria-label', nav.langLabel);

  for (const btn of dom.langSwitch.querySelectorAll('.segmented-btn')) {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  dom.heroTitle.textContent = hero.title || '';
  dom.heroLead.textContent = hero.lead || '';
  if (dom.stageStrip && dict.stageStripLabel) {
    dom.stageStrip.setAttribute('aria-label', dict.stageStripLabel);
  }

  if (dom.simTitle) dom.simTitle.textContent = simSection.title || '';
  if (dom.simLead) dom.simLead.textContent = simSection.lead || '';

  dom.footerSummary.textContent = footer.summary || '';
  dom.footerTop.textContent = footer.backTop || (state.lang === 'zh' ? '回到顶部 ↑' : 'Back to top ↑');
}

function renderStageStrip() {
  if (!dom.stageStrip) return;
  const stages = Array.isArray(SITE_DATA?.stages) ? SITE_DATA.stages : [];
  const frag = document.createDocumentFragment();
  for (const stage of stages) {
    const li = document.createElement('li');
    li.className = stage.shared ? 'stage-item stage-item--shared' : 'stage-item';

    const head = document.createElement('div');
    head.className = 'stage-item-head';

    const code = document.createElement('span');
    code.className = 'stage-code';
    code.textContent = stage.code;

    const title = document.createElement('span');
    title.className = 'stage-title';
    title.textContent = pick(stage.title);

    head.append(code, title);

    const desc = document.createElement('p');
    desc.className = 'stage-desc';
    desc.textContent = pick(stage.summary);

    li.append(head, desc);
    frag.appendChild(li);
  }
  dom.stageStrip.replaceChildren(frag);
}

// Keep one media element across the grid and the dialog, including native play controls.
/** @type {Map<string, {time: number, rate: number}>} */
const bookmarks = new Map();
/** @type {HTMLVideoElement|null} */
let currentVideo = null;
let returnToCard = false;

/** @param {HTMLVideoElement} video @returns {void} */
function startPlayback(video) {
  video.play().catch((error) => {
    // Browser autoplay restrictions still leave the native play control available.
    if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') {
      video.setAttribute('aria-invalid', 'true');
    }
  });
}

/** @param {string} id @returns {HTMLElement|null} */
function cardFor(id) {
  return document.getElementById('demo-' + id);
}

/** @returns {void} */
function clearInline() {
  const card = cardFor(state.playingId);
  if (!card) return;
  card.querySelector('.poster-trigger').hidden = false;
  card.querySelector('.inline-speeds').hidden = true;
  card.querySelector('.demo-summary').hidden = false;
  card.classList.remove('is-playing');
}

/** @param {object} demo @returns {HTMLVideoElement} */
function playerFor(demo) {
  if (currentVideo && currentVideo.dataset.demoId === demo.id) return currentVideo;
  if (currentVideo) {
    const old = currentVideo;
    old.pause();
    bookmarks.set(old.dataset.demoId, {
      time: old.ended ? 0 : old.currentTime,
      rate: old.playbackRate,
    });
    clearInline();
    old.remove();
    old.removeAttribute('src');
    old.load();
  }
  const video = document.createElement('video');
  const mark = bookmarks.get(demo.id);
  state.playingId = demo.id;
  state.playbackRate = mark?.rate ?? 1;
  video.dataset.demoId = demo.id;
  video.poster = demo.poster;
  video.controls = true;
  video.playsInline = true;
  video.defaultPlaybackRate = state.playbackRate;
  video.playbackRate = state.playbackRate;
  video.src = demo.video;
  if (mark?.time) video.currentTime = mark.time;
  video.addEventListener('ratechange', () => {
    if (video !== currentVideo) return;
    state.playbackRate = video.playbackRate;
    updateSpeedButtons();
  });
  video.addEventListener('timeupdate', () => {
    if (state.lightboxItem?.id === demo.id) highlightChapter(demo, video.currentTime);
  });
  currentVideo = video;
  return video;
}

/** @param {object} demo @param {HTMLElement} mediaWrap @returns {void} */
function activateInlinePlayer(demo, mediaWrap) {
  const card = cardFor(demo.id);
  const video = playerFor(demo);
  video.removeAttribute('id');
  video.className = 'demo-video';
  video.setAttribute('aria-label', pick(demo.modelLabel));
  mediaWrap.querySelector('.poster-trigger').hidden = true;
  mediaWrap.appendChild(video);
  video.focus({ preventScroll: true });
  card.classList.add('is-playing');
  card.querySelector('.inline-speeds').hidden = false;
  card.querySelector('.demo-summary').hidden = true;
  updateSpeedButtons();
  startPlayback(video);
}

/** @param {object} demo @param {HTMLElement} mediaWrap @returns {HTMLButtonElement} */
function buildPosterTrigger(demo, mediaWrap) {
  const dict = getDict();
  const playAria = dict.demo?.playAria || (state.lang === 'zh' ? '播放视频' : 'Play video');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'poster-trigger';
  btn.setAttribute('aria-label', playAria + ' · ' + pick(demo.modelLabel));

  const img = document.createElement('img');
  img.className = 'poster-img';
  img.alt = pick(demo.title);
  img.loading = 'eager';
  img.decoding = 'sync';
  img.fetchPriority = 'high';
  img.width = 1280;
  img.height = 720;
  img.src = demo.poster;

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

/** @param {object} demo @param {HTMLElement} container @param {boolean} firstRender @param {boolean} eager @returns {void} */
function upsertDemoCard(demo, container, firstRender, eager = true) {
  const dict = getDict();
  const isCobalt = demo.accent === 'cobalt';
  let card = cardFor(demo.id);
  if (firstRender) {
    card = document.createElement('article');
    card.id = 'demo-' + demo.id;
    card.className = 'demo-card';
    const mediaWrap = document.createElement('div');
    mediaWrap.className = 'demo-media-wrap';
    const trigger = buildPosterTrigger(demo, mediaWrap);
    if (!eager) {
      const img = trigger.querySelector('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.removeAttribute('fetchpriority');
    }
    mediaWrap.appendChild(trigger);

    const body = document.createElement('div');
    body.className = 'demo-body';
    const topRow = document.createElement('div');
    topRow.className = 'demo-top-row';
    const label = document.createElement('h3');
    label.className = isCobalt ? 'demo-model demo-model--cobalt' : 'demo-model';
    const expand = document.createElement('button');
    expand.type = 'button';
    expand.className = isCobalt ? 'demo-expand-btn demo-expand-btn--cobalt' : 'demo-expand-btn';
    expand.setAttribute('aria-haspopup', 'dialog');
    expand.addEventListener('click', () => openLightbox(demo));
    topRow.append(label, expand);

    const summary = document.createElement('p');
    summary.className = 'demo-summary';
    const speeds = dom.lightboxSpeeds.cloneNode(true);
    speeds.removeAttribute('id');
    speeds.classList.add('inline-speeds');
    speeds.hidden = true;
    speeds.addEventListener('click', selectRate);
    body.append(topRow, summary, speeds);
    card.append(mediaWrap, body);
    container.appendChild(card);
  }
  const name = pick(demo.modelLabel);
  card.querySelector('.demo-model').textContent = name;
  card.querySelector('.demo-summary').textContent = pick(demo.summary);
  const expand = card.querySelector('.demo-expand-btn');
  expand.textContent = dict.demo.chaptersBtn;
  expand.setAttribute('aria-label', dict.demo.chaptersBtn + ' · ' + name);
  card.querySelector('.inline-speeds').setAttribute('aria-label', dict.player.speed);
  card.querySelector('.poster-trigger').setAttribute('aria-label', dict.demo.playAria + ' · ' + name);
  card.querySelector('img').alt = name + ' · ' + pick(demo.title);
  card.querySelector('video')?.setAttribute('aria-label', name);
}

/** @returns {void} */
function renderDemos() {
  const firstRender = !dom.demoGrid.childElementCount;
  for (const [index, demo] of SITE_DATA.demos.entries()) {
    const isCobalt = demo.accent === 'cobalt';
    if (index % 2 === 0) {
      let heading = document.getElementById('task-' + demo.id);
      if (firstRender) {
        heading = document.createElement('h2');
        heading.className = 'task-heading' + (isCobalt ? ' task-heading--cobalt' : '');
        heading.id = 'task-' + demo.id;
        const code = document.createElement('span');
        code.textContent = isCobalt ? 'P1' : 'P1–P4';
        heading.append(code, document.createElement('span'));
        dom.demoGrid.appendChild(heading);
      }
      heading.lastElementChild.textContent = pick(demo.title);
    }
    upsertDemoCard(demo, dom.demoGrid, firstRender, true);
  }
}

/** @returns {void} */
function renderSimGallery() {
  if (!dom.simGrid) return;
  const items = Array.isArray(SITE_DATA?.simGallery) ? SITE_DATA.simGallery : [];
  const firstRender = !dom.simGrid.childElementCount;
  for (const item of items) {
    upsertDemoCard(item, dom.simGrid, firstRender, false);
  }
}

/** @param {MouseEvent} event @returns {void} */
function selectRate(event) {
  const button = event.target.closest('button[data-rate]');
  if (!button || !currentVideo) return;
  state.playbackRate = Number(button.dataset.rate);
  currentVideo.defaultPlaybackRate = state.playbackRate;
  currentVideo.playbackRate = state.playbackRate;
  updateSpeedButtons();
}

/** @returns {void} */
function updateSpeedButtons() {
  const player = getDict().player;
  const inline = cardFor(state.playingId)?.querySelector('.inline-speeds');
  for (const group of [inline, dom.lightboxSpeeds]) {
    if (!group) continue;
    group.setAttribute('aria-label', player.speed);
    for (const btn of group.querySelectorAll('[data-rate]')) {
      const active = Number(btn.dataset.rate) === state.playbackRate;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
  }
  dom.lightboxPlaybackNote.textContent = state.playbackRate === 1
    ? player.realTime : state.playbackRate + '× · ' + player.fastForward;
}

/** @param {object} item @param {number} time @returns {void} */
function highlightChapter(item, time) {
  const index = item.chapters.reduce((active, ch, i) => time + 0.00001 >= ch.sec ? i : active, 0);
  dom.lightboxChapters.querySelectorAll('button').forEach((b, i) => {
    b.classList.toggle('is-active', i === index);
    b.setAttribute('aria-pressed', String(i === index));
  });
}

/** @param {object} item @param {boolean} [resetRate] @returns {void} */
function renderLightboxContent(item, resetRate = true) {
  const dict = getDict();
  const playerDict = dict.player || {};
  if (resetRate) state.playbackRate = 1;

  dom.lightboxTitle.textContent = pick(item.title);
  dom.lightboxMeta.textContent = [pick(item.modelLabel), item.duration].filter(Boolean).join(' · ');
  dom.lightboxClose.setAttribute('aria-label', playerDict.close || 'Close');
  dom.lightboxSpeedLabel.textContent = playerDict.speed || 'Speed';
  dom.lightboxChaptersLabel.textContent = playerDict.chapters || 'Chapters';

  const videoEl = playerFor(item);
  videoEl.id = 'lightbox-video';
  videoEl.className = 'lightbox-video';
  videoEl.setAttribute('aria-label', pick(item.modelLabel));
  if (videoEl.parentElement !== dom.lightboxStage) dom.lightboxStage.appendChild(videoEl);
  updateSpeedButtons();
  dom.lightboxChapters.replaceChildren();
  for (const chapter of item.chapters) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chapter-btn';
    const time = document.createElement('span');
    time.className = 'chapter-time';
    time.textContent = chapter.time;
    const label = document.createElement('span');
    label.textContent = pick(chapter.label);
    btn.append(time, label);
    btn.addEventListener('click', () => {
      videoEl.currentTime = chapter.sec;
      highlightChapter(item, chapter.sec);
      startPlayback(videoEl);
    });
    dom.lightboxChapters.appendChild(btn);
  }
  highlightChapter(item, videoEl.currentTime);
}

/** @param {object} item @returns {void} */
function openLightbox(item) {
  const card = cardFor(item.id);
  returnToCard = Boolean(card?.contains(currentVideo));
  state.lightboxItem = item;
  if (returnToCard) clearInline();
  renderLightboxContent(item, false);
  if (!dom.lightbox.open) dom.lightbox.showModal();
  dom.lightbox.querySelector('.lightbox-shell').scrollTop = 0;
  startPlayback(currentVideo);
}

/** @returns {void} */
function closeLightbox() {
  const item = state.lightboxItem;
  if (!item) return;
  const video = currentVideo;
  video.pause();
  if (returnToCard) {
    const card = cardFor(item.id);
    video.removeAttribute('id');
    video.className = 'demo-video';
    card.querySelector('.poster-trigger').hidden = true;
    card.querySelector('.demo-media-wrap').appendChild(video);
    card.querySelector('.demo-summary').hidden = true;
    card.querySelector('.inline-speeds').hidden = false;
    card.classList.add('is-playing');
  } else {
    bookmarks.set(item.id, { time: video.ended ? 0 : video.currentTime, rate: video.playbackRate });
    video.remove();
    video.removeAttribute('src');
    video.load();
    currentVideo = null;
    state.playingId = null;
  }
  state.lightboxItem = null;
  dom.lightbox.close();
}

function renderAll() {
  renderChrome();
  renderStageStrip();
  renderDemos();
  renderSimGallery();
}

function setupInteractions() {
  const onScroll = () => {
    dom.nav.classList.toggle('is-scrolled', window.scrollY > 8);
    const simEl = document.getElementById('sim');
    if (!simEl) return;
    const simTop = simEl.getBoundingClientRect().top;
    const activeId = simTop <= 140 ? 'sim' : 'top';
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

  dom.lightboxSpeeds.addEventListener('click', selectRate);
}

function init() {
  state.lang = resolveInitialLang();
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  setupInteractions();
  renderAll();
}

init();
