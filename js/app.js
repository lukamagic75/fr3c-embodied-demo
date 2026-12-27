import { I18N } from './i18n.js';
import { SITE_DATA } from './data.js';

const STORAGE_LANG_KEY = 'fr3c_demo_lang';
const SVG_NS = 'http://www.w3.org/2000/svg';

const state = {
  lang: 'zh',
  demoFilter: 'all',
  trackKey: 'rua',
  activeStepIndex: 0,
  resultTab: 'rtc',
  videoStatus: new Map(),
  lightboxItem: null,
  playbackRate: 1,
};

const dom = {
  nav: document.getElementById('site-nav'),
  navBrand: document.getElementById('nav-brand'),
  navBrandSub: document.getElementById('nav-brand-sub'),
  navLinks: Array.from(document.querySelectorAll('#nav-links .nav-link')),
  navOverview: document.getElementById('nav-overview'),
  navDemos: document.getElementById('nav-demos'),
  navTracks: document.getElementById('nav-tracks'),
  navResults: document.getElementById('nav-results'),
  navArchive: document.getElementById('nav-archive'),
  langSwitch: document.getElementById('lang-switch'),
  metaDescription: document.getElementById('meta-description'),

  heroTitle: document.getElementById('hero-title'),
  heroLead: document.getElementById('hero-lead'),
  heroCta: document.getElementById('hero-cta'),
  heroMosaic: document.getElementById('hero-mosaic'),

  metricsGrid: document.getElementById('metrics-grid'),

  demosTitle: document.getElementById('demos-title'),
  demosLead: document.getElementById('demos-lead'),
  demoFilters: document.getElementById('demo-filters'),
  demoGrid: document.getElementById('demo-grid'),

  tracksTitle: document.getElementById('tracks-title'),
  tracksLead: document.getElementById('tracks-lead'),
  trackTabs: document.getElementById('track-tabs'),
  trackIntro: document.getElementById('track-intro'),
  archStage: document.getElementById('arch-stage'),
  archCanvas: document.getElementById('arch-canvas'),
  archCaption: document.getElementById('arch-caption'),
  stepList: document.getElementById('step-list'),

  resultsTitle: document.getElementById('results-title'),
  resultsLead: document.getElementById('results-lead'),
  resultTabs: document.getElementById('result-tabs'),
  resultTableWrap: document.getElementById('result-table-wrap'),
  resultFootnote: document.getElementById('result-footnote'),

  archiveTitle: document.getElementById('archive-title'),
  archiveLead: document.getElementById('archive-lead'),
  archiveTableWrap: document.getElementById('archive-table-wrap'),
  archiveNote: document.getElementById('archive-note'),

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
    if (value[state.lang] !== undefined && value[state.lang] !== null) {
      return String(value[state.lang]);
    }
    if (value.zh !== undefined && value.zh !== null) return String(value.zh);
    if (value.en !== undefined && value.en !== null) return String(value.en);
  }
  return fallback;
}

function resolveInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'zh' || paramLang === 'en') {
      return paramLang;
    }
  } catch {
    // Ignore malformed query string.
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'zh' || saved === 'en') {
      return saved;
    }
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
    // Storage may be unavailable in private mode.
  }

  if (syncUrl && window.history && typeof window.history.replaceState === 'function') {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore file:// or restricted history origins.
    }
  }

  renderAll();
  if (dom.lightbox.open && state.lightboxItem) {
    renderLightboxContent(state.lightboxItem, false);
  }
}

async function probeVideoUrl(url) {
  if (!url) return false;
  if (state.videoStatus.has(url)) {
    return state.videoStatus.get(url);
  }
  try {
    const response = await fetch(url, { method: 'HEAD', cache: 'no-store' });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const ok = response.ok && !contentType.includes('text/html');
    state.videoStatus.set(url, ok);
    return ok;
  } catch {
    state.videoStatus.set(url, false);
    return false;
  }
}

async function probeAllVideos() {
  const urls = new Set();
  const demos = Array.isArray(SITE_DATA?.demos) ? SITE_DATA.demos : [];
  const archive = Array.isArray(SITE_DATA?.archive) ? SITE_DATA.archive : [];

  for (const item of demos) {
    if (item?.video) urls.add(item.video);
  }
  for (const item of archive) {
    if (item?.video) urls.add(item.video);
  }

  if (urls.size === 0) return;

  await Promise.all(Array.from(urls).map((url) => probeVideoUrl(url)));
  renderHeroMosaic();
  renderDemos();
  renderArchive();
  if (dom.lightbox.open && state.lightboxItem) {
    renderLightboxContent(state.lightboxItem, false);
  }
}

function isVideoReady(url) {
  return Boolean(url && state.videoStatus.get(url) === true);
}

