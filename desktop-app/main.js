const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 380,
    minHeight: 600,
    backgroundColor: '#fdf4f6',
    title: '每日打卡 · Daily Check-in',
    titleBarStyle: 'hiddenInset',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      allowRunningInsecureContent: true,
      webviewTag: false
    }
  });

  mainWindow.loadFile('index.html');

  // 窗口关闭时清空引用（macOS 以外）
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// 应用 ready
app.whenReady().then(() => {
  createWindow();

  // macOS 激活 Dock 图标时重新创建
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 所有窗口关闭时退出（macOS 除外）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// 可选：处理来自 index.html 的保存对话框请求
const { ipcMain } = require('electron');
ipcMain.handle('save-dialog', async (event, { defaultPath }) => {
  const result = await dialog.showSaveDialog(mainWindow, {
    defaultPath: defaultPath || document.title,
    filters: [{ name: 'Word 文档', extensions: ['docx'] }]
  });
  return result.filePath || null;
});
