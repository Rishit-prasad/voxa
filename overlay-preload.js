const { ipcRenderer } = require('electron');
window.voxaOverlay = {
  onState: cb => ipcRenderer.on('overlay.state', (_, s) => cb(s)),
  onLevel: cb => ipcRenderer.on('overlay.level', (_, v) => cb(v))
};
