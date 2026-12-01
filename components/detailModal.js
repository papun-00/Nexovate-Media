import { attachDialogLightDismiss } from './consultationModal.js';
import { getSafeImageUrl } from '../js/security.js';

/**
 * Initializes the Case Study / PR / Studio Detail <dialog> modal.
 */
export function initDetailModal(onStartSimilar) {
  const dialog = document.getElementById('detailDialog');
  if (!dialog) return { openDetailModal: () => {} };

  attachDialogLightDismiss(dialog);

  const badgeEl = dialog.querySelector('#detailBadge');
  const titleEl = dialog.querySelector('#detailTitle');
  const imgEl = dialog.querySelector('#detailImage');
  const summaryEl = dialog.querySelector('#detailSummary');
  const quoteEl = dialog.querySelector('#detailQuote');
  const metricsEl = dialog.querySelector('#detailMetrics');
  const ctaBtn = dialog.querySelector('#detailCtaBtn');

  let currentTitle = '';

  ctaBtn?.addEventListener('click', () => {
    dialog.close();
    if (typeof onStartSimilar === 'function') {
      onStartSimilar(`Campaign inspired by ${currentTitle}`);
    }
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  const openDetailModal = (item) => {
    if (!item) return;
    currentTitle = item.title || item.client || 'Nexovate Project';
    if (badgeEl) badgeEl.textContent = item.category || 'Nexovate Showcase';
    if (titleEl) titleEl.textContent = currentTitle;
    if (imgEl) {
      imgEl.src = getSafeImageUrl(item.image);
      imgEl.alt = item.alt || currentTitle;
      imgEl.referrerPolicy = 'no-referrer';
    }
    if (summaryEl) summaryEl.textContent = item.fullSummary || item.description || item.subtitle || '';
    if (quoteEl) {
      if (item.quote) {
        quoteEl.textContent = item.quote;
        quoteEl.hidden = false;
      } else {
        quoteEl.textContent = '';
        quoteEl.hidden = true;
      }
    }

    if (metricsEl) {
      metricsEl.replaceChildren();
      (item.metrics || item.tags || []).forEach((m) => {
        const chip = document.createElement('span');
        chip.textContent = m;
        metricsEl.appendChild(chip);
      });
    }

    dialog.showModal();
  };

  return { openDetailModal };
}