function createPlayIcon(size = 14) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4.5 3.1L12.7 8L4.5 12.9V3.1Z');
  path.setAttribute('fill', 'currentColor');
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
  dom.navOverview.textContent = nav.overview || (state.lang === 'zh' ? '概览' : 'Overview');
  dom.navDemos.textContent = nav.demos || (state.lang === 'zh' ? '演示' : 'Demos');
  dom.navTracks.textContent = nav.tracks || (state.lang === 'zh' ? '路线' : 'Tracks');
  dom.navResults.textContent = nav.results || (state.lang === 'zh' ? '实测' : 'Results');
  dom.navArchive.textContent = nav.archive || (state.lang === 'zh' ? '归档' : 'Archive');
  if (nav.langLabel) {
    dom.langSwitch.setAttribute('aria-label', nav.langLabel);
  }

  const langButtons = dom.langSwitch.querySelectorAll('.segmented-btn');
  for (const btn of langButtons) {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  }

  const heroTitleText = hero.title || '';
  dom.heroTitle.textContent = state.lang === 'en'
    ? heroTitleText.replace(/([A-Za-z])-([A-Za-z])/g, '$1\u2011$2')
    : heroTitleText;
  dom.heroLead.textContent = hero.lead || '';
  dom.heroCta.textContent = hero.ctaPrimary || (state.lang === 'zh' ? '浏览实测演示' : 'Explore demos');
  dom.heroCta.setAttribute('href', hero.scrollTarget || '#demos');

  dom.footerSummary.textContent = footer.summary || '';
  dom.footerTop.textContent = footer.backTop || (state.lang === 'zh' ? '回到顶部 ↑' : 'Back to top ↑');
}

function renderHeroMosaic() {
  const demos = Array.isArray(SITE_DATA?.demos) ? SITE_DATA.demos.slice(0, 4) : [];
  dom.heroMosaic.replaceChildren();

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (const demo of demos) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'mosaic-tile';
    tile.setAttribute('aria-label', pick(demo.title));

    const mediaFrame = document.createElement('span');
    mediaFrame.className = 'mosaic-media-frame';

    if (isVideoReady(demo.video) && !reduceMotion) {
      const video = document.createElement('video');
      video.className = 'mosaic-media';
      video.src = demo.video;
      if (demo.poster) video.poster = demo.poster;
      video.muted = true;
      video.loop = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = 'metadata';
      mediaFrame.appendChild(video);
    } else if (demo.poster) {
      const img = document.createElement('img');
      img.className = 'mosaic-media';
      img.src = demo.poster;
      img.alt = pick(demo.title);
      img.loading = 'eager';
      mediaFrame.appendChild(img);
    }

    tile.appendChild(mediaFrame);

    const caption = document.createElement('span');
    caption.className = 'mosaic-caption';

    const textWrap = document.createElement('span');
    textWrap.className = 'mosaic-caption-text';

    const title = document.createElement('span');
    title.className = 'mosaic-title';
    title.textContent = pick(demo.title);

    const meta = document.createElement('span');
    meta.className = 'mosaic-meta';
    const metaParts = [pick(demo.trackLabel), pick(demo.statusLabel)].filter(Boolean);
    meta.textContent = metaParts.join(' · ');

    textWrap.append(title, meta);

    const play = document.createElement('span');
    play.className = 'mosaic-play';
    play.appendChild(createPlayIcon(14));

    caption.append(textWrap, play);
    tile.appendChild(caption);

    tile.addEventListener('click', () => {
      openLightbox(demo);
    });

    dom.heroMosaic.appendChild(tile);
  }
}

function renderMetrics() {
  const metrics = Array.isArray(SITE_DATA?.metrics) ? SITE_DATA.metrics : [];
  dom.metricsGrid.replaceChildren();

  for (const item of metrics) {
    const block = document.createElement('div');
    block.className = 'metric-item';

    const value = document.createElement('p');
    value.className = 'metric-value';
    value.textContent = pick(item.value);

    const label = document.createElement('p');
    label.className = 'metric-label';
    label.textContent = pick(item.label);

    const caption = document.createElement('p');
    caption.className = 'metric-caption';
    caption.textContent = pick(item.caption);

    block.append(value, label, caption);
    dom.metricsGrid.appendChild(block);
  }
}

