/**
 * Steps section component
 */

export function renderSteps() {
  return `
    <section class="steps-section" id="steps">
      <div class="container">
        <p class="section-label">Así de fácil</p>
        <h2 class="section-title">Hacer match te tomará 3 pasos sencillos</h2>
        <div class="steps-grid">
          <div class="step-card reveal">
            <div class="step-number">1</div>
            <h3>Define tu reto</h3>
            <p>Selecciona la disciplina o tecnología exacta en la que estás atascado.</p>
            <div class="step-tags">
              <span class="step-tag">Código</span>
              <span class="step-tag">Arquitectura</span>
              <span class="step-tag">Agile</span>
              <span class="step-tag">UX/UI</span>
            </div>
          </div>
          <div class="step-card reveal">
            <div class="step-number">2</div>
            <h3>Match inteligente</h3>
            <p>Nuestro sistema filtra los perfiles Senior disponibles en tiempo real que dominan tu problema.</p>
            <div class="step-tags">
              <span class="step-tag">Filtro por área</span>
              <span class="step-tag">Tiempo real</span>
            </div>
          </div>
          <div class="step-card reveal">
            <div class="step-number">3</div>
            <h3>¡Lanza tu duda!</h3>
            <p>Presionas el botón, te conectas a una sesión relámpago de chat o videollamada y destrabas tu día de trabajo.</p>
            <div class="step-tags">
              <span class="step-tag">Chat</span>
              <span class="step-tag">Videollamada</span>
              <span class="step-tag">Instantáneo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
