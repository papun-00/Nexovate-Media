/**
 * Scroll/panel reveal observers, KPI counters, and bar chart entrance animation.
 */
export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal elements
  const revealTargets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // Numeric KPI counters (uses explicit data-suffix and data-decimals)
  const counters = document.querySelectorAll('.stat-value[data-target]');
  const formatCounter = (val, decimals, suffix) =>
    `${decimals > 0 ? val.toFixed(decimals) : Math.floor(val)}${suffix}`;

  if (prefersReducedMotion) {
    counters.forEach((el) => {
      const target = Number.parseFloat(el.dataset.target || '0');
      const decimals = Number.parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      el.textContent = formatCounter(target, decimals, suffix);
    });
  } else {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number.parseFloat(el.dataset.target || '0');
          const decimals = Number.parseInt(el.dataset.decimals || '0', 10);
          const suffix = el.dataset.suffix || '';
          let current = 0;
          const increment = target / 45;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = formatCounter(target, decimals, suffix);
              clearInterval(timer);
            } else {
              el.textContent = formatCounter(current, decimals, suffix);
            }
          }, 24);

          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  // Chart bar entrance animation
  const chartEl = document.querySelector('.chart-placeholder');
  if (chartEl && !prefersReducedMotion) {
    const chartObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const bars = entry.target.querySelectorAll('.bar');
          bars.forEach((bar, i) => {
            const targetHeight = bar.style.height;
            bar.style.height = '8%';
            setTimeout(() => {
              bar.style.height = targetHeight;
            }, i * 80);
          });
          chartObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );
    chartObserver.observe(chartEl);
  }
}
