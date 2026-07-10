/**
 * Statistics band component
 */

export function renderStatsBar() {
  return `
    <section class="stats-band" id="stats">
      <div class="stats-grid">
        <div class="stat-item reveal">
          <div class="stat-value" data-target="10000">+0</div>
          <div class="stat-label">Dudas Resueltas</div>
        </div>
        <div class="stat-item reveal">
          <div class="stat-value">4.9 / 5</div>
          <div class="stat-label">Calificación Match</div>
        </div>
        <div class="stat-item reveal">
          <div class="stat-value">12 min</div>
          <div class="stat-label">Tiempo de Conexión</div>
        </div>
      </div>
    </section>
  `;
}
