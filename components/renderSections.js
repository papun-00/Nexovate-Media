import {
  SERVICES,
  TIMELINE,
  ANALYTICS_PERIODS,
  PROCESS_STEPS,
  CASE_FILTERS,
  CASES,
  PR_ITEMS,
  STUDIO_PROJECTS,
  AI_FEATURES,
  SOCIAL_POSTS,
  AWARDS
} from '../data/siteData.js';
import { getSafeImageUrl } from '../js/security.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createSafeImage(src, alt, lazy = true) {
  const img = document.createElement('img');
  img.src = getSafeImageUrl(src);
  img.alt = alt || '';
  if (lazy) img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  return img;
}

function renderServices() {
  const list = document.getElementById('servicesList');
  const cardIcon = document.getElementById('serviceCardIcon');
  const cardTitle = document.getElementById('serviceCardTitle');
  const cardDesc = document.getElementById('serviceCardDesc');
  const cardPill = document.getElementById('serviceCardPill');
  if (!list) return;

  SERVICES.forEach((svc, idx) => {
    const item = el('button', `service-item${idx === 0 ? ' active' : ''}`);
    item.type = 'button';

    const header = el('div', 'service-header');
    header.append(el('span', 'num', svc.num), el('h3', '', svc.title));
    item.append(header, el('p', '', svc.description));

    item.addEventListener('click', () => {
      list.querySelectorAll('.service-item').forEach((n) => n.classList.remove('active'));
      item.classList.add('active');
      if (cardIcon) cardIcon.textContent = svc.icon;
      if (cardTitle) cardTitle.textContent = svc.cardTitle;
      if (cardDesc) cardDesc.textContent = svc.cardTagline;
      if (cardPill) cardPill.textContent = svc.pill;
    });

    list.appendChild(item);
  });
}

function renderTimeline() {
  const container = document.getElementById('timelineList');
  if (!container) return;

  TIMELINE.forEach((item) => {
    const row = el('div', 'timeline-item reveal');
    const year = el('div', 'year', item.year);
    const content = el('div', 'content');
    content.append(el('h3', '', item.title), el('p', '', item.description));
    row.append(year, content, el('div', 'timeline-dot'));
    container.appendChild(row);
  });
}

function renderAnalytics() {
  const barsEl = document.getElementById('chartBars');
  const statsEl = document.getElementById('statsGrid');
  const tabsEl = document.getElementById('analyticsPeriodTabs');
  const channelsEl = document.getElementById('analyticsChannels');
  const periodLabelEl = document.getElementById('analyticsPeriodLabel');

  function applyPeriod(periodKey, animateCounters = false) {
    const data = ANALYTICS_PERIODS[periodKey] || ANALYTICS_PERIODS['30D'];
    if (periodLabelEl) periodLabelEl.textContent = data.label;

    if (barsEl) {
      barsEl.replaceChildren();
      data.bars.forEach((height, idx) => {
        const bar = el('div', 'bar');
        bar.style.height = `${height}%`;
        bar.title = `Period ${idx + 1}: ${height}% index`;
        barsEl.appendChild(bar);
      });
    }

    if (channelsEl) {
      channelsEl.replaceChildren();
      data.channels.forEach((ch) => {
        const pill = el('span', 'channel-pill', `${ch.name}: ${ch.share}`);
        channelsEl.appendChild(pill);
      });
    }

    if (statsEl) {
      statsEl.replaceChildren();
      data.stats.forEach((stat, idx) => {
        const card = el('div', `stat-card reveal visible reveal-delay-${idx + 1}`);
        if (stat.type === 'date') {
          card.append(
            el('div', 'stat-value stat-value--date', stat.displayValue),
            el('div', 'stat-label', stat.label),
            el('div', 'stat-change', stat.change)
          );
        } else {
          const formatted = `${stat.decimals > 0 ? stat.target.toFixed(stat.decimals) : stat.target}${stat.suffix}`;
          const val = el('div', 'stat-value', animateCounters ? formatted : '0');
          if (!animateCounters) {
            val.dataset.target = String(stat.target);
            val.dataset.suffix = stat.suffix;
            val.dataset.decimals = String(stat.decimals);
          }
          card.append(val, el('div', 'stat-label', stat.label), el('div', 'stat-change', stat.change));
        }
        statsEl.appendChild(card);
      });
    }
  }

  if (tabsEl) {
    Object.keys(ANALYTICS_PERIODS).forEach((key) => {
      const btn = el('button', `period-tab${key === '30D' ? ' active' : ''}`, key);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(key === '30D'));
      btn.addEventListener('click', () => {
        tabsEl.querySelectorAll('.period-tab').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        applyPeriod(key, true);
      });
      tabsEl.appendChild(btn);
    });
  }

  applyPeriod('30D', false);
}

