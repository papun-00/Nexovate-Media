import { MARQUEE_BRANDS } from '../data/siteData.js';

/**
 * Renders the client trust marquee inside #clientMarquee with hover pause
 * and an accessible Play/Pause toggle button (WCAG 2.2.2).
 */
export function initMarquee() {
  const container = document.getElementById('clientMarquee');
  if (!container) return;

  container.className = 'marquee';
  container.setAttribute('aria-label', 'Trusted client brands');

  const viewport = document.createElement('div');
  viewport.className = 'marquee-viewport';

  const track = document.createElement('div');
  track.className = 'marquee-track';
  track.id = 'marqueeTrack';

  const items = [...MARQUEE_BRANDS, ...MARQUEE_BRANDS];
  items.forEach((brand, idx) => {
    const span = document.createElement('span');
    span.textContent = brand;
    if (idx >= MARQUEE_BRANDS.length) {
      span.setAttribute('aria-hidden', 'true');
    }
    track.appendChild(span);
  });

  viewport.appendChild(track);

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'marquee-toggle';
  toggleBtn.textContent = 'Pause';
  toggleBtn.setAttribute('aria-label', 'Pause client brand marquee');

  let userPaused = false;

  toggleBtn.addEventListener('click', () => {
    userPaused = !userPaused;
    container.classList.toggle('paused', userPaused);
    toggleBtn.textContent = userPaused ? 'Play' : 'Pause';
    toggleBtn.setAttribute(
      'aria-label',
      userPaused ? 'Play client brand marquee' : 'Pause client brand marquee'
    );
  });

  track.addEventListener('mouseenter', () => {
    if (!userPaused) track.style.animationPlayState = 'paused';
  });
  track.addEventListener('mouseleave', () => {
    if (!userPaused) track.style.animationPlayState = 'running';
  });

  container.append(viewport, toggleBtn);
}
