import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin,
} from '@jupyterlab/application';

import { ICommandPalette } from '@jupyterlab/apputils';
import { launcherIcon } from './icons';
import { INSTRUMENTS, PLUGIN_ID, LAUNCHER_COMMAND } from './constants';
import { LauncherPanel } from './launcher/LauncherPanel';
import { MultimeterWidget } from './instruments/multimeter/MultimeterWidget';
import { OscilloscopeWidget } from './instruments/oscilloscope/OscilloscopeWidget';
import { BaseInstrument } from './instruments/base/BaseInstrument';

/**
 * Registro de instancias activas.
 */
const activeWidgets = new Map<string, BaseInstrument>();

/**
 * Abre un instrumento o lo reactiva si ya existe.
 */
function openOrActivate(
  app: JupyterFrontEnd,
  id: string,
  factory: () => BaseInstrument
): void {
  const existing = activeWidgets.get(id);

  // Si existe y está vivo, reactivar
  if (existing && !existing.isDisposed) {
    app.shell.activateById(existing.id);
    return;
  }

  // Limpiar referencia vieja si quedó
  activeWidgets.delete(id);

  // Crear nueva instancia
  const widget = factory();

  // Limpiar registro cuando se cierre
  widget.disposed.connect(() => {
    activeWidgets.delete(id);
    console.log(`🗑️ ${id} cerrado y limpiado del registro`);
  });

  activeWidgets.set(id, widget);
  app.shell.add(widget, 'main');
  app.shell.activateById(widget.id);
  console.log(`🎛️ ${id} abierto`);
}

/**
 * Plugin principal de Instrument Lite.
 */
const plugin: JupyterFrontEndPlugin<void> = {
  id: PLUGIN_ID,
  description: 'Panel de instrumentos virtuales para control GPIO',
  autoStart: true,
  requires: [ICommandPalette],

  activate: (app: JupyterFrontEnd, palette: ICommandPalette) => {
    console.log('✅ instrument_lite activated!');

    // === 1. Registrar comandos de instrumentos ===
    app.commands.addCommand(INSTRUMENTS[0].command, {
      label: INSTRUMENTS[0].name,
      icon: INSTRUMENTS[0].icon,
      execute: () => {
        openOrActivate(app, 'multimeter', () => new MultimeterWidget());
      },
    });

    app.commands.addCommand(INSTRUMENTS[1].command, {
      label: INSTRUMENTS[1].name,
      icon: INSTRUMENTS[1].icon,
      execute: () => {
        openOrActivate(app, 'oscilloscope', () => new OscilloscopeWidget());
      },
    });

    // === 2. Command Palette ===
    INSTRUMENTS.forEach(info => {
      palette.addItem({ command: info.command, category: 'Instrument Lite' });
    });

    // === 3. Launcher en sidebar derecha ===
    const launcher = new LauncherPanel(app);
    app.shell.add(launcher, 'right', { rank: 1000 });

    app.commands.addCommand(LAUNCHER_COMMAND, {
      label: 'Mostrar Instrumentos',
      icon: launcherIcon,
      execute: () => {
        app.shell.activateById(launcher.id);
      },
    });
    palette.addItem({ command: LAUNCHER_COMMAND, category: 'Instrument Lite' });

    console.log('🎛️ Launcher registrado en sidebar derecha');
  },
};

export default plugin;
