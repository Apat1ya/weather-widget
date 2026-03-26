const { app, BrowserWindow } = require("electron");
const fetch = require(`node-fetch`);
const path = require(`path`);

const apiKey = `0d8f542dffeb23b3d1a6a300a64ef4fe`;
const city = `Vinnitsya`;
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ru`;

function createWindow() {
  const win = new BrowserWindow({
  width: 300,
  height: 350,
  resizable: true,
  frame: false,        
  transparent: true, 
  alwaysOnTop: false,
  resizable: false,
  webPreferences: {
    nodeIntegration: true,
    contextIsolation: false,
    preload: path.join(__dirname, 'preload.js')
  }
});
  win.webContents.openDevTools();
 win.loadFile("index.html");
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
