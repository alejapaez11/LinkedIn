/**
 * Senior call-to-action section component
 */
import { showToast } from './toast.js';

export function renderSeniorCta() {
  return `
    <section class="senior-section" id="seniors">
      <div class="senior-content reveal">
        <p class="section-label">Para profesionales con experiencia</p>
        <h2 class="section-title">¿Eres perfil Senior en tu área?</h2>
        <blockquote class="senior-quote">
          "Tu experiencia acumulada es el atajo de alguien más."
        </blockquote>
        <p class="senior-desc">
          Ayuda a impulsar a la próxima generación de profesionales resolviendo
          dudas puntuales en tus tiempos libres. Fortalece tu marca personal y
          amplía tu red de contactos.
        </p>
        <button class="btn-senior" id="btnSeniorJoin">
          Quiero unirme como Mentor
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </section>
  `;
}

export function bindSeniorCtaEvents() {
  const btn = document.getElementById('btnSeniorJoin');
  if (btn) {
    btn.addEventListener('click', () => {
      showToast('🎉 ¡Registro de Mentor iniciado! Funcionalidad próximamente.');
    });
  }
}
