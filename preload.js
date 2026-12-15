const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('bookshelf', {
  loadData: () => ipcRenderer.invoke('data:load'),
  saveData: (data) => ipcRenderer.invoke('data:save', data),
  exportFile: (jsonText) => ipcRenderer.invoke('export:save', jsonText),
  importFile: () => ipcRenderer.invoke('import:open')
});
