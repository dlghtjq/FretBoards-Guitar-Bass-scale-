// FretBoards desktop: remote web UI, isolated and sandboxed renderer.
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const APP_URL = 'https://dlghtjq.github.io/FretBoards-Guitar-Bass-scale-/';
function isAppUrl(raw) {
  try { const u = new URL(raw); return u.origin === 'https://dlghtjq.github.io' && u.pathname.startsWith('/FretBoards-Guitar-Bass-scale-/'); } catch { return false; }
}
function openExternal(raw) {
  try { const u = new URL(raw); if (['https:', 'http:', 'mailto:'].includes(u.protocol)) shell.openExternal(raw); } catch {}
}
const OFFLINE_PAGE = 'data:text/html;charset=utf-8,' + encodeURIComponent(`<!DOCTYPE html><html lang="ko"><meta charset="UTF-8"><title>FretBoards</title><style>body{background:#F4F1EB;color:#1E1B18;font:16px 'Malgun Gothic',sans-serif;display:grid;place-items:center;height:90vh}a{color:#BA4B2B}</style><main><h1>FretBoards</h1><p>처음 실행할 때는 인터넷 연결이 필요합니다.</p><p>연결을 확인한 후 다시 시도해 주세요.</p><a href="${APP_URL}">다시 시도</a></main></html>`);
let mainWindow;
function createWindow() {
  mainWindow = new BrowserWindow({ width:1440, height:900, minWidth:360, minHeight:560, title:'FretBoards', backgroundColor:'#F4F1EB', icon:path.join(__dirname,'icon.png'), autoHideMenuBar:true, webPreferences:{nodeIntegration:false, contextIsolation:true, sandbox:true, webSecurity:true} });
  Menu.setApplicationMenu(null);
  mainWindow.webContents.session.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
  mainWindow.webContents.setWindowOpenHandler(({url}) => { if (isAppUrl(url)) mainWindow.loadURL(url); else openExternal(url); return {action:'deny'}; });
  mainWindow.webContents.on('will-navigate', (event,url) => { if (!isAppUrl(url)) { event.preventDefault(); openExternal(url); } });
  mainWindow.webContents.on('will-redirect', (event,url) => { if (!isAppUrl(url)) { event.preventDefault(); openExternal(url); } });
  mainWindow.webContents.on('will-attach-webview', event => event.preventDefault());
  mainWindow.webContents.on('did-fail-load', (_e,code,_desc,url,isMainFrame) => { if (isMainFrame && code !== -3 && isAppUrl(url)) mainWindow.loadURL(OFFLINE_PAGE).catch(()=>{}); });
  mainWindow.loadURL(APP_URL).catch(()=>{});
}
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if(mainWindow){ if(mainWindow.isMinimized()) mainWindow.restore(); mainWindow.focus(); } });
  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