function renderDemos() {
  const dict = getDict();
  const sec = dict.sections?.demos || {};
  const archiveDict = dict.sections?.archive || {};
  const filters = sec.filters || {};

  dom.demosTitle.textContent = sec.title || '';
  dom.demosLead.textContent = sec.lead || '';

  const filterKeys = ['all', 'rua', 'pi05', 'sim'];
  dom.demoFilters.replaceChildren();
  for (const key of filterKeys) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'segmented-btn';
    btn.setAttribute('role', 'tab');
    const active = state.demoFilter === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    btn.textContent = filters[key] || key;
    btn.addEventListener('click', () => {
      state.demoFilter = key;
      renderDemos();
    });
    dom.demoFilters.appendChild(btn);
  }

  const allDemos = Array.isArray(SITE_DATA?.demos) ? SITE_DATA.demos : [];
  const filtered = state.demoFilter === 'all'
    ? allDemos
    : allDemos.filter((d) => d.category === state.demoFilter);

  dom.demoGrid.classList.toggle('single', filtered.length === 1);
  dom.demoGrid.replaceChildren();

  const openText = archiveDict.openPlayer || (state.lang === 'zh' ? '打开播放器' : 'Open player');
  const previewHint = state.lang === 'zh' ? '点击查看槽位与播放' : 'Click to inspect slot and play';
  const playerDict = dict.player || {};

  for (const demo of filtered) {
    const isCobalt = demo.category === 'pi05' || demo.category === 'sim';
    const card = document.createElement('article');
    card.className = 'demo-card';
    card.id = `demo-${demo.id}`;

    const mediaWrap = document.createElement('div');
    mediaWrap.className = 'demo-media-wrap';

    if (isVideoReady(demo.video)) {
      const video = document.createElement('video');
      video.src = demo.video;
      if (demo.poster) video.poster = demo.poster;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      mediaWrap.appendChild(video);
    } else {
      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'demo-media-trigger';
      trigger.setAttribute('aria-label', `${pick(demo.title)} (${openText})`);

      if (demo.poster) {
        const img = document.createElement('img');
        img.src = demo.poster;
        img.alt = pick(demo.title);
        img.loading = 'lazy';
        trigger.appendChild(img);
      }

      const scrim = document.createElement('span');
      scrim.className = 'demo-media-scrim';

      const action = document.createElement('span');
      action.className = 'demo-media-action';
      action.appendChild(createPlayIcon(13));

      const actionLabel = document.createElement('span');
      actionLabel.textContent = previewHint;
      action.appendChild(actionLabel);

      scrim.appendChild(action);
      trigger.appendChild(scrim);
      trigger.addEventListener('click', () => openLightbox(demo));
      mediaWrap.appendChild(trigger);
    }

    const body = document.createElement('div');
    body.className = 'demo-body';

    const metaLine = document.createElement('div');
    metaLine.className = 'demo-meta-line';

    const trackSpan = document.createElement('span');
    trackSpan.className = isCobalt ? 'demo-track-name demo-track-name--cobalt' : 'demo-track-name';
    trackSpan.textContent = pick(demo.trackLabel);
    metaLine.appendChild(trackSpan);

    const platformText = pick(demo.platform);
    if (platformText) {
      const sep = document.createElement('span');
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      const platformSpan = document.createElement('span');
      platformSpan.textContent = platformText;
      metaLine.append(sep, platformSpan);
    }

    const fallbackStatus = demo.statusType ? playerDict[`${demo.statusType}Badge`] : '';
    const statusText = pick(demo.statusLabel, fallbackStatus || '');
    if (statusText) {
      const sep2 = document.createElement('span');
      sep2.setAttribute('aria-hidden', 'true');
      sep2.textContent = '·';
      const statusSpan = document.createElement('span');
      statusSpan.className = 'demo-status-text';
      if (demo.statusType === 'real') statusSpan.classList.add('demo-status-text--real');
      if (demo.statusType === 'sim') statusSpan.classList.add('demo-status-text--sim');
      statusSpan.textContent = statusText;
      metaLine.append(sep2, statusSpan);
    }

    const title = document.createElement('h3');
    title.className = 'demo-title';
    title.textContent = pick(demo.title);

    const summary = document.createElement('p');
    summary.className = 'demo-summary';
    summary.textContent = pick(demo.summary);

    body.append(metaLine, title, summary);

    if (Array.isArray(demo.metricsInline) && demo.metricsInline.length > 0) {
      const metricList = document.createElement('ul');
      metricList.className = 'demo-inline-metrics';
      for (const m of demo.metricsInline) {
        const li = document.createElement('li');
        li.textContent = pick(m);
        metricList.appendChild(li);
      }
      body.appendChild(metricList);
    }

    const foot = document.createElement('div');
    foot.className = 'demo-foot';

    const dur = document.createElement('span');
    dur.className = 'demo-duration';
    dur.textContent = pick(demo.durationLabel);

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = isCobalt ? 'btn-secondary btn-secondary--cobalt' : 'btn-secondary';
    openBtn.appendChild(createPlayIcon(12));
    const btnText = document.createElement('span');
    btnText.textContent = openText;
    openBtn.appendChild(btnText);
    openBtn.addEventListener('click', () => openLightbox(demo));

    foot.append(dur, openBtn);
    body.appendChild(foot);

    card.append(mediaWrap, body);
    dom.demoGrid.appendChild(card);
  }
}

function visualWidth(str) {
  let width = 0;
  for (const ch of String(str || '')) {
    width += /[\u2e80-\uffff]/.test(ch) ? 1.72 : 1;
  }
  return width;
}

function wrapSvgLines(text, maxUnits) {
  const clean = String(text || '').trim();
  if (!clean) return [''];
  if (visualWidth(clean) <= maxUnits) return [clean];

  const tokens = clean.match(/[^\s]+|\s+/g) || [clean];
  const lines = [];
  let current = '';

  for (const token of tokens) {
    if (/^\s+$/.test(token)) {
      if (current && visualWidth(current + ' ') <= maxUnits) {
        current += ' ';
      }
      continue;
    }

    if (visualWidth(current + token) <= maxUnits) {
      current += token;
    } else if (!current) {
      let chunk = '';
      for (const ch of token) {
        if (visualWidth(chunk + ch) > maxUnits && chunk) {
          lines.push(chunk.trim());
          chunk = ch;
        } else {
          chunk += ch;
        }
      }
      current = chunk;
    } else {
      lines.push(current.trim());
      current = token;
    }
  }

  if (current.trim()) lines.push(current.trim());
  if (lines.length <= 2) return lines;

  let second = lines.slice(1).join(' ');
  while (visualWidth(second) > maxUnits - 1 && second.length > 1) {
    second = second.slice(0, -1);
  }
  return [lines[0], `${second.trim()}…`];
}

