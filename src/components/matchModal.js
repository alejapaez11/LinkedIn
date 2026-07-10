/**
 * Match Modal component — handles the full match flow:
 * 1. Area selection
 * 2. Matching animation
 * 3. Senior profile display
 */
import { seniorDB, areaIcons } from '../data/mockData.js';

let currentArea = null;
let currentSeniorIndex = 0;
let currentSenior = null;
let onAcceptCallback = null;

export function renderMatchModal() {
  return `
    <div class="modal-overlay" id="matchModal">
      <div class="modal">
        <div class="modal-header">
          <h2 id="modalTitle">¿En qué área necesitas ayuda?</h2>
          <button class="modal-close" id="modalCloseBtn">✕</button>
        </div>
        <div class="modal-body" id="modalBody"></div>
      </div>
    </div>
  `;
}

export function bindMatchModalEvents(acceptCallback) {
  onAcceptCallback = acceptCallback;

  const overlay = document.getElementById('matchModal');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMatchModal);
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeMatchModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMatchModal();
  });
}

export function openMatchModal() {
  const modal = document.getElementById('matchModal');
  if (modal) {
    modal.classList.add('active');
    showAreaSelection();
  }
}

export function closeMatchModal() {
  const modal = document.getElementById('matchModal');
  if (modal) {
    modal.classList.remove('active');
  }
  currentArea = null;
  currentSeniorIndex = 0;
}

export function getCurrentSenior() {
  return currentSenior;
}

export function getCurrentArea() {
  return currentArea;
}

function showAreaSelection() {
  document.getElementById('modalTitle').textContent = '¿En qué área necesitas ayuda?';
  const body = document.getElementById('modalBody');
  const areas = Object.keys(seniorDB);

  body.innerHTML = `
    <p style="color: var(--gray-600); font-size: 0.9rem; margin-bottom: 20px;">
      Selecciona la disciplina en la que estás bloqueado y te conectaremos con un experto.
    </p>
    <div class="area-grid" id="areaGrid"></div>
  `;

  const grid = document.getElementById('areaGrid');
  areas.forEach((area) => {
    const btn = document.createElement('button');
    btn.className = 'area-btn';
    btn.innerHTML = `
      <span class="area-icon">${areaIcons[area]}</span>
      <span class="area-name">${area}</span>
      <span class="area-count">${seniorDB[area].length} seniors disponibles</span>
    `;
    btn.addEventListener('click', () => selectArea(area));
    grid.appendChild(btn);
  });
}

function selectArea(area) {
  currentArea = area;
  currentSeniorIndex = 0;
  showMatchingAnimation(area);
}

function showMatchingAnimation(area) {
  document.getElementById('modalTitle').textContent = 'Buscando tu match ideal...';
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <div class="matching-screen">
      <div class="matching-spinner"></div>
      <h3>Analizando perfiles de ${area}</h3>
      <p>Filtrando seniors disponibles en tiempo real...</p>
    </div>
  `;
  setTimeout(() => showSeniorProfile(), 1800);
}

function showSeniorProfile() {
  const seniors = seniorDB[currentArea];
  if (currentSeniorIndex >= seniors.length) {
    currentSeniorIndex = 0;
  }
  currentSenior = seniors[currentSeniorIndex];

  document.getElementById('modalTitle').textContent = '¡Match encontrado!';
  const body = document.getElementById('modalBody');

  body.innerHTML = `
    <div class="profile-card">
      <div class="match-badge">✅ Match en ${currentArea}</div>
      <div class="profile-avatar">
        <div style="width:100%;height:100%;background:${currentSenior.color};display:flex;align-items:center;justify-content:center;color:white;font-size:2.2rem;font-weight:800;">
          ${currentSenior.initials}
        </div>
      </div>
      <div class="profile-name">${currentSenior.name}</div>
      <div class="profile-role">${currentSenior.role}</div>
      <div class="profile-company">${currentSenior.company}</div>
      <div class="profile-rating">
        <span class="stars">${'★'.repeat(Math.round(currentSenior.rating))}</span>
        <span>${currentSenior.rating} (${currentSenior.reviews} reseñas)</span>
      </div>
      <div class="profile-experience">${currentSenior.experience}</div>
      <div class="profile-skills">
        ${currentSenior.skills.map((s) => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
      <div class="profile-actions">
        <button class="btn-accept" id="btnAcceptSenior">
          Pedir ayuda a ${currentSenior.name.split(' ')[0]} 🤝
        </button>
        <button class="btn-skip" id="btnSkipSenior">
          🔄 Ver otro experto en ${currentArea}
        </button>
      </div>
    </div>
  `;

  document.getElementById('btnAcceptSenior').addEventListener('click', () => {
    const senior = currentSenior;
    const area = currentArea;
    closeMatchModal();
    if (onAcceptCallback) onAcceptCallback(senior, area);
  });

  document.getElementById('btnSkipSenior').addEventListener('click', nextSenior);
}

function nextSenior() {
  currentSeniorIndex++;
  const seniors = seniorDB[currentArea];
  if (currentSeniorIndex >= seniors.length) {
    currentSeniorIndex = 0;
  }
  const body = document.getElementById('modalBody');
  body.style.opacity = '0';
  body.style.transition = 'opacity 0.25s ease';
  setTimeout(() => {
    showSeniorProfile();
    body.style.opacity = '1';
  }, 250);
}
