// Vellum desktop app: opens the sketch studio in its own window, fully offline.
const { app, BrowserWindow, protocol, net, shell, Menu, session } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, 'app');
const REPO = 'https://github.com/Sisyphus22/vellum-sketch';

// A private scheme gives the app a fixed origin, so drawings, pens, palettes
// and canvases saved in the browser storage stay put between launches.
protocol.registerSchemesAsPrivileged([
  { scheme: 'vellum', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }
]);

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#2b2b29',
    title: 'Vellum',
    icon: path.join(ROOT, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, spellcheck: false }
  });
  // Links open in the normal web browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('vellum://')) {
      e.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });
  win.loadURL('vellum://app/index.html');
}

// No Undo/Redo or shortcut-stealing items here: Vellum handles Ctrl+Z, Ctrl+S and friends itself.
function buildMenu() {
  const mac = process.platform === 'darwin';
  const template = [
    ...(mac ? [{ role: 'appMenu' }] : [{ label: 'File', submenu: [{ role: 'quit', label: 'Quit Vellum' }] }]),
    { label: 'Edit', submenu: [{ role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] },
    { label: 'View', submenu: [{ role: 'reload' }, { role: 'togglefullscreen' }] },
    { role: 'windowMenu' },
    { label: 'Help', submenu: [
      { label: 'Vellum on GitHub', click: () => shell.openExternal(REPO) },
      { label: 'Report a problem', click: () => shell.openExternal(REPO + '/issues') }
    ] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  protocol.handle('vellum', (req) => {
    const u = new URL(req.url);
    const file = path.normalize(path.join(ROOT, decodeURIComponent(u.pathname)));
    if (!file.startsWith(ROOT)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  // Saving a sketch or a PNG asks where to put it.
  session.defaultSession.on('will-download', (e, item) => {
    item.setSaveDialogOptions({
      title: 'Save from Vellum',
      defaultPath: path.join(app.getPath('documents'), item.getFilename())
    });
  });
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => {
    cb(['clipboard-read', 'clipboard-sanitized-write', 'fullscreen'].includes(permission));
  });
  buildMenu();
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
