import { multimeterIcon } from '../../icons';
import { BaseInstrument } from '../base/BaseInstrument';

/**
 * Instrumento: Multímetro Digital
 * Muestra lectura de voltaje, corriente y resistencia.
 */
export class MultimeterWidget extends BaseInstrument {
  private _interval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    super({
      id: 'multimeter',
      label: 'Multímetro',
      icon: multimeterIcon,
    });
  }

  protected renderContent(container: HTMLElement): void {
    container.innerHTML = `
      <div class="il-multimeter">
        <div class="il-multimeter__display">
          <span class="il-multimeter__value" id="${this.id}-value">0.000</span>
          <span class="il-multimeter__unit" id="${this.id}-unit">V DC</span>
        </div>
        <div class="il-multimeter__modes">
          <button class="il-multimeter__mode il-multimeter__mode--active" data-mode="vdc">V DC</button>
          <button class="il-multimeter__mode" data-mode="vac">V AC</button>
          <button class="il-multimeter__mode" data-mode="adc">A DC</button>
          <button class="il-multimeter__mode" data-mode="ohm">Ω</button>
        </div>
        <div class="il-multimeter__info">
          <p>GPIO: Pin analógico (requiere ADC externo)</p>
        </div>
      </div>
    `;

    // Eventos de los botones de modo
    const buttons = container.querySelectorAll('.il-multimeter__mode');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('il-multimeter__mode--active'));
        btn.classList.add('il-multimeter__mode--active');
        this.changeMode(btn.getAttribute('data-mode') || 'vdc');
      });
    });

    // Simulación de lecturas
    this.startSimulation();
  }

  private changeMode(mode: string): void {
    const unitEl = this.node.querySelector(`#${this.id}-unit`);
    if (!unitEl) return;

    const units: Record<string, string> = {
      vdc: 'V DC',
      vac: 'V AC',
      adc: 'A DC',
      ohm: 'Ω',
    };
    unitEl.textContent = units[mode] || 'V DC';
  }

  private startSimulation(): void {
    this._interval = setInterval(() => {
      const valueEl = this.node.querySelector(`#${this.id}-value`);
      if (valueEl) {
        // Simular lectura con ruido
        const base = 3.3 + (Math.random() - 0.5) * 0.1;
        valueEl.textContent = base.toFixed(3);
      }
    }, 500);
  }

  protected cleanup(): void {
    if (this._interval) {
      clearInterval(this._interval);
      this._interval = null;
    }
  }
}
