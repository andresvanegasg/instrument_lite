import { LabIcon } from '@jupyterlab/ui-components';

const launcherSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
  <rect x="3" y="3" width="7" height="7" rx="1"/>
  <rect x="14" y="3" width="7" height="7" rx="1"/>
  <rect x="3" y="14" width="7" height="7" rx="1"/>
  <rect x="14" y="14" width="7" height="7" rx="1"/>
</svg>`;

const multimeterSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
  <rect x="3" y="2" width="18" height="20" rx="2"/>
  <path d="M12 6a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/>
  <path d="M10 10l4-4"/>
  <line x1="8" y1="18" x2="10" y2="18"/>
  <line x1="14" y1="18" x2="16" y2="18"/>
</svg>`;

const oscilloscopeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
  <rect x="2" y="3" width="20" height="16" rx="2"/>
  <polyline points="5,13 8,9 11,15 14,7 17,13 19,11"/>
  <line x1="8" y1="22" x2="8" y2="19"/>
  <line x1="16" y1="22" x2="16" y2="19"/>
</svg>`;

export const launcherIcon = new LabIcon({
  name: 'instrument-lite:launcher',
  svgstr: launcherSvg,
});

export const multimeterIcon = new LabIcon({
  name: 'instrument-lite:multimeter',
  svgstr: multimeterSvg,
});

export const oscilloscopeIcon = new LabIcon({
  name: 'instrument-lite:oscilloscope',
  svgstr: oscilloscopeSvg,
});
