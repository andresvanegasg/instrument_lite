import { oscilloscopeIcon } from '../../icons';
import { BaseInstrument } from '../base/BaseInstrument';

/**
 * Instrumento: Osciloscopio
 * Dibuja señal en canvas con controles de frecuencia y amplitud.
 */
export class OscilloscopeWidget extends BaseInstrument {
  private _animationId: number | null = null;
  private _frequency = 2;
  private _amplitude = 50;
  private _phase = 0;

  constructor() {
    super({
      id: 'oscilloscope',
      label: 'Osciloscopio',
      icon: oscilloscopeIcon,
    });
  }

  protected renderContent(container: HTMLElement): void {
    container.innerHTML = `
      <div class="il-oscilloscope">
        <canvas class="il-oscilloscope__canvas" id="${this.id}-canvas" width="500" height="250"></canvas>
        <div class="il-oscilloscope__controls">
          <div class="il-oscilloscope__control">
            <label>Frecuencia: <span id="${this.id}-freq-val">${this._frequency}</span> Hz</label>
            <input type="range" id="${this.id}-freq" min="1" max="20" value="${this._frequency}" />
          </div>
          <div class="il-oscilloscope__control">
            <label>Amplitud: <span id="${this.id}-amp-val">${this._amplitude}</span>%</label>
            <input type="range" id="${this.id}-amp" min="10" max="100" value="${this._amplitude}" />
          </div>
        </div>
        <div class="il-oscilloscope__info">
          <span>Timebase: 10ms/div</span>
          <span>Trigger: Auto</span>
        </div>
      </div>
    `;

    // Eventos de controles
    const freqSlider = container.querySelector(`#${this.id}-freq`) as HTMLInputElement;
    const ampSlider = container.querySelector(`#${this.id}-amp`) as HTMLInputElement;

    freqSlider?.addEventListener('input', () => {
      this._frequency = Number(freqSlider.value);
      const label = container.querySelector(`#${this.id}-freq-val`);
      if (label) label.textContent = String(this._frequency);
    });

    ampSlider?.addEventListener('input', () => {
      this._amplitude = Number(ampSlider.value);
      const label = container.querySelector(`#${this.id}-amp-val`);
      if (label) label.textContent = String(this._amplitude);
    });

    // Iniciar animación
    this.startDrawing();
  }

  private startDrawing(): void {
    const canvas = this.node.querySelector(`#${this.id}-canvas`) as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const mid = h / 2;

      // Fondo oscuro tipo osciloscopio
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, w, h);

      // Grilla
      ctx.strokeStyle = '#2d2d44';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < w; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 25) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Línea central
      ctx.strokeStyle = '#444466';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, mid);
      ctx.lineTo(w, mid);
      ctx.stroke();

      // Señal
      ctx.strokeStyle = '#00ff88';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#00ff88';
      ctx.shadowBlur = 4;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const t = (x / w) * Math.PI * 2 * this._frequency + this._phase;
        const y = mid - Math.sin(t) * (this._amplitude / 100) * (h / 2 - 10);
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      this._phase += 0.05;
      this._animationId = requestAnimationFrame(draw);
    };

    draw();
  }

  protected cleanup(): void {
    if (this._animationId) {
      cancelAnimationFrame(this._animationId);
      this._animationId = null;
    }
  }
}
