import { app, BrowserWindow } from 'electron'
import { isDev, ipcMainHandler } from './utils.js'
import { pollResources, getStaticData } from './resourceManager.js'
import {getPreloadPath, getUIPath} from './pathResolver.js'

app.whenReady().then(() => {
    const mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: getPreloadPath(),
        },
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
})