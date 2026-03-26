const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('weatherAPI', {
  sendWeather: (callback) => ipcRenderer.on('weather-data', callback)
});
