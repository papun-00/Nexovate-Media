import { PRICING_PLANS } from '../data/siteData.js';

const GOAL_MULTIPLIERS = {
  roas: { label: 'E-Commerce ROAS', roas: 3.8, cpm: 160, cvr: 0.032 },
  leads: { label: 'B2B Lead Generation', roas: 3.2, cpm: 240, cvr: 0.045 },
  awareness: { label: 'Brand Reach & PR', roas: 2.6, cpm: 95, cvr: 0.018 }
};

/**
 * Initializes the interactive ROI & Growth Estimator + Agency Plans in Panel 12.
 */
export function initEstimator(openConsultationModal) {
  const budgetRange = document.getElementById('roiBudgetRange');
  const budgetDisplay = document.getElementById('roiBudgetDisplay');
  const goalSelect = document.getElementById('roiGoalSelect');
  const currencyBtns = document.querySelectorAll('[data-currency]');
  const reachOut = document.getElementById('roiReachOut');
  const leadsOut = document.getElementById('roiLeadsOut');
  const roasOut = document.getElementById('roiRoasOut');
  const lockBtn = document.getElementById('roiLockBtn');
  const plansGrid = document.getElementById('plansGrid');

  let currency = 'INR';

  const formatMoney = (inrLakhs) => {
    if (currency === 'USD') {
      const usd = Math.round(inrLakhs * 1200);
      return `$${usd.toLocaleString('en-US')}`;
    }
    return `₹${inrLakhs}L`;
  };

  function updateEstimate() {
    if (!budgetRange || !goalSelect) return;
    const lakhs = Number.parseFloat(budgetRange.value || '5');
    const goalKey = goalSelect.value in GOAL_MULTIPLIERS ? goalSelect.value : 'roas';
    const profile = GOAL_MULTIPLIERS[goalKey];

    const budgetInr = lakhs * 100000;
    const impressions = Math.round((budgetInr / profile.cpm) * 1000);
    const clicks = Math.round(impressions * 0.022);
    const conversions = Math.max(12, Math.round(clicks * profile.cvr));

    if (budgetDisplay) budgetDisplay.textContent = `${formatMoney(lakhs)} / mo`;
    if (reachOut) {
      reachOut.textContent =
        impressions >= 1000000
          ? `${(impressions / 1000000).toFixed(1)}M`
          : `${Math.round(impressions / 1000)}K`;
    }
    if (leadsOut) leadsOut.textContent = `${conversions.toLocaleString('en-US')}+`;
    if (roasOut) roasOut.textContent = `${profile.roas.toFixed(1)}x`;
  }

  function renderPlans() {
    if (!plansGrid) return;
    plansGrid.replaceChildren();

    PRICING_PLANS.forEach((plan) => {
      const card = document.createElement('div');
      card.className = 'plan-card';

      const top = document.createElement('div');
      top.className = 'plan-top';
      const badge = document.createElement('span');
      badge.className = 'plan-badge';
      badge.textContent = plan.badge;
      const title = document.createElement('h3');
      title.textContent = plan.name;
      const price = document.createElement('div');
      price.className = 'plan-price';
      price.textContent = currency === 'USD' ? plan.priceUsd : plan.priceInr;
      top.append(badge, title, price);

      const summary = document.createElement('p');
      summary.className = 'plan-summary';
      summary.textContent = plan.summary;

      const list = document.createElement('ul');
      list.className = 'plan-list';
      plan.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = `✓ ${item}`;
        list.appendChild(li);
      });

      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'btn btn-secondary plan-btn';
      cta.textContent = `Select ${plan.name}`;
      cta.addEventListener('click', () => {
        openConsultationModal(`${plan.name} (${currency === 'USD' ? plan.priceUsd : plan.priceInr})`);
      });

      card.append(top, summary, list, cta);
      plansGrid.appendChild(card);
    });
  }

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currency = btn.dataset.currency === 'USD' ? 'USD' : 'INR';
      currencyBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      updateEstimate();
      renderPlans();
    });
  });

  budgetRange?.addEventListener('input', updateEstimate);
  goalSelect?.addEventListener('change', updateEstimate);

  lockBtn?.addEventListener('click', () => {
    const lakhs = Number.parseFloat(budgetRange?.value || '5');
    const goalKey = goalSelect?.value || 'roas';
    const profile = GOAL_MULTIPLIERS[goalKey] || GOAL_MULTIPLIERS.roas;
    openConsultationModal(`${profile.label} — Est. ${formatMoney(lakhs)}/mo`, {
      budget: formatMoney(lakhs),
      notes: `Estimated target: ${reachOut?.textContent || ''} impressions & ${leadsOut?.textContent || ''} monthly conversions at ${roasOut?.textContent || ''} ROAS.`
    });
  });

  updateEstimate();
  renderPlans();
}