function buildTrackDiagramSvg(trackKey, trackData, activeIndex) {
  const isPi05 = trackKey === 'pi05';
  const accent = isPi05 ? '#2d5f9a' : '#3c7281';
  const accentFill = isPi05 ? 'rgba(45, 95, 154, 0.09)' : 'rgba(60, 114, 129, 0.09)';
  const steps = Array.isArray(trackData?.steps) ? trackData.steps : [];
  const rawNodes = Array.isArray(trackData?.diagramNodes) && trackData.diagramNodes.length >= 4
    ? trackData.diagramNodes
    : steps;

  const nodes = [0, 1, 2, 3].map((idx) => {
    const raw = rawNodes[idx] || steps[idx] || {};
    const stepIdx = Number.isInteger(raw.stepIndex) ? raw.stepIndex : idx;
    const step = steps[stepIdx] || steps[idx] || {};
    const titleText = pick(raw.label || raw.title || raw.name || step.title, '');
    const subText = pick(raw.sublabel || raw.subtitle || raw.sub || raw.desc || raw.detail || step.detail, '');
    const metricText = pick(raw.metric || raw.rate || raw.tag || step.metric, '');
    return { idx, stepIdx, titleText, subText, metricText };
  });

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 720 428');
  svg.setAttribute('class', 'arch-svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', pick(trackData?.title, 'Architecture diagram'));

  const defs = document.createElementNS(SVG_NS, 'defs');

  const makeMarker = (id, color) => {
    const marker = document.createElementNS(SVG_NS, 'marker');
    marker.setAttribute('id', id);
    marker.setAttribute('viewBox', '0 0 10 10');
    marker.setAttribute('refX', '8.5');
    marker.setAttribute('refY', '5');
    marker.setAttribute('markerWidth', '7');
    marker.setAttribute('markerHeight', '7');
    marker.setAttribute('orient', 'auto-start-reverse');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M 1 1.5 L 9 5 L 1 8.5 z');
    path.setAttribute('fill', color);
    marker.appendChild(path);
    return marker;
  };

  defs.append(
    makeMarker('arrow-muted', '#9d9da6'),
    makeMarker('arrow-active', accent),
  );
  svg.appendChild(defs);

  // Clean architectural dot grid in background
  const gridGroup = document.createElementNS(SVG_NS, 'g');
  gridGroup.setAttribute('opacity', '0.45');
  for (let gx = 24; gx <= 696; gx += 32) {
    for (let gy = 24; gy <= 404; gy += 32) {
      const dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('cx', String(gx));
      dot.setAttribute('cy', String(gy));
      dot.setAttribute('r', '1');
      dot.setAttribute('fill', '#d4d4dc');
      gridGroup.appendChild(dot);
    }
  }
  svg.appendChild(gridGroup);

  // Clockwise 4-node closed-loop coordinates
  const boxes = [
    { x: 24, y: 28, w: 308, h: 132 },   // 0: Top-Left
    { x: 388, y: 28, w: 308, h: 132 },  // 1: Top-Right
    { x: 388, y: 266, w: 308, h: 132 }, // 2: Bottom-Right
    { x: 24, y: 266, w: 308, h: 132 },  // 3: Bottom-Left
  ];

  // Directed edges between the 4 stages (0->1, 1->2, 2->3, 3->0 closed-loop)
  // Vertical edges sit near the outer edges of the nodes (x=64, x=656), clear of the center bus (x=96..624).
  const edges = [
    { from: 0, to: 1, d: 'M 332 94 L 380 94', dashed: false },
    { from: 1, to: 2, d: 'M 656 160 L 656 258', dashed: false },
    { from: 2, to: 3, d: 'M 388 332 L 340 332', dashed: false },
    { from: 3, to: 0, d: 'M 64 266 L 64 168', dashed: true },
  ];

  for (const edge of edges) {
    const isActiveEdge = edge.from === activeIndex || edge.to === activeIndex;
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', edge.d);
    path.setAttribute('fill', 'none');
    path.setAttribute('class', 'arch-edge');
    path.setAttribute('stroke', isActiveEdge ? accent : '#b6b6c2');
    path.setAttribute('stroke-width', isActiveEdge ? '2.5' : '1.75');
    if (edge.dashed) {
      path.setAttribute('stroke-dasharray', '6 5');
    }
    path.setAttribute('marker-end', isActiveEdge ? 'url(#arrow-active)' : 'url(#arrow-muted)');
    svg.appendChild(path);
  }

  // Center bus annotation between top and bottom rows (x=96..624, 32px clear of vertical edges)
  const busRect = document.createElementNS(SVG_NS, 'rect');
  busRect.setAttribute('x', '96');
  busRect.setAttribute('y', '192');
  busRect.setAttribute('width', '528');
  busRect.setAttribute('height', '42');
  busRect.setAttribute('rx', '12');
  busRect.setAttribute('fill', '#ffffff');
  busRect.setAttribute('stroke', '#e6e6eb');
  busRect.setAttribute('stroke-width', '1');
  svg.appendChild(busRect);

  const busLabel = document.createElementNS(SVG_NS, 'text');
  busLabel.setAttribute('x', '360');
  busLabel.setAttribute('y', '218');
  busLabel.setAttribute('text-anchor', 'middle');
  busLabel.setAttribute('font-size', '14');
  busLabel.setAttribute('font-weight', '600');
  busLabel.setAttribute('fill', '#5a5a60');
  busLabel.setAttribute('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace');
  busLabel.textContent = isPi05
    ? (state.lang === 'zh' ? '25 Hz 感知 → 164.6 ms CUDA Graph → 125 Hz 伺服' : '25 Hz Obs → 164.6 ms CUDA Graph → 125 Hz Servo')
    : (state.lang === 'zh' ? '手眼标定 · RGB-D 位姿 · MoveJ/MoveL · 4/4 全通' : 'Hand-Eye · RGB-D Pose · MoveJ/MoveL · 4/4 Pass');
  svg.appendChild(busLabel);

  // Render interactive nodes
  nodes.forEach((node, idx) => {
    const box = boxes[idx];
    const isActive = node.stepIdx === activeIndex;

    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'arch-node');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-pressed', String(isActive));
    g.setAttribute('aria-label', node.titleText);

    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('class', 'arch-node-rect');
    rect.setAttribute('x', String(box.x));
    rect.setAttribute('y', String(box.y));
    rect.setAttribute('width', String(box.w));
    rect.setAttribute('height', String(box.h));
    rect.setAttribute('rx', '16');
    rect.setAttribute('fill', isActive ? accentFill : '#ffffff');
    rect.setAttribute('stroke', isActive ? accent : '#dcdce4');
    rect.setAttribute('stroke-width', isActive ? '2.25' : '1.25');
    g.appendChild(rect);

    if (node.metricText) {
      const metricEl = document.createElementNS(SVG_NS, 'text');
      metricEl.setAttribute('x', String(box.x + 18));
      metricEl.setAttribute('y', String(box.y + 30));
      metricEl.setAttribute('font-size', '14');
      metricEl.setAttribute('font-weight', '600');
      metricEl.setAttribute('fill', isActive ? accent : '#5a5a60');
      metricEl.setAttribute('font-family', 'ui-monospace, SFMono-Regular, Menlo, monospace');
      metricEl.textContent = node.metricText;
      g.appendChild(metricEl);
    }

    const titleLines = wrapSvgLines(node.titleText, 27);
    const titleStartY = box.y + (node.metricText ? 58 : 44);
    const titleEl = document.createElementNS(SVG_NS, 'text');
    titleEl.setAttribute('x', String(box.x + 18));
    titleEl.setAttribute('y', String(titleStartY));
    titleEl.setAttribute('font-size', '16');
    titleEl.setAttribute('font-weight', '700');
    titleEl.setAttribute('fill', '#1d1d1f');

    titleLines.forEach((line, lineIdx) => {
      const tspan = document.createElementNS(SVG_NS, 'tspan');
      tspan.setAttribute('x', String(box.x + 18));
      tspan.setAttribute('dy', lineIdx === 0 ? '0' : '21');
      tspan.textContent = line;
      titleEl.appendChild(tspan);
    });
    g.appendChild(titleEl);

    const subLines = wrapSvgLines(node.subText, 33);
    const subStartY = titleStartY + titleLines.length * 21 + 5;
    const subEl = document.createElementNS(SVG_NS, 'text');
    subEl.setAttribute('x', String(box.x + 18));
    subEl.setAttribute('y', String(Math.min(subStartY, box.y + box.h - 26)));
    subEl.setAttribute('font-size', '14');
    subEl.setAttribute('font-weight', '400');
    subEl.setAttribute('fill', '#5a5a60');

    subLines.forEach((line, lineIdx) => {
      const tspan = document.createElementNS(SVG_NS, 'tspan');
      tspan.setAttribute('x', String(box.x + 18));
      tspan.setAttribute('dy', lineIdx === 0 ? '0' : '18');
      tspan.textContent = line;
      subEl.appendChild(tspan);
    });
    g.appendChild(subEl);

    const selectNode = () => {
      if (state.activeStepIndex !== node.stepIdx) {
        state.activeStepIndex = node.stepIdx;
        renderTracks();
      }
    };

    g.addEventListener('click', selectNode);
    g.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectNode();
      }
    });

    svg.appendChild(g);
  });

  return svg;
}

