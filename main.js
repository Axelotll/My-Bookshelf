const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow = null;

function dataFile() {
  return path.join(app.getPath('userData'), 'bookshelf-data.json');
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1240,
    height: 860,
    minWidth: 380,
    minHeight: 560,
    backgroundColor: '#101827',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'));
}

function setupAutoUpdate() {
  if (!app.isPackaged) return;
  let autoUpdater;
  try {
    ({ autoUpdater } = require('electron-updater'));
  } catch (e) {
    return;
  }
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-downloaded', (info) => {
    dialog.showMessageBox(mainWindow, {
      type: 'info',
      title: 'My Bookshelf',
      message: `Versi baru ${info.version} sudah diunduh.`,
      detail: 'Restart aplikasi sekarang untuk memasang update? / Restart now to install the update?',
      buttons: ['Restart sekarang', 'Nanti saja'],
      defaultId: 0,
      cancelId: 1
    }).then(({ response }) => {
      if (response === 0) autoUpdater.quitAndInstall(true, true); // senyap, tanpa wizard, buka lagi setelahnya
    });
  });
  autoUpdater.on('error', () => { /* diam saja, coba lagi saat launch berikutnya */ });
  autoUpdater.checkForUpdates().catch(() => {});
}

ipcMain.handle('data:load', async () => {
  try {
    const raw = await fs.promises.readFile(dataFile(), 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
});

ipcMain.handle('data:save', async (_evt, data) => {
  await fs.promises.mkdir(path.dirname(dataFile()), { recursive: true });
  const tmp = dataFile() + '.tmp';
  await fs.promises.writeFile(tmp, JSON.stringify(data), 'utf8');
  await fs.promises.rename(tmp, dataFile());
  return true;
});

ipcMain.handle('export:save', async (_evt, jsonText) => {
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
    title: 'Export My Bookshelf',
    defaultPath: `my-bookshelf-backup-${new Date().toISOString().slice(0, 10)}.json`,
    filters: [{ name: 'JSON', extensions: ['json'] }]
  });
  if (canceled || !filePath) return { saved: false };
  await fs.promises.writeFile(filePath, jsonText, 'utf8');
  return { saved: true, filePath };
});

ipcMain.handle('import:open', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    title: 'Import My Bookshelf',
    properties: ['openFile'],
    filters: [{ name: 'JSON', extensions: ['json'] }]
  });
  if (canceled || !filePaths.length) return { opened: false };
  const text = await fs.promises.readFile(filePaths[0], 'utf8');
  return { opened: true, text };
});

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdate();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
