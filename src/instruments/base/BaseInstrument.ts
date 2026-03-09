import { Widget } from '@lumino/widgets';
import { LabIcon } from '@jupyterlab/ui-components';

/**
 * Clase base para todos los instrumentos.
 * Cada instrumento hereda de esta clase y sobrescribe renderContent().
 */
export abstract class BaseInstrument extends Widget {
  constructor(options: { id: string; label: string; icon: LabIcon }) {
    super();
    this.id = `instrument-lite-${options.id}-${Date.now()}`;
    this.title.label = options.label;
    this.title.icon = options.icon;
    this.title.closable = true;
    this.addClass('il-instrument-widget');

    // Estructura HTML base
    this.node.innerHTML = `
      <div class="il-widget">
        <div class="il-widget__header">
          <h3 class="il-widget__title">${options.label}</h3>
          <div class="il-widget__status">
            <span class="il-dot il-dot--disconnected"></span>
            <span>Simulado</span>
          </div>
        </div>
        <div class="il-widget__body" id="${this.id}-body">
        </div>
      </div>
    `;
  }

  /**
   * Se llama cuando el widget se adjunta al DOM.
   * Aquí cada instrumento renderiza su contenido.
   */
  onAfterAttach(): void {
    const body = this.node.querySelector(`#${this.id}-body`);
    if (body) {
      this.renderContent(body as HTMLElement);
    }
  }

  /**
   * Cada instrumento implementa su propia UI aquí.
   */
  protected abstract renderContent(container: HTMLElement): void;

  /**
   * Limpieza al cerrar el widget.
   */
  onBeforeDetach(): void {
    this.cleanup();
  }

  protected cleanup(): void {
    // Sobrescribir en subclases si hay timers/websockets que limpiar
  }
}