function renderTracks() {
  const dict = getDict();
  const sec = dict.sections?.tracks || {};
  const tabs = sec.tabs || {};
  const tracksObj = SITE_DATA?.tracks || {};

  dom.tracksTitle.textContent = sec.title || '';
  dom.tracksLead.textContent = sec.lead || '';

  const trackKeys = ['rua', 'pi05'];
  dom.trackTabs.replaceChildren();
  for (const key of trackKeys) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'segmented-btn';
    btn.setAttribute('role', 'tab');
    const active = state.trackKey === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    btn.textContent = tabs[key] || key;
    btn.addEventListener('click', () => {
      state.trackKey = key;
      state.activeStepIndex = 0;
      renderTracks();
    });
    dom.trackTabs.appendChild(btn);
  }

  const currentTrack = tracksObj[state.trackKey] || {};
  const steps = Array.isArray(currentTrack.steps) ? currentTrack.steps : [];
  if (state.activeStepIndex >= steps.length) {
    state.activeStepIndex = 0;
  }

  dom.trackIntro.replaceChildren();
  const introTitle = document.createElement('h3');
  introTitle.className = 'track-intro-title';
  introTitle.textContent = pick(currentTrack.title);
  const introSummary = document.createElement('p');
  introSummary.className = 'track-intro-summary';
  introSummary.textContent = pick(currentTrack.summary);
  dom.trackIntro.append(introTitle, introSummary);

  dom.archStage.setAttribute('data-track', state.trackKey);
  dom.archCanvas.replaceChildren(buildTrackDiagramSvg(state.trackKey, currentTrack, state.activeStepIndex));

  const activeStep = steps[state.activeStepIndex] || {};
  dom.archCaption.replaceChildren();
  const capText = document.createElement('span');
  capText.textContent = pick(activeStep.detail);
  const capMetric = document.createElement('span');
  capMetric.className = 'arch-caption-metric';
  capMetric.textContent = pick(activeStep.metric);
  dom.archCaption.append(capText, capMetric);

  dom.stepList.replaceChildren();
  steps.forEach((step, idx) => {
    const active = idx === state.activeStepIndex;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'step-item';
    item.dataset.track = state.trackKey;
    item.classList.toggle('is-active', active);
    item.setAttribute('role', 'tab');
    item.setAttribute('aria-selected', String(active));

    const head = document.createElement('div');
    head.className = 'step-item-head';

    const title = document.createElement('span');
    title.className = 'step-item-title';
    title.textContent = pick(step.title);

    const metric = document.createElement('span');
    metric.className = 'step-item-metric';
    metric.textContent = pick(step.metric);

    head.append(title, metric);

    const detail = document.createElement('p');
    detail.className = 'step-item-detail';
    detail.textContent = pick(step.detail);

    item.append(head, detail);
    item.addEventListener('click', () => {
      state.activeStepIndex = idx;
      renderTracks();
    });

    dom.stepList.appendChild(item);
  });
}

