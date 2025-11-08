import { app, BrowserWindow } from 'electron'
import {isDev, ipcMainHandler, ipcMainOn} from './utils.js'
import { pollResources, getStaticData } from './resourceManager.js'
import { getPreloadPath, getUIPath} from './pathResolver.js'
import {createTray} from "./tray.js";
import {createMenu} from "./menu.js";

app.whenReady().then(() => {
    const mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: getPreloadPath(),
        },
        frame: false,
    })

    if (isDev()) {
        mainWindow.loadURL('http://localhost:5173')
    } else {
        mainWindow.loadFile(getUIPath())
    }

    pollResources(mainWindow);

    ipcMainHandler('getStaticData', () => {
        return getStaticData();
    });

    ipcMainOn('sendFrameAction', (payload) => {
        switch (payload) {
            case "CLOSE":
                mainWindow.close()
                break;
            case "MAXIMIZE":
                mainWindow.maximize();
                break;
            case "MINIMIZE":
                mainWindow.minimize();
                break;
        }
    });

    createTray(mainWindow);

    handleCloseEvent(mainWindow);
    createMenu(mainWindow);
});

function handleCloseEvent(mainWindow: BrowserWindow){
    let willClose = false;

    mainWindow.on('close', (event) => {
        if(willClose) return;
        event.preventDefault();
        mainWindow.hide();
        if(app.dock){
            app.dock.hide();
        }
    })

    app.on('before-quit', () => {
        willClose = true;
    })

    mainWindow.on("show", () => {
        willClose = false;
    })
}