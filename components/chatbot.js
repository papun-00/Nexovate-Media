import { AI_QUICK_PROMPTS } from '../data/siteData.js';
import { sanitizeUserText } from '../js/security.js';

const BOT_RESPONSES = [
  {
    match: ['price', 'cost', 'budget', 'quote', 'plan', 'roi'],
    reply: 'Launch Sprints start at ₹2.5L ($3,200) and Growth Engines at ₹6.5L/mo ($7,800/mo). Check Panel 12 (Plans & ROI) or click "Let\'s Talk" for a tailored estimate.'
  },
  {
    match: ['service', 'branding', 'pr', 'ads', 'media', 'video'],
    reply: 'We cover Brand Strategy, Creative Production, Omnichannel Media Buying, PR & Influence, and AI Predictive Analytics.'
  },
  {
    match: ['bhubaneswar', 'odisha', 'location', 'office', 'contact', 'email'],
    reply: 'Our HQ is in Saheed Nagar, Bhubaneswar, Odisha. Reach us anytime at hello@nexovatemedia.com or +91 674 000 2026.'
  },
  {
    match: ['security', 'privacy', 'csp', 'safe', 'data'],
    reply: 'This site enforces strict Content-Security-Policy, Trusted Types DOM protection, zero third-party ad trackers, and local-only brief previews.'
  }
];

function getBotReply(text) {
  const lower = text.toLowerCase();
  const matched = BOT_RESPONSES.find((item) => item.match.some((kw) => lower.includes(kw)));
  if (matched) return matched.reply;
  return 'Great question! Our strategy team would love to map out a growth plan for your brand. Click "Let\'s Talk" or share your target KPIs here.';
}

function createBubble(text, isUser = false) {
  const row = document.createElement('div');
  row.className = isUser ? 'bot-msg bot-msg--user' : 'bot-msg';

  if (!isUser) {
    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = 'AI';
    row.appendChild(avatar);
  }

  const msg = document.createElement('div');
  msg.className = 'msg';
  msg.textContent = text;
  row.appendChild(msg);

  return row;
}

/**
 * Initializes the floating Chatbot popup and Panel 9 interactive AI showcase
 * with input sanitization and anti-spam rate limiting.
 */
export function initChatbot() {
  const popup = document.getElementById('chatbotPopup');
  const toggleBtn = document.getElementById('chatbotToggle');
  const closeBtn = document.getElementById('closeChatbot');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendChat');
  const body = document.querySelector('.chatbot-body');

  let lastChatAt = 0;

  if (popup && toggleBtn && closeBtn && input && sendBtn && body) {
    const togglePopup = (force) => {
      const isOpen = typeof force === 'boolean' ? force : !popup.classList.contains('open');
      popup.classList.toggle('open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) input.focus();
    };

    toggleBtn.addEventListener('click', () => togglePopup());
    closeBtn.addEventListener('click', () => togglePopup(false));

    const sendMessage = () => {
      const text = sanitizeUserText(input.value, 300);
      if (!text) return;

      const now = Date.now();
      if (now - lastChatAt < 800) return;
      lastChatAt = now;

      body.appendChild(createBubble(text, true));
      input.value = '';
      body.scrollTop = body.scrollHeight;

      setTimeout(() => {
        body.appendChild(createBubble(getBotReply(text), false));
        body.scrollTop = body.scrollHeight;
      }, 400);
    };

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  // Interactive AI Marketing Showcase (Panel 9)
  const aiMessages = document.getElementById('aiMessages');
  const aiQuickPrompts = document.getElementById('aiQuickPrompts');
  const aiShowcaseForm = document.getElementById('aiShowcaseForm');
  const aiShowcaseInput = document.getElementById('aiShowcaseInput');

  const appendAiExchange = (userText, replyText) => {
    if (!aiMessages) return;
    const userEl = document.createElement('div');
    userEl.className = 'ai-message user';
    userEl.textContent = userText;

    const aiEl = document.createElement('div');
    aiEl.className = 'ai-message ai';
    aiEl.textContent = replyText;

    aiMessages.append(userEl, aiEl);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  };

  if (aiMessages && aiQuickPrompts) {
    AI_QUICK_PROMPTS.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ai-prompt-chip';
      btn.textContent = item.prompt;
      btn.addEventListener('click', () => appendAiExchange(item.prompt, item.reply));
      aiQuickPrompts.appendChild(btn);
    });
  }

  aiShowcaseForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const clean = sanitizeUserText(aiShowcaseInput?.value, 240);
    if (!clean) return;
    if (aiShowcaseInput) aiShowcaseInput.value = '';
    appendAiExchange(clean, getBotReply(clean));
  });
}
