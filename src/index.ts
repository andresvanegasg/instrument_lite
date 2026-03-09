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

/**
 * Plugin principal de Instrument Lite.
 *
 * Registra:
 * 1. El panel launcher en la sidebar derecha
 * 2. Un comando por cada instrumento
 * 3. Todos los comandos en el Command Palette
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
        const widget = new MultimeterWidget();
        app.shell.add(widget, 'main');
        app.shell.activateById(widget.id);
      },
    });

    app.commands.addCommand(INSTRUMENTS[1].command, {
      label: INSTRUMENTS[1].name,
      icon: INSTRUMENTS[1].icon,
      execute: () => {
        const widget = new OscilloscopeWidget();
        app.shell.add(widget, 'main');
        app.shell.activateById(widget.id);
      },
    });

    // === 2. Registrar cada instrumento en el Command Palette ===
    INSTRUMENTS.forEach(info => {
      palette.addItem({ command: info.command, category: 'Instrument Lite' });
    });

    // === 3. Crear y registrar el launcher en sidebar derecha ===
    const launcher = new LauncherPanel(app);
    app.shell.add(launcher, 'right', { rank: 1000 });

    // Comando para toggle del launcher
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
