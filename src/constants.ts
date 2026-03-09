import { LabIcon } from '@jupyterlab/ui-components';
import { multimeterIcon, oscilloscopeIcon } from './icons';

/**
 * Definición de un instrumento disponible en el launcher.
 */
export interface IInstrumentInfo {
  id: string;
  name: string;
  description: string;
  icon: LabIcon;
  command: string;
}

/**
 * Registro de instrumentos disponibles.
 * Para añadir uno nuevo: agregar entrada aquí + crear su widget.
 */
export const INSTRUMENTS: IInstrumentInfo[] = [
  {
    id: 'multimeter',
    name: 'Multímetro',
    description: 'Medir voltaje, corriente y resistencia',
    icon: multimeterIcon,
    command: 'instrument-lite:open-multimeter',
  },
  {
    id: 'oscilloscope',
    name: 'Osciloscopio',
    description: 'Visualizar señales en tiempo real',
    icon: oscilloscopeIcon,
    command: 'instrument-lite:open-oscilloscope',
  },
];

export const PLUGIN_ID = 'instrument_lite:plugin';
export const LAUNCHER_COMMAND = 'instrument-lite:toggle-launcher';
