/**
 * linkedinTandemMatch — Main Entry Point
 * Imports all styles & components, renders the app, and binds events.
 */

// ===== Styles =====
import './styles/variables.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/steps.css';
import './styles/senior.css';
import './styles/stats.css';
import './styles/modal.css';
import './styles/chat.css';
import './styles/toast.css';
import './styles/footer.css';
import './styles/responsive.css';

// ===== Components =====
import { renderNavbar, bindNavbarEvents } from './components/navbar.js';
import { renderHero, bindHeroEvents } from './components/hero.js';
import { renderSteps } from './components/steps.js';
import { renderSeniorCta, bindSeniorCtaEvents } from './components/seniorCta.js';
import { renderStatsBar } from './components/statsBar.js';
import { renderFooter } from './components/footer.js';
import { renderMatchModal, bindMatchModalEvents, openMatchModal } from './components/matchModal.js';
import { renderChat, bindChatEvents, openChat } from './components/chat.js';
import { createToast } from './components/toast.js';

// ===== Animations =====
import { initScrollReveal, initNavbarScroll, initCounterAnimation } from './utils/animations.js';

// ===== Render App =====
function renderApp() {
  const app = document.getElementById('app');

  app.innerHTML = [
    renderNavbar(),
    renderHero(),
    renderSteps(),
    renderSeniorCta(),
    renderStatsBar(),
    renderFooter(),
    renderMatchModal(),
    renderChat(),
  ].join('');

  // Add the toast element
  app.appendChild(createToast());
}

// ===== Bind All Events =====
function bindEvents() {
  // Shared callback: when match flow opens
  const handleOpenMatch = () => openMatchModal();

  // Shared callback: when a senior is accepted
  const handleAcceptSenior = (senior, area) => openChat(senior, area);

  bindNavbarEvents(handleOpenMatch);
  bindHeroEvents(handleOpenMatch);
  bindSeniorCtaEvents();
  bindMatchModalEvents(handleAcceptSenior);
  bindChatEvents();
}

// ===== Initialize =====
function init() {
  renderApp();
  bindEvents();

  // Start animations
  initScrollReveal();
  initNavbarScroll();
  initCounterAnimation();
}

// Boot when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
