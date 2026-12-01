/**
 * Client-side security utilities: Trusted Types policy, URL validation,
 * input sanitization, anti-bot honeypot/timing checks, and submission rate-limiting.
 */

const ALLOWED_IMAGE_ORIGINS = new Set([
  window.location.origin,
  'https://images.unsplash.com'
]);

const MAX_INPUT_LENGTH = 500;
const MIN_HUMAN_FORM_MS = 1200;
const SUBMIT_COOLDOWN_MS = 15000;

let lastSubmitTimestamp = 0;

/**
 * Registers a strict Trusted Types policy when the browser supports it.
 */
export function initTrustedTypes() {
  if (window.trustedTypes && !window.trustedTypes.defaultPolicy) {
    try {
      window.trustedTypes.createPolicy('nexovate-safe', {
        createHTML(input) {
          return escapeHtml(input);
        }
      });
    } catch {
      // Policy may already exist under strict CSP environments
    }
  }
}

/**
 * Escapes HTML special characters for safe display contexts.
 */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Strips ASCII control characters and trims input to a safe bounded length.
 */
export function sanitizeUserText(value, maxLength = MAX_INPUT_LENGTH) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates that a URL uses HTTPS (or same-origin relative path) and an allowlisted host.
 */
export function getSafeImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  try {
    const parsed = new URL(rawUrl, window.location.origin);
    if (parsed.protocol !== 'https:' && parsed.origin !== window.location.origin) {
      return '';
    }
    if (!ALLOWED_IMAGE_ORIGINS.has(parsed.origin)) {
      return '';
    }
    return parsed.href;
  } catch {
    return '';
  }
}

/**
 * Validates a consultation submission against honeypot, timing, and rate-limit guards.
 */
export function validateSubmissionSecurity(honeypotValue, formOpenedAtMs) {
  if (honeypotValue && honeypotValue.trim().length > 0) {
    return { ok: false, silentBlock: true, reason: 'Automated submission blocked.' };
  }

  const now = Date.now();
  if (formOpenedAtMs && now - formOpenedAtMs < MIN_HUMAN_FORM_MS) {
    return {
      ok: false,
      silentBlock: false,
      reason: 'Please take a moment to review your brief before submitting.'
    };
  }

  const remainingMs = SUBMIT_COOLDOWN_MS - (now - lastSubmitTimestamp);
  if (lastSubmitTimestamp > 0 && remainingMs > 0) {
    const secs = Math.ceil(remainingMs / 1000);
    return {
      ok: false,
      silentBlock: false,
      reason: `Rate limit active: please wait ${secs}s before sending another brief.`
    };
  }

  return { ok: true };
}

export function markSubmissionComplete() {
  lastSubmitTimestamp = Date.now();
}

/**
 * Tracks browser Content-Security-Policy violations in memory for runtime diagnostics.
 */
export function initCspMonitor() {
  document.addEventListener('securitypolicyviolation', (event) => {
    console.warn('[Security] CSP violation blocked:', {
      directive: event.violatedDirective,
      blockedURI: event.blockedURI
    });
  });
}
