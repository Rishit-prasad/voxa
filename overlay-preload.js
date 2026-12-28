const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('voxaOverlay', {
  onState: cb => ipcRenderer.on('overlay.state', (_, s) => cb(s)),
  onLevel: cb => ipcRenderer.on('overlay.level', (_, v) => cb(v))
});
