import {
  sanitizeUserText,
  validateSubmissionSecurity,
  markSubmissionComplete
} from '../js/security.js';

const STORAGE_KEY = 'nexovate_saved_briefs';

/**
 * Enables click-outside light-dismiss fallback for browsers without native `closedby`.
 */
export function attachDialogLightDismiss(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

  const isOutside = (event) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = isOutside(event);
  });
  dialog.addEventListener('pointerup', (event) => {
    if (pressedOutside && isOutside(event)) {
      dialog.close();
    }
    pressedOutside = false;
  });
}

function readSavedBriefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function saveBriefLocally(entry) {
  try {
    const existing = readSavedBriefs();
    const updated = [entry, ...existing].slice(0, 5);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota / private-browsing errors cleanly
  }
}

/**
 * Syncs `aria-invalid`, `aria-describedby`, and a polite live announcer with
 * `:user-invalid` (with JS interaction fallback for older browsers).
 */
function attachAccessibleValidation(form) {
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.append(announcer);
  let announceTimer;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announceError = (el) => {
    const errorEl = document.getElementById(el.dataset.error);
    if (!errorEl) return;
    const labelText = el.labels?.[0]?.textContent?.trim() || el.name || 'Field';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announceTimer = setTimeout(() => {
      announcer.textContent = `${labelText}: ${errorEl.textContent.trim()}`;
    }, 300);
  };

  const syncControl = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;

    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = el.matches(':user-invalid');
    } else {
      const state = dirtyState.get(el);
      if (state?.hasBlurred) {
        isInvalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }
    }

    if (isInvalid) {
      if (announce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => syncControl(el));

  form.addEventListener(
    'blur',
    (e) => {
      const target = e.target;
      if (!supportsUserInvalid && target.checkValidity) {
        const st = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(target, st);
      }
      syncControl(target, true);
    },
    true
  );

  form.addEventListener('input', (e) => {
    const target = e.target;
    if (!supportsUserInvalid && target.checkValidity) {
      const st = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(target, st);
    }
    if (target.hasAttribute('aria-invalid')) syncControl(target, false);
  });

  form.addEventListener(
    'invalid',
    (e) => {
      const target = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(target);
      syncControl(target, false);
    },
    true
  );

  form.addEventListener('reset', () => {
    setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        syncControl(el, false);
      });
    });
  });
}

/**
 * Initializes the native <dialog> consultation & campaign launch modal
 * with honeypot, submission rate-limit, and local brief history.
 */
export function initConsultationModal() {
  const dialog = document.getElementById('consultationDialog');
  if (!dialog) return { openConsultationModal: () => {} };

  attachDialogLightDismiss(dialog);

  const form = dialog.querySelector('#consultationForm');
  const successBox = dialog.querySelector('#consultationSuccess');
  const serviceSelect = dialog.querySelector('#consultService');
  const budgetSelect = dialog.querySelector('#consultBudget');
  const messageInput = dialog.querySelector('#consultMessage');
  const honeypotInput = dialog.querySelector('#consultWebsite');
  const securityNotice = dialog.querySelector('#consultSecurityNotice');
  const titleEl = dialog.querySelector('#consultationTitle');
  const resetBtn = dialog.querySelector('#consultationResetBtn');
  const recentBriefsBox = dialog.querySelector('#recentBriefsBox');

  let openedAtMs = Date.now();

  const renderRecentBriefs = () => {
    if (!recentBriefsBox) return;
    const list = readSavedBriefs();
    recentBriefsBox.replaceChildren();
    if (list.length === 0) {
      recentBriefsBox.hidden = true;
      return;
    }

    recentBriefsBox.hidden = false;
    const headingRow = document.createElement('div');
    headingRow.className = 'recent-briefs-head';

    const label = document.createElement('span');
    label.textContent = `Recent Briefs (${list.length})`;

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'recent-clear-btn';
    clearBtn.textContent = 'Clear history';
    clearBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      renderRecentBriefs();
    });

    headingRow.append(label, clearBtn);
    recentBriefsBox.appendChild(headingRow);

    list.forEach((b) => {
      const item = document.createElement('div');
      item.className = 'recent-brief-item';
      item.textContent = `${b.service} · ${b.budget} (${b.date})`;
      recentBriefsBox.appendChild(item);
    });
  };

  if (form) {
    attachAccessibleValidation(form);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (securityNotice) {
        securityNotice.textContent = '';
        securityNotice.hidden = true;
      }

      const guard = validateSubmissionSecurity(honeypotInput?.value, openedAtMs);
      if (!guard.ok) {
        if (guard.silentBlock) {
          dialog.close();
          return;
        }
        if (securityNotice) {
          securityNotice.textContent = guard.reason;
          securityNotice.hidden = false;
        }
        return;
      }

      if (!form.checkValidity()) {
        const firstInvalid = form.querySelector(':invalid');
        firstInvalid?.focus();
        return;
      }

      const name = sanitizeUserText(form.querySelector('#consultName')?.value, 80) || 'there';
      const service = sanitizeUserText(serviceSelect?.value, 60) || 'Full-Service Launch';
      const budget = sanitizeUserText(budgetSelect?.value, 40) || 'Custom';
      const notes = sanitizeUserText(messageInput?.value, 400);

      markSubmissionComplete();
      saveBriefLocally({
        service,
        budget,
        notesPreview: notes.slice(0, 60),
        date: new Date().toLocaleDateString('en-IN')
      });

      const summaryEl = dialog.querySelector('#consultationSummary');
      if (summaryEl) {
        summaryEl.textContent = `Thanks, ${name}! Our Bhubaneswar strategy team received your ${service} brief (${budget}) and will reply within 24 hours.`;
      }

      form.hidden = true;
      if (successBox) successBox.hidden = false;
      renderRecentBriefs();
    });
  }

  resetBtn?.addEventListener('click', () => {
    form?.reset();
    if (form) form.hidden = false;
    if (successBox) successBox.hidden = true;
    dialog.close();
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  const openConsultationModal = (intent = '', prefill = {}) => {
    openedAtMs = Date.now();
    if (securityNotice) {
      securityNotice.textContent = '';
      securityNotice.hidden = true;
    }
    if (form) form.hidden = false;
    if (successBox) successBox.hidden = true;
    if (titleEl) {
      titleEl.textContent = sanitizeUserText(intent, 80) || 'Start Your Campaign';
    }
    if (serviceSelect && intent) {
      const normalized = intent.toLowerCase();
      if (normalized.includes('consultation') || normalized.includes('brand')) serviceSelect.value = 'Brand Strategy';
      else if (normalized.includes('roas') || normalized.includes('growth')) serviceSelect.value = 'Media Buying & Growth';
      else if (normalized.includes('enterprise')) serviceSelect.value = 'Full-Service Launch';
    }
    if (budgetSelect && prefill.budget) {
      const opt = Array.from(budgetSelect.options).find((o) =>
        prefill.budget.includes('USD') || prefill.budget.startsWith('$')
          ? o.value.includes('$')
          : o.value.includes('₹')
      );
      if (opt) budgetSelect.value = opt.value;
    }
    if (messageInput && prefill.notes) {
      messageInput.value = sanitizeUserText(prefill.notes, 400);
    }
    renderRecentBriefs();
    dialog.showModal();
  };

  document.querySelectorAll('[data-open-consultation]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const intent = trigger.getAttribute('data-open-consultation') || '';
      openConsultationModal(intent);
    });
  });

  renderRecentBriefs();
  return { openConsultationModal };
}
