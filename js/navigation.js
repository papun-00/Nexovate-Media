import { SECTION_LABELS } from '../data/siteData.js';

/**
 * Horizontal panel scroll engine, nav dots, mobile drawer, and keyboard/wheel/touch navigation.
 */
export function initNavigation() {
  const wrapper = document.getElementById('panelsWrapper');
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const sectionNav = document.getElementById('sectionNav');
  const progressBar = document.getElementById('scrollProgress');
  const nextHint = document.getElementById('nextHint');

  if (!wrapper) return;

  const panels = wrapper.querySelectorAll('.panel');
  const panelCount = panels.length;
  let currentPanel = 0;
  let isScrolling = false;
  let scrollUnlockTimer;

  // Build section nav dots
  if (sectionNav) {
    SECTION_LABELS.slice(0, panelCount).forEach((label, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `dot${i === 0 ? ' active' : ''}`;
      dot.dataset.index = String(i);
      dot.setAttribute('aria-label', `Jump to ${label} section`);

      const dotLabel = document.createElement('span');
      dotLabel.className = 'dot-label';
      dotLabel.textContent = label;
      dot.appendChild(dotLabel);

      dot.addEventListener('click', () => goToPanel(i));
      sectionNav.appendChild(dot);
    });
  }

  function updateNav() {
    document.querySelectorAll('.section-nav .dot').forEach((d, i) => {
      const active = i === currentPanel;
      d.classList.toggle('active', active);
      if (active) d.setAttribute('aria-current', 'step');
      else d.removeAttribute('aria-current');
    });

    document.querySelectorAll('.nav-links a[data-panel]').forEach((link) => {
      const idx = Number.parseInt(link.getAttribute('data-panel'), 10);
      link.classList.toggle('active', idx === currentPanel);
    });
  }

  function updateProgress() {
    if (!progressBar) return;
    if (window.innerWidth <= 768) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      progressBar.style.width = `${percent}%`;
    } else {
      const percent = panelCount > 1 ? (currentPanel / (panelCount - 1)) * 100 : 0;
      progressBar.style.width = `${percent}%`;
    }
  }

  function updateHint() {
    if (!nextHint) return;
    const isLast = currentPanel >= panelCount - 1;
    nextHint.style.opacity = isLast ? '0' : '0.75';
    nextHint.style.pointerEvents = isLast ? 'none' : 'auto';
    nextHint.disabled = isLast;
  }

  function goToPanel(index) {
    if (index < 0 || index >= panelCount) return;
    isScrolling = true;
    currentPanel = index;
    clearTimeout(scrollUnlockTimer);

    if (window.innerWidth <= 768) {
      panels[index].scrollIntoView({ behavior: 'smooth' });
    } else {
      wrapper.scrollTo({ left: index * window.innerWidth, behavior: 'smooth' });
    }

    updateNav();
    updateProgress();
    updateHint();

    scrollUnlockTimer = setTimeout(() => {
      isScrolling = false;
    }, 550);
  }

  // Clickable Next hint
  nextHint?.addEventListener('click', () => {
    if (currentPanel < panelCount - 1) goToPanel(currentPanel + 1);
  });

  // Navbar vertical scroll tracking
  let lastScrollY = 0;
  const handleNavbarScroll = (scrollY) => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', scrollY > 80);
    navbar.classList.toggle('hidden', scrollY > lastScrollY && scrollY > 200);
    lastScrollY = scrollY;
  };

  panels.forEach((panel) => {
    panel.addEventListener('scroll', () => {
      if (window.innerWidth > 768) {
        handleNavbarScroll(panel.scrollTop);
      }
    });
  });

  window.addEventListener('scroll', () => {
    if (window.innerWidth <= 768) {
      handleNavbarScroll(window.scrollY || window.pageYOffset);
      updateProgress();
      handleScrollUpdate();
    }
  });

  // Mobile drawer toggle
  const setDrawerOpen = (open) => {
    if (!navToggle || !navLinks) return;
    navToggle.classList.toggle('active', open);
    navLinks.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  };

  navToggle?.addEventListener('click', () => {
    const isOpen = navLinks?.classList.contains('open');
    setDrawerOpen(!isOpen);
  });

  // Data-panel jump links
  document.querySelectorAll('[data-panel]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setDrawerOpen(false);
      const idx = Number.parseInt(link.getAttribute('data-panel'), 10);
      if (!Number.isNaN(idx) && idx >= 0 && idx < panelCount) {
        goToPanel(idx);
      }
    });
  });

  // Desktop mouse wheel -> horizontal panel step
  wrapper.addEventListener(
    'wheel',
    (e) => {
      if (window.innerWidth <= 768) return;
      if (document.querySelector('dialog[open]')) return;

      const activePanel = panels[currentPanel];
      const canScrollVertically = activePanel && activePanel.scrollHeight > activePanel.clientHeight + 4;
      if (canScrollVertically) {
        const atTop = activePanel.scrollTop <= 0;
        const atBottom = activePanel.scrollTop + activePanel.clientHeight >= activePanel.scrollHeight - 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
          return;
        }
      }

      e.preventDefault();
      if (isScrolling) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) > 20) {
        if (delta > 0 && currentPanel < panelCount - 1) goToPanel(currentPanel + 1);
        else if (delta < 0 && currentPanel > 0) goToPanel(currentPanel - 1);
      }
    },
    { passive: false }
  );

  // Keyboard navigation (skip when typing or inside an open modal)
  document.addEventListener('keydown', (e) => {
    if (window.innerWidth <= 768) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (currentPanel < panelCount - 1) goToPanel(currentPanel + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (currentPanel > 0) goToPanel(currentPanel - 1);
    }
  });

  // Touch swipe on desktop/tablet viewports
  let touchStartX = 0;
  let touchStartY = 0;

  wrapper.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  wrapper.addEventListener(
    'touchmove',
    (e) => {
      if (window.innerWidth <= 768) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      if (Math.abs(dx) > Math.abs(dy)) e.preventDefault();
    },
    { passive: false }
  );

  wrapper.addEventListener(
    'touchend',
    (e) => {
      if (window.innerWidth <= 768) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) {
        if (dx < 0 && currentPanel < panelCount - 1) goToPanel(currentPanel + 1);
        if (dx > 0 && currentPanel > 0) goToPanel(currentPanel - 1);
      }
    },
    { passive: true }
  );

  // Sync panel index after scroll snap settles
  let scrollTimeout;
  function handleScrollUpdate() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (window.innerWidth <= 768) {
        let closestPanel = currentPanel;
        let minDistance = Infinity;
        panels.forEach((panel, i) => {
          const distance = Math.abs(panel.getBoundingClientRect().top);
          if (distance < minDistance) {
            minDistance = distance;
            closestPanel = i;
          }
        });
        if (closestPanel !== currentPanel) {
          currentPanel = closestPanel;
          updateNav();
          updateHint();
        }
      } else {
        const idx = Math.round(wrapper.scrollLeft / window.innerWidth);
        if (idx !== currentPanel && idx >= 0 && idx < panelCount) {
          currentPanel = idx;
          updateNav();
          updateProgress();
          updateHint();
        }
      }
    }, 60);
  }

  wrapper.addEventListener('scroll', handleScrollUpdate);

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      wrapper.scrollTo({ left: currentPanel * window.innerWidth });
    }
    updateProgress();
  });

  updateNav();
  updateProgress();
  updateHint();
}