function renderProcess() {
  const container = document.getElementById('processSteps');
  if (!container) return;

  PROCESS_STEPS.forEach((step, idx) => {
    const node = el('div', `process-step reveal reveal-delay-${idx + 1}`);
    node.append(el('div', 'step-num', step.num), el('h4', '', step.title), el('p', '', step.description));
    container.appendChild(node);
  });
}

function renderCases(openDetailModal) {
  const container = document.getElementById('casesGrid');
  const filterBar = document.getElementById('caseFilterBar');
  if (!container) return;

  function drawCases(filter) {
    container.replaceChildren();
    const visibleCases =
      filter === 'All' ? CASES : CASES.filter((c) => c.filterGroup === filter);

    visibleCases.forEach((item, idx) => {
      const card = el('button', `case-card reveal visible reveal-delay-${(idx % 3) + 1}`);
      card.type = 'button';
      card.setAttribute('aria-label', `View ${item.client} case study`);

      const visual = el('div', 'case-visual');
      visual.append(
        createSafeImage(item.image, item.alt),
        el('div', 'case-overlay'),
        el('div', 'growth-badge', item.badge)
      );

      const body = el('div', 'case-body');
      const tags = el('div', 'tags');
      item.tags.forEach((t) => tags.appendChild(el('span', '', t)));
      body.append(el('div', 'client-name', item.client), el('div', 'client-desc', item.description), tags);

      card.append(visual, body);
      card.addEventListener('click', () => openDetailModal(item));
      container.appendChild(card);
    });
  }

  if (filterBar) {
    CASE_FILTERS.forEach((filterName, idx) => {
      const btn = el('button', `filter-chip${idx === 0 ? ' active' : ''}`, filterName);
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(idx === 0));
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('.filter-chip').forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        drawCases(filterName);
      });
      filterBar.appendChild(btn);
    });
  }

  drawCases('All');
}

function renderPR(openDetailModal) {
  const container = document.getElementById('prGallery');
  if (!container) return;

  PR_ITEMS.forEach((item, idx) => {
    const card = el('button', `pr-item reveal${idx > 0 ? ` reveal-delay-${idx}` : ''}`);
    card.type = 'button';
    card.setAttribute('aria-label', `${item.source}: ${item.title}`);

    const overlay = el('div', 'pr-overlay');
    overlay.append(el('h4', '', item.title), el('p', '', item.subtitle));

    card.append(createSafeImage(item.image, item.alt), el('div', 'pr-source', item.source), overlay);
    card.addEventListener('click', () => openDetailModal(item));
    container.appendChild(card);
  });
}

function renderStudio(openDetailModal) {
  const container = document.getElementById('masonryGrid');
  if (!container) return;

  STUDIO_PROJECTS.forEach((proj, idx) => {
    const card = el('button', `masonry-item reveal reveal-delay-${idx + 1}`);
    card.type = 'button';
    card.setAttribute('aria-label', `Inspect ${proj.title} studio project`);

    const content = el('div', 'masonry-content');
    content.append(el('span', 'project-tag', proj.tag), el('h4', '', proj.title), el('p', '', proj.subtitle));

    card.append(createSafeImage(proj.image, proj.alt), el('div', 'masonry-overlay'), content);
    card.addEventListener('click', () => openDetailModal(proj));
    container.appendChild(card);
  });
}

function renderAIFeatures() {
  const container = document.getElementById('aiFeatures');
  if (!container) return;

  AI_FEATURES.forEach((feat) => {
    const card = el('div', 'ai-feature-card');
    const textWrap = el('div');
    textWrap.append(el('h4', '', feat.title), el('p', '', feat.description));
    card.append(el('div', 'ai-icon', feat.icon), textWrap);
    container.appendChild(card);
  });
}

function renderSocial() {
  const container = document.getElementById('socialGrid');
  if (!container) return;

  SOCIAL_POSTS.forEach((post, idx) => {
    const card = el('div', `social-post reveal${idx > 0 ? ` reveal-delay-${idx}` : ''}`);
    card.append(
      createSafeImage(post.image, post.alt),
      el('div', 'post-overlay'),
      el('div', 'post-icon', post.icon),
      el('span', 'post-label', post.label)
    );
    container.appendChild(card);
  });
}

function renderAwards() {
  const container = document.getElementById('awardsGrid');
  if (!container) return;

  AWARDS.forEach((award, idx) => {
    const card = el('div', `award-card reveal reveal-delay-${idx + 1}`);
    card.append(createSafeImage(award.image, award.alt), el('h4', '', award.title), el('p', '', award.subtitle));
    container.appendChild(card);
  });
}

export function renderAllSections(openDetailModal) {
  renderServices();
  renderTimeline();
  renderAnalytics();
  renderProcess();
  renderCases(openDetailModal);
  renderPR(openDetailModal);
  renderStudio(openDetailModal);
  renderAIFeatures();
  renderSocial();
  renderAwards();
}
