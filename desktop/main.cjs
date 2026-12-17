// Electron shell for the Windows and Linux builds. It serves the bundled game files
// over a private cyberdash:// scheme (ES modules + localStorage work), opens no network server
// and blocks every navigation outside the game.
const { app, BrowserWindow, Menu, net, protocol } = require("electron");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { resolveAsset } = require("./paths.cjs");

protocol.registerSchemesAsPrivileged([
  {
    scheme: "cyberdash",
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true },
  },
]);

const origin = "cyberdash://app";
let game;

app.whenReady().then(() => {
  const root = path.join(app.getAppPath(), "game");
  protocol.handle("cyberdash", (request) => {
    const asset = resolveAsset(root, request.url);
    return asset ? net.fetch(pathToFileURL(asset).href) : new Response("Not found", { status: 404 });
  });

  game = new BrowserWindow({
    title: "Cyber Dash",
    width: 1376,
    height: 768,
    minWidth: 800,
    minHeight: 450,
    backgroundColor: "#050508",
    autoHideMenuBar: true,
    show: false,
    icon: path.join(root, "docs/images/icon-512.png"),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, webSecurity: true },
  });
  game.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  game.webContents.on("will-navigate", (event, url) => {
    if (!resolveAsset(root, url)) event.preventDefault();
  });
  game.webContents.session.setPermissionRequestHandler((_c, permission, callback) =>
    callback(permission === "fullscreen" || permission === "pointerLock"),
  );

  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: "Cyber Dash",
        submenu: [
          { label: "Fullscreen", accelerator: "F11", click: () => game.setFullScreen(!game.isFullScreen()) },
          { type: "separator" },
          { role: "quit" },
        ],
      },
      { label: "View", submenu: [{ role: "reload" }, ...(!app.isPackaged ? [{ role: "toggleDevTools" }] : [])] },
    ]),
  );

  game.once("ready-to-show", () => game.show());
  void game.loadURL(`${origin}/index.html`);
});

app.on("window-all-closed", () => app.quit());
