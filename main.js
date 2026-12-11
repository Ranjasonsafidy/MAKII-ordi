// MAKII desktop (Windows / macOS / Linux): opens the game (game/index.html, one self-contained file) in a window.
// Security: sandboxed renderer, no Node in the page, no new windows, no navigation away from the game,
// every permission request refused, only the links listed in ads-config.json can be opened (in the normal browser).
const { app, BrowserWindow, Menu, shell, ipcMain, session } = require('electron');
const path = require('path');

const ADS = (() => {
  try {
    const raw = require('./ads-config.json');
    const ok = (u) => (typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u) ? u : '');
    return { playStore: ok(raw.playStore), appStore: ok(raw.appStore), website: ok(raw.website), download: ok(raw.download) };
  } catch { return {}; }
})();

app.enableSandbox();
if (!app.requestSingleInstanceLock()) app.quit();

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 640,
    minHeight: 480,
    title: 'MAKII',
    backgroundColor: '#2b1840',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      webviewTag: false,
      spellcheck: false,
      devTools: !app.isPackaged,
    },
  });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'game', 'index.html'));

  // F11 = full screen, Esc leaves full screen (the game uses P to pause)
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    else if (input.key === 'Escape' && win.isFullScreen()) win.setFullScreen(false);
  });

  if (process.env.MAKII_SMOKE && !app.isPackaged) smokeTest(win, process.env.MAKII_SMOKE);
}

// Locks: no pop-ups, no navigation away from the game file, no embedded <webview>.
app.on('web-contents-created', (_e, contents) => {
  contents.setWindowOpenHandler(() => ({ action: 'deny' }));
  contents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) e.preventDefault(); });
  contents.on('will-redirect', (e, url) => { if (!url.startsWith('file:')) e.preventDefault(); });
  contents.on('will-attach-webview', (e) => e.preventDefault());
});

// House ads: the page only gets the list of links; opening goes through this allow-list.
ipcMain.handle('makii-ads', () => ADS);
ipcMain.on('makii-open', (_e, key) => {
  const url = Object.prototype.hasOwnProperty.call(ADS, key) ? ADS[key] : '';
  if (url) shell.openExternal(url);
});

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  // camera, microphone, location, notifications, clipboard…: MAKII needs none of them
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => app.quit());

// Development only: `MAKII_SMOKE=<folder> npx electron .` writes screenshots + console log, then quits.
function smokeTest(w, dir) {
  const fs = require('fs');
  const log = [];
  w.webContents.on('console-message', (e) => log.push(`[${e.level}] ${e.message}`));
  const shot = (name) => w.webContents.capturePage().then((img) => fs.writeFileSync(path.join(dir, name), img.toPNG()));
  w.webContents.once('did-finish-load', async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    await wait(5000); await shot('1-menu.png');
    await w.webContents.executeJavaScript("document.getElementById('play').click()");
    await wait(2500); await shot('2-playing.png');
    const state = await w.webContents.executeJavaScript("JSON.stringify({ad: document.getElementById('makiiAd')?.className, w: innerWidth})");
    log.push('while playing: ' + state);
    fs.writeFileSync(path.join(dir, 'console.txt'), log.join('\n'));
    app.quit();
  });
}
