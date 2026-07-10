/**
 * Navbar component
 */
import { showToast } from './toast.js';

export function renderNavbar() {
  return `
    <nav class="navbar" id="navbar">
      <a href="#" class="navbar-brand">
        <div class="logo-icon">in</div>
        <span>TandemMatch</span>
      </a>
      <div class="navbar-actions">
        <button class="btn-nav btn-nav-outline" id="btnJoinMentor">
          Quiero unirme como Mentor
        </button>
        <button class="btn-nav btn-nav-filled" id="btnNavHelp">
          Sácame de este bloqueo 🚀
        </button>
      </div>
    </nav>
  `;
}

export function bindNavbarEvents(openMatchFlow) {
  const btnMentor = document.getElementById('btnJoinMentor');
  const btnHelp = document.getElementById('btnNavHelp');

  if (btnMentor) {
    btnMentor.addEventListener('click', () => {
      showToast('🎉 ¡Registro de Mentor iniciado! Funcionalidad próximamente.');
    });
  }

  if (btnHelp) {
    btnHelp.addEventListener('click', openMatchFlow);
  }
}
