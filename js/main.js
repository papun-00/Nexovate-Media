import { initTrustedTypes, initCspMonitor } from './security.js';
import { initConsultationModal } from '../components/consultationModal.js';
import { initDetailModal } from '../components/detailModal.js';
import { renderAllSections } from '../components/renderSections.js';
import { initEstimator } from '../components/estimator.js';
import { initLanguageSwitcher } from '../components/languageSwitcher.js';
import { initMarquee } from '../components/marquee.js';
import { initChatbot } from '../components/chatbot.js';
import { initNavigation } from './navigation.js';
import { initEffects } from './effects.js';
import { initParticles } from './particles.js';
import { initAnimations } from './animations.js';

initTrustedTypes();
initCspMonitor();

document.addEventListener('DOMContentLoaded', () => {
  const { openConsultationModal } = initConsultationModal();
  const { openDetailModal } = initDetailModal(openConsultationModal);

  renderAllSections(openDetailModal);
  initEstimator(openConsultationModal);
  initLanguageSwitcher();
  initMarquee();
  initChatbot();
  initNavigation();
  initEffects();
  initParticles();
  initAnimations();

  console.log(
    '%c Nexovate Media ',
    'background:#7B2CBF;color:white;font-size:20px;font-weight:bold;padding:8px 16px;border-radius:4px;'
  );
  console.log('%c Hardened Modular Architecture · CSP + Trusted Types Enabled ', 'color:#00E5FF;font-size:13px;');
});
