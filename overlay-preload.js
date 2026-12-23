const { ipcRenderer } = require('electron');
window.voxaOverlay = { onState: cb => ipcRenderer.on('overlay.state', (_, s) => cb(s)) };
