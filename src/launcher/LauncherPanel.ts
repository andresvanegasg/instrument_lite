import { Widget } from '@lumino/widgets';
import { JupyterFrontEnd } from '@jupyterlab/application';
import { launcherIcon } from '../icons';
import { INSTRUMENTS, IInstrumentInfo } from '../constants';

/**
 * Panel lateral derecho que muestra la lista de instrumentos disponibles.
 * Al hacer clic en un instrumento, ejecuta su comando para abrirlo.
 */
export class LauncherPanel extends Widget {
  private _app: JupyterFrontEnd;

  constructor(app: JupyterFrontEnd) {
    super();
    this._app = app;
    this.id = 'instrument-lite-launcher';
    this.title.label = 'Instrumentos';
    this.title.icon = launcherIcon;
    this.title.closable = false;
    this.addClass('il-launcher');

    this.buildUI();
  }

  private buildUI(): void {
    // Header
    const header = document.createElement('div');
    header.className = 'il-launcher__header';
    header.innerHTML = `
      <h2 class="il-launcher__title">🎛️ Instrument Lite</h2>
      <p class="il-launcher__subtitle">Selecciona un instrumento</p>
    `;
    this.node.appendChild(header);

    // Lista de instrumentos
    const list = document.createElement('div');
    list.className = 'il-launcher__list';

    INSTRUMENTS.forEach(info => {
      const card = this.createCard(info);
      list.appendChild(card);
    });

    this.node.appendChild(list);
  }

  private createCard(info: IInstrumentInfo): HTMLElement {
    const card = document.createElement('div');
    card.className = 'il-launcher__card';
    card.title = info.description;

    // Icono
    const iconDiv = document.createElement('div');
    iconDiv.className = 'il-launcher__card-icon';
    info.icon.element({ container: iconDiv, height: '32px', width: '32px' });

    // Texto
    const textDiv = document.createElement('div');
    textDiv.className = 'il-launcher__card-text';
    textDiv.innerHTML = `
      <span class="il-launcher__card-name">${info.name}</span>
      <span class="il-launcher__card-desc">${info.description}</span>
    `;

    card.appendChild(iconDiv);
    card.appendChild(textDiv);

    // Click → abrir instrumento
    card.addEventListener('click', () => {
      this._app.commands.execute(info.command);
    });

    return card;
  }
}
