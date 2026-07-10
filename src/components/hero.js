/**
 * Hero section component
 */

export function renderHero() {
  return `
    <section class="hero" id="hero">
      <div class="hero-content">
        <div class="hero-badge hero-animate-1">
          <span class="dot"></span>
          +230 Seniors disponibles ahora mismo
        </div>
        <h1 class="hero-animate-2">
          Resuelve tus dudas profesionales con la guía de un perfil <span>Senior</span>
        </h1>
        <p class="subtitle hero-animate-3">
          Conéctate instantáneamente con expertos listos para guiarte en tus retos
          de ingeniería, gestión y tecnología. Sin rodeos, directo a la solución.
        </p>
        <div class="hero-cta hero-animate-4">
          <button class="btn-hero" id="btnHero">
            ¡Ayúdame! 🚀
          </button>
          <span class="hero-support">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Respuesta promedio en menos de 15 minutos por profesionales verificados.
          </span>
        </div>
      </div>
    </section>
  `;
}

export function bindHeroEvents(openMatchFlow) {
  const btnHero = document.getElementById('btnHero');
  if (btnHero) {
    btnHero.addEventListener('click', openMatchFlow);
  }
}
