/**
 * Initializes loader, neon cursor, spotlight, 3D tilt card, and hero parallax.
 */
export function initEffects() {
  // Loading screen
  const loader = document.getElementById('loader');
  if (loader) {
    const hideLoader = () => loader.classList.add('hidden');
    if (document.readyState === 'complete') {
      setTimeout(hideLoader, 900);
    } else {
      window.addEventListener('load', () => setTimeout(hideLoader, 1200), { once: true });
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Neon cursor & spotlight (desktop fine-pointer only)
  const cursor = document.getElementById('neon-cursor');
  const spotlight = document.getElementById('spotlight');

  if (cursor && spotlight && supportsHover && !prefersReducedMotion) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      spotlight.style.left = `${e.clientX}px`;
      spotlight.style.top = `${e.clientY}px`;
    });

    const interactiveSelector =
      'a, button, .service-item, .case-card, .pr-item, .masonry-item, .social-post, .award-card, .ai-feature-card';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelector)) cursor.classList.add('hovering');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelector)) cursor.classList.remove('hovering');
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
    });
  }

  // 3D Card Tilt
  const card3d = document.getElementById('serviceCard3d');
  if (card3d && supportsHover && !prefersReducedMotion) {
    card3d.addEventListener('mousemove', (e) => {
      const rect = card3d.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y - rect.height / 2) / 12;
      const rotateY = (rect.width / 2 - x) / 12;
      card3d.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card3d.addEventListener('mouseleave', () => {
      card3d.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // Hero vertical parallax
  if (!prefersReducedMotion) {
    document.querySelectorAll('.panel').forEach((panel) => {
      const heroBg = panel.querySelector('.hero .hero-bg');
      if (!heroBg) return;
      panel.addEventListener('scroll', () => {
        const scrolled = panel.scrollTop;
        if (scrolled < window.innerHeight) {
          heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
      });
    });
  }
}