function looksNumeric(text) {
  const clean = String(text || '').trim();
  if (!clean) return false;
  if (clean === '-') return true;
  return /^[+(\-]?\d[\d.,\s/%°×xmsHzkMGs→←·+()²\-]*$/.test(clean);
}

function normalizeTableHeaders(headers) {
  if (!headers) return [];
  if (Array.isArray(headers)) {
    return headers.map((h) => pick(h));
  }
  if (typeof headers === 'object') {
    const localized = headers[state.lang] || headers.zh || headers.en;
    if (Array.isArray(localized)) return localized.map((h) => pick(h));
  }
  return [];
}

function normalizeTableRow(row) {
  if (Array.isArray(row)) {
    return { cells: row.map((c) => pick(c)), highlight: false };
  }
  if (row && typeof row === 'object') {
    const rawCells = row.cells || row.values || row.cols || row[state.lang] || [];
    const list = Array.isArray(rawCells)
      ? rawCells
      : (rawCells && typeof rawCells === 'object' ? (rawCells[state.lang] || rawCells.zh || rawCells.en || []) : []);
    return {
      cells: Array.isArray(list) ? list.map((c) => pick(c)) : [],
      highlight: Boolean(row.highlight),
    };
  }
  return { cells: [], highlight: false };
}

function renderResults() {
  const dict = getDict();
  const sec = dict.sections?.results || {};
  const tabs = sec.tabs || {};
  const tablesObj = SITE_DATA?.tables || {};

  dom.resultsTitle.textContent = sec.title || '';
  dom.resultsLead.textContent = sec.lead || '';

  const tabKeys = ['rtc', 'rua', 'hardware'];
  dom.resultTabs.replaceChildren();
  for (const key of tabKeys) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'segmented-btn';
    btn.setAttribute('role', 'tab');
    const active = state.resultTab === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
    btn.textContent = tabs[key] || key;
    btn.addEventListener('click', () => {
      state.resultTab = key;
      renderResults();
    });
    dom.resultTabs.appendChild(btn);
  }

  const tableData = tablesObj[state.resultTab] || {};
  const headers = normalizeTableHeaders(tableData.headers);
  const rawRows = Array.isArray(tableData.rows) ? tableData.rows : [];
  const rows = rawRows.map(normalizeTableRow);

  // Detect numeric columns (skip col 0 which is label/method)
  const numericCols = headers.map((_, colIdx) => {
    if (colIdx === 0 || rows.length === 0) return false;
    let numericCount = 0;
    for (const r of rows) {
      if (looksNumeric(r.cells[colIdx])) numericCount += 1;
    }
    return numericCount >= Math.ceil(rows.length * 0.6);
  });

  const table = document.createElement('table');
  table.className = 'data-table';

  const captionText = pick(tableData.caption);
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  headers.forEach((hText, colIdx) => {
    const th = document.createElement('th');
    th.scope = 'col';
    if (numericCols[colIdx]) th.className = 'is-num';
    th.textContent = hText;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (const row of rows) {
    const tr = document.createElement('tr');
    if (row.highlight) tr.className = 'is-highlight';
    row.cells.forEach((cellText, colIdx) => {
      const td = document.createElement('td');
      if (numericCols[colIdx]) td.className = 'is-num';
      td.textContent = cellText;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);

  const scrollBox = document.createElement('div');
  scrollBox.className = 'table-scroll';
  scrollBox.appendChild(table);

  dom.resultTableWrap.replaceChildren();
  if (captionText) {
    const headBar = document.createElement('div');
    headBar.className = 'table-head';
    headBar.textContent = captionText;
    dom.resultTableWrap.appendChild(headBar);
  }
  dom.resultTableWrap.appendChild(scrollBox);
  dom.resultFootnote.textContent = pick(tableData.footnote);
}

function renderArchive() {
  const dict = getDict();
  const sec = dict.sections?.archive || {};
  const items = Array.isArray(SITE_DATA?.archive) ? SITE_DATA.archive : [];

  dom.archiveTitle.textContent = sec.title || '';
  dom.archiveLead.textContent = sec.lead || '';
  dom.archiveNote.textContent = sec.note || sec.dropHint || '';

  let cols;
  if (Array.isArray(sec.cols) && sec.cols.length >= 5) {
    cols = sec.cols;
  } else if (sec.cols && typeof sec.cols === 'object') {
    cols = [sec.cols.rec, sec.cols.track, sec.cols.platform, sec.cols.duration, sec.cols.status, sec.cols.action].filter(Boolean);
  } else {
    cols = state.lang === 'zh'
      ? ['录像条目', '技术路线', '平台', '时长', '状态与操作']
      : ['Recording', 'Track', 'Platform', 'Duration', 'Status & action'];
  }

  const openText = sec.openPlayer || (state.lang === 'zh' ? '打开播放器' : 'Open player');
  const readyLabel = sec.videoReady || (state.lang === 'zh' ? '已就位' : 'Ready');
  const pendingLabel = sec.videoPending || (state.lang === 'zh' ? '待投放' : 'Slot ready');

  const table = document.createElement('table');
  table.className = 'data-table archive-table';

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  cols.forEach((colLabel, idx) => {
    const th = document.createElement('th');
    th.scope = 'col';
    if (idx === cols.length - 1) th.className = 'archive-action-cell';
    th.textContent = pick(colLabel);
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (const item of items) {
    const ready = isVideoReady(item.video);
    const tr = document.createElement('tr');

    const tdTitle = document.createElement('td');
    tdTitle.className = 'archive-title-cell';
    tdTitle.textContent = pick(item.title);
    if (item.video) {
      const pathSub = document.createElement('span');
      pathSub.className = 'archive-path-sub';
      pathSub.textContent = item.video;
      tdTitle.appendChild(pathSub);
    }

    const tdTrack = document.createElement('td');
    tdTrack.textContent = pick(item.track);

    const tdPlatform = document.createElement('td');
    tdPlatform.textContent = pick(item.platform);

    const tdDuration = document.createElement('td');
    tdDuration.className = 'is-num';
    tdDuration.textContent = pick(item.duration);

    const statusBadge = document.createElement('span');
    statusBadge.className = ready ? 'slot-status slot-status--ready' : 'slot-status slot-status--pending';
    statusBadge.textContent = ready ? readyLabel : pendingLabel;

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'btn-secondary';
    openBtn.textContent = openText;
    openBtn.addEventListener('click', () => openLightbox(item));

    if (cols.length >= 6) {
      const tdStatus = document.createElement('td');
      tdStatus.appendChild(statusBadge);
      const tdAction = document.createElement('td');
      tdAction.className = 'archive-action-cell';
      tdAction.appendChild(openBtn);
      tr.append(tdTitle, tdTrack, tdPlatform, tdDuration, tdStatus, tdAction);
    } else {
      const tdAction = document.createElement('td');
      tdAction.className = 'archive-action-cell';
      const group = document.createElement('div');
      group.className = 'archive-action-group';
      group.append(statusBadge, openBtn);
      tdAction.appendChild(group);
      tr.append(tdTitle, tdTrack, tdPlatform, tdDuration, tdAction);
    }

    tbody.appendChild(tr);
  }
  table.appendChild(tbody);

  const scrollBox = document.createElement('div');
  scrollBox.className = 'table-scroll';
  scrollBox.appendChild(table);

  dom.archiveTableWrap.replaceChildren(scrollBox);
}

function updateSpeedButtons(hasVideo) {
  const dict = getDict();
  const playerDict = dict.player || {};
  const buttons = dom.lightboxSpeeds.querySelectorAll('.segmented-btn');
  for (const btn of buttons) {
    const rate = Number(btn.dataset.rate);
    const active = rate === state.playbackRate;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.disabled = !hasVideo;
  }

  if (!hasVideo) {
    dom.lightboxPlaybackNote.textContent = '';
  } else if (state.playbackRate === 1) {
    dom.lightboxPlaybackNote.textContent = playerDict.realTime || (state.lang === 'zh' ? '原速回放' : 'Real-time');
  } else {
    const ff = playerDict.fastForward || (state.lang === 'zh' ? '倍速控制' : 'Playback speed');
    dom.lightboxPlaybackNote.textContent = `${state.playbackRate}× · ${ff}`;
  }
}

function renderLightboxContent(item, resetRate = true) {
  const dict = getDict();
  const playerDict = dict.player || {};
  if (resetRate) state.playbackRate = 1;

  dom.lightboxTitle.textContent = pick(item.title);
  const metaParts = [
    pick(item.trackLabel || item.track),
    pick(item.platform),
    pick(item.durationLabel || item.duration),
  ].filter(Boolean);
  dom.lightboxMeta.textContent = metaParts.join(' · ');

  dom.lightboxClose.setAttribute('aria-label', playerDict.close || (state.lang === 'zh' ? '关闭' : 'Close'));
  dom.lightboxSpeedLabel.textContent = playerDict.speed || (state.lang === 'zh' ? '播放倍速' : 'Playback speed');
  dom.lightboxChaptersLabel.textContent = playerDict.chapters || (state.lang === 'zh' ? '章节跳转' : 'Chapters');

  const ready = isVideoReady(item.video);
  dom.lightboxStage.classList.toggle('lightbox-stage--pending', !ready);
  dom.lightboxStage.replaceChildren();

  let videoEl = null;

  if (ready) {
    videoEl = document.createElement('video');
    videoEl.id = 'lightbox-video';
    videoEl.className = 'lightbox-video';
    videoEl.src = item.video;
    if (item.poster) videoEl.poster = item.poster;
    videoEl.controls = true;
    videoEl.playsInline = true;
    videoEl.playbackRate = state.playbackRate;
    dom.lightboxStage.appendChild(videoEl);
  } else {
    const pendingWrap = document.createElement('div');
    pendingWrap.className = 'lightbox-pending';

    if (item.poster) {
      const img = document.createElement('img');
      img.className = 'lightbox-pending-poster';
      img.src = item.poster;
      img.alt = pick(item.title);
      pendingWrap.appendChild(img);
    }

    const overlay = document.createElement('div');
    overlay.className = 'lightbox-pending-overlay';

    const pTitle = document.createElement('p');
    pTitle.className = 'lightbox-pending-title';
    pTitle.textContent = playerDict.pendingTitle || (state.lang === 'zh' ? '视频槽位已就绪，放入文件后刷新即可播放' : 'Video slot ready, drop file and refresh to play');

    const pDesc = document.createElement('p');
    pDesc.className = 'lightbox-pending-desc';
    pDesc.textContent = playerDict.pendingDesc || (state.lang === 'zh' ? '当前展示实测定制封面与章节结构。' : 'Showing the custom preview poster and chapter outline.');

    overlay.append(pTitle, pDesc);

    if (item.video) {
      const pPath = document.createElement('code');
      pPath.className = 'lightbox-pending-path';
      const prefix = playerDict.pendingFileLabel ? `${playerDict.pendingFileLabel}: ` : '';
      pPath.textContent = `${prefix}${item.video}`;
      overlay.appendChild(pPath);
    }

    pendingWrap.appendChild(overlay);
    dom.lightboxStage.appendChild(pendingWrap);
  }

  updateSpeedButtons(ready);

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
      if (videoEl && Number.isFinite(Number(chapter.sec))) {
        videoEl.currentTime = Number(chapter.sec);
        videoEl.play().catch(() => {});
      }
    });

    chapterButtons.push(btn);
    dom.lightboxChapters.appendChild(btn);
  });

  if (videoEl && chapters.length > 0) {
    videoEl.addEventListener('timeupdate', () => {
      const current = videoEl.currentTime;
      let activeIdx = 0;
      for (let i = 0; i < chapters.length; i += 1) {
        if (current >= Number(chapters[i].sec || 0)) {
          activeIdx = i;
        }
      }
      chapterButtons.forEach((b, i) => {
        b.classList.toggle('is-active', i === activeIdx);
      });
    });
  }
}

function openLightbox(item) {
  state.lightboxItem = item;
  renderLightboxContent(item, true);

  if (typeof dom.lightbox.showModal === 'function') {
    if (!dom.lightbox.open) {
      dom.lightbox.showModal();
    }
  } else {
    dom.lightbox.setAttribute('open', '');
  }
}

function closeLightbox() {
  const video = dom.lightboxStage.querySelector('video');
  if (video) {
    video.pause();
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
  renderHeroMosaic();
  renderMetrics();
  renderDemos();
  renderTracks();
  renderResults();
  renderArchive();
}

function setupNavbarInteractions() {
  const onScroll = () => {
    dom.nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const sections = dom.navLinks
    .map((link) => {
      const id = link.dataset.section;
      const el = id ? document.getElementById(id) : null;
      return el ? { id, el } : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const visibleMap = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = '';
        let bestRatio = 0;
        for (const { id } of sections) {
          const ratio = visibleMap.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          for (const link of dom.navLinks) {
            link.classList.toggle('is-active', link.dataset.section === bestId);
          }
        }
      },
      {
        rootMargin: '-64px 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const { el } of sections) {
      observer.observe(el);
    }
  }
}

function setupEventListeners() {
  dom.langSwitch.addEventListener('click', (event) => {
    const btn = event.target.closest('.segmented-btn');
    if (!btn) return;
    const nextLang = btn.dataset.lang;
    if (nextLang && nextLang !== state.lang) {
      setLang(nextLang, true);
    }
  });

  dom.lightboxClose.addEventListener('click', closeLightbox);

  dom.lightbox.addEventListener('click', (event) => {
    if (event.target === dom.lightbox) {
      closeLightbox();
    }
  });

  dom.lightbox.addEventListener('cancel', () => {
    const video = dom.lightboxStage.querySelector('video');
    if (video) video.pause();
    state.lightboxItem = null;
  });

  dom.lightboxSpeeds.addEventListener('click', (event) => {
    const btn = event.target.closest('.segmented-btn');
    if (!btn || btn.disabled) return;
    const nextRate = Number(btn.dataset.rate);
    if (!Number.isFinite(nextRate)) return;
    state.playbackRate = nextRate;
    const video = dom.lightboxStage.querySelector('video');
    if (video) {
      video.playbackRate = nextRate;
    }
    updateSpeedButtons(Boolean(video));
  });
}

function init() {
  setupEventListeners();
  setupNavbarInteractions();
  setLang(resolveInitialLang(), false);
  probeAllVideos();
}

init();
