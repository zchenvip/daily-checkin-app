const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveDialog: (options) => ipcRenderer.invoke('save-dialog', options),
  isElectron: true,
  platform: process.platform
});
